/* No server, CDN, framework, or build step is needed to open this experience. */
(async () => {
  'use strict';
  const $ = id => document.getElementById(id), T = window.THREE;
  const ui = {
    canvas: $('scene'), intro: $('intro'), knob: $('knob-hint'), capsule: $('capsule-hint'),
    angle: $('angle'), turn: $('turn-meter-fill'), instruction: $('instruction-text'),
    worldTitle: $('world-title'), back: $('back'), distance: $('distance-fill'),
    journey: $('journey'), radar: $('world-radar'), touchPad: $('touch-pad'),
    creaturePrompt: $('creature-prompt'), cpDot: $('cp-dot'), cpName: $('cp-name'), cpAction: $('cp-action'),
    creatureGuide: $('creature-guide'), creatureGuideList: $('creature-guide-list'), creatureGuideToggle: $('creature-guide-toggle')
  };
  const speciesColors = { cat: '#ffd080', dog: '#ff9b73', bird: '#dff4ff', fish: '#ffe999' };
  let activeCreaturePrompt = null;
  const promptVec = new T.Vector3();
  const radarCtx = ui.radar ? ui.radar.getContext('2d') : null;
  const params = new URLSearchParams(location.search);
  const testMode = params.has('test');
  const testWorldParam = testMode && params.has('world') ? Number(params.get('world')) : -1;
  const testCottageView = testMode ? (params.get('cottage') || '') : '';
  let testTelemetryEl = null;
  if (testMode) {
    testTelemetryEl = document.createElement('pre');
    testTelemetryEl.id = 'test-telemetry';
    testTelemetryEl.hidden = true;
    document.body.append(testTelemetryEl);
  }
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state = {
    phase: 'approach', progress: 0, progressTarget: 0, angle: 0, holding: false, chosen: -1,
    worldIndex: -1, worldZoom: 0, worldZoomTarget: 0, elapsed: 0, dropStart: 0, travelStart: 0,
    returnStart: 0, pointerActive: false, lastPointer: 0, lastRipple: -1, draws: 0, frames: 0,
    averageFrameMs: 0, wheelForward: 0
  };
  const pointer = { ndc: new T.Vector2(0, 0), smooth: new T.Vector2(0, 0), x: 0, y: 0, inside: false };
  const keys = new Set();
  const touchDirs = { forward: 0, backward: 0, left: 0, right: 0 };
  const drag = { active: false, moved: false, startX: 0, startY: 0, lastX: 0, lastY: 0, dx: 0, dy: 0 };

  let renderer, hall, camera, daylight, flashlight, world = null, ball = null, ballLight = null, portal = null;
  let ready = false, previous = performance.now(), lastTouch = null, noticeTimer = 0, lastCreatureAnnounce = -10;
  const defs = window.ZodiacWorlds?.definitions;
  let visited = [];
  try {
    const stored = JSON.parse(localStorage.getItem('cloud-capsules-v1') || '[]');
    if (Array.isArray(stored)) visited = [...new Set(stored.filter(n => Number.isInteger(n) && n >= 0 && n < 12))];
  } catch {}
  let audio = null, audioOn = false, music = null, effects = null;

  function announce(message) {
    $('announcement').textContent = message;
    $('announcement').classList.add('visible');
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => $('announcement').classList.remove('visible'), 2600);
  }
  function fail(error) {
    ready = false;
    if (window.CloudLoading) CloudLoading.fail(error);
    else {
      $('loading').hidden = true; $('error').hidden = false;
      $('error-message').textContent = '请用新版 Chrome 或 Edge 打开，并在浏览器设置中启用图形加速。' + (error?.message ? '（' + error.message + '）' : '');
    }
    console.error(error);
  }
  function randomIndex() {
    const bytes = new Uint32Array(1), limit = Math.floor(0x100000000 / 12) * 12;
    do { crypto.getRandomValues(bytes); } while (bytes[0] >= limit);
    return bytes[0] % 12;
  }
  function clearMovementInput() {
    keys.clear();
    touchDirs.forward = touchDirs.backward = touchDirs.left = touchDirs.right = 0;
    drag.active = false; drag.dx = drag.dy = 0; state.wheelForward = 0;
  }
  function saveCollection() {
    if (testMode) return;
    try { localStorage.setItem('cloud-capsules-v1', JSON.stringify(visited)); } catch {}
  }
  function renderAtlas() {
    $('collection-count').textContent = String(visited.length).padStart(2, '0') + ' / 12';
    const grid = $('atlas-grid'); grid.replaceChildren();
    defs.forEach((d, i) => {
      const unlocked = testMode || visited.includes(i), b = document.createElement('button');
      b.className = 'atlas-card'; b.disabled = !unlocked;
      b.setAttribute('aria-label', d.name + '，' + d.title + (unlocked ? '，再次进入' : '，尚未遇见'));
      const img = document.createElement('img'); img.src = 'assets/art/' + String(i + 1).padStart(2, '0') + '.jpg'; img.alt = ''; img.loading = 'lazy'; b.append(img);
      const title = document.createElement('span'); title.textContent = unlocked ? d.title : '尚未遇见'; b.append(title);
      const glyph = document.createElement('small'); glyph.textContent = d.glyph; b.append(glyph);
      b.addEventListener('click', () => { $('atlas').close(); openWorld(i); });
      grid.append(b);
    });
  }
  function updateMusicUI({ enabled, pending = false, track }) {
    pending = enabled && (pending || audio?.context.state !== 'running');
    audioOn = enabled;
    $('sound').setAttribute('aria-pressed', String(enabled));
    $('sound').setAttribute('aria-label', enabled ? '关闭音乐与音效' : '开启音乐与音效');
    $('sound-label').textContent = enabled ? (pending ? '声音待播放' : '声音开启') : '声音关闭';
    $('sound').title = (pending ? '声音已开启，点击画面或按键开始：' : enabled ? '正在播放：' : '本场曲目：') + track.composer + '《' + track.title + '》';
    $('music-track').textContent = '♫ ' + track.composer + ' · ' + track.title;
    $('music-track').hidden = !enabled;
    if (audio) audio.master.gain.setTargetAtTime(enabled ? .65 : 0, audio.context.currentTime, .4);
    effects?.setEnabled(enabled && audio?.context.state === 'running');
  }
  function sound() {
    if (!audio) {
      const Context = window.AudioContext || window.webkitAudioContext; if (!Context) return;
      const context = new Context(), master = context.createGain();
      master.gain.value = 0; master.connect(context.destination);
      audio = { context, master };
      effects = CloudSound.create(context, master, name => music.playCue(name), name => music.duckFor(name));
      effects.setScene(state.worldIndex < 0 ? null : state.worldIndex);
      context.addEventListener('statechange', () => updateMusicUI(music.stats()));
    }
    audio.context.resume().then(() => updateMusicUI(music.stats())).catch(() => {});
    music.setEnabled(!audioOn); ui.canvas.focus({ preventScroll: true });
  }
  function resumeSound(event) {
    if (!audioOn || event.target.closest?.('#sound')) return;
    if (audio && audio.context.state !== 'running') {
      audio.context.resume().then(() => updateMusicUI(music.stats())).catch(() => {});
    }
    music?.resume();
  }
  function setProgress(value) {
    if (!['approach', 'ready', 'turning'].includes(state.phase)) return;
    if (state.holding) return;
    state.progressTarget = T.MathUtils.clamp(value, 0, 1);
    if (state.progressTarget < .97) { state.holding = false; state.phase = 'approach'; }
  }
  function disposeBall() {
    if (ball) {
      hall.scene.remove(ball);
      ball.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
      ball = null;
    }
    if (ballLight) { hall.scene.remove(ballLight); ballLight = null; }
    if (portal) { hall.scene.remove(portal); portal.geometry.dispose(); portal.material.dispose(); portal = null; }
  }
  function dropCapsule() {
    if (state.chosen !== -1) return;
    state.holding = false; state.angle = 180; state.chosen = randomIndex(); state.draws++; state.phase = 'dropping'; state.dropStart = state.elapsed;
    const def = defs[state.chosen];
    ball = hall.makeCapsule(def.color, def.glyph); ball.position.set(0, .59, .98); hall.scene.add(ball);
    ballLight = new T.PointLight(def.color, 1.5, 3, 2); ballLight.position.copy(ball.position); hall.scene.add(ballLight); ui.knob.hidden = true;
    if (!visited.includes(state.chosen)) { visited.push(state.chosen); saveCollection(); renderAtlas(); announce(def.name + '已加入星景集'); }
    ui.instruction.textContent = '一颗梦，正在落下'; effects?.event('release');
  }
  function beginTurn() { if (state.phase === 'ready' || state.phase === 'turning') { state.holding = true; state.phase = 'turning'; ui.canvas.focus({ preventScroll: true }); } }
  function endTurn() { state.holding = false; }

  function drawRadar(radar) {
    if (!radarCtx || !radar) return;
    const ctx = radarCtx, W = 116, H = 116, pad = 16;
    ctx.clearRect(0, 0, W, H);
    const { bounds, player, creatures } = radar;
    const spanX = Math.max(1, bounds.maxX - bounds.minX), spanZ = Math.max(1, bounds.maxZ - bounds.minZ);
    const mapX = x => pad + ((x - bounds.minX) / spanX) * (W - pad * 2);
    const mapZ = z => pad + ((z - bounds.minZ) / spanZ) * (H - pad * 2);

    // Subtle playable boundary box
    ctx.strokeStyle = player.atBoundary ? 'rgba(255,212,138,0.85)' : 'rgba(255,241,215,0.28)';
    ctx.lineWidth = player.atBoundary ? 2 : 1.2;
    ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);

    // Healing zodiac cottage golden house marker
    if (radar.cottage) {
      const hx = mapX(radar.cottage.x), hz = mapZ(radar.cottage.z);
      ctx.save();
      ctx.translate(hx, hz);
      ctx.fillStyle = 'rgba(255,214,132,0.32)';
      ctx.beginPath(); ctx.arc(0, 0, 8.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffdf9e';
      ctx.beginPath();
      ctx.moveTo(0, -6); ctx.lineTo(5.5, -1); ctx.lineTo(4, -1); ctx.lineTo(4, 4.5);
      ctx.lineTo(-4, 4.5); ctx.lineTo(-4, -1); ctx.lineTo(-5.5, -1);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Creatures dots: cat amber, dog coral, bird sky-white, sky goldfish gold
    const colors = { cat: '#ffd080', dog: '#ff9b73', bird: '#dff4ff', fish: '#ffe999' };
    for (const c of creatures) {
      const cx = mapX(c.x), cz = mapZ(c.z);
      ctx.fillStyle = colors[c.kind] || '#fff1d7';
      ctx.beginPath();
      ctx.arc(cx, cz, c.kind === 'fish' ? 3.2 : 3.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Player facing cone + glowing dot
    const px = mapX(player.x), pz = mapZ(player.z);
    const dirX = -Math.sin(player.yaw), dirZ = -Math.cos(player.yaw);
    const ang = Math.atan2(dirZ, dirX);
    ctx.fillStyle = 'rgba(255,232,176,0.24)';
    ctx.beginPath();
    ctx.moveTo(px, pz);
    ctx.arc(px, pz, 18, ang - 0.45, ang + 0.45);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fff5dc';
    ctx.beginPath(); ctx.arc(px, pz, 4.2, 0, Math.PI * 2); ctx.fill();
  }

  function createWorld(index) {
    if (world) world.dispose();
    clearMovementInput();
    daylight.reset(index, pointer.ndc);
    world = ZodiacWorlds.create(index, {
      reducedMotion,
      daylight: daylight.mask,
      onBoundaryHit() { announce('风止于此 · 已到画境边界'); },
      onEnterCottage(style) { if (style?.whisper) announce(style.whisper); },
      onStep(surface) { effects?.event('footstep', undefined, { surface, strength: 0.7 }); },
      onCreatureEvent(evt) {
        if (!evt) return;
        if (evt.sound) effects?.event(evt.sound, undefined, { pan: 0, strength: 0.9 });
        if (evt.text && state.elapsed - lastCreatureAnnounce > 2.4) {
          lastCreatureAnnounce = state.elapsed;
          announce(evt.text);
        }
      }
    });
    state.worldIndex = index;
    const d = defs[index];
    $('world-sign').textContent = d.glyph + '  ' + d.name + '  /  ' + d.en;
    $('world-name').textContent = d.title;
    $('place').textContent = d.weather;
    $('place-sub').textContent = 'TWELVE WEATHERS · ' + String(index + 1).padStart(2, '0');
    state.worldZoom = 0; state.worldZoomTarget = 0;
    ui.instruction.textContent = 'WASD / 方向键漫步 · 走进星座小屋 · 鼠标移动手电筒光圈 · 靠近小动物互动';
    ui.journey.hidden = true;
    if (ui.radar) ui.radar.hidden = false;
    if (ui.touchPad) ui.touchPad.hidden = false;
    renderCreatureGuide();
    music.setScene(index); effects?.setScene(index);
  }

  function renderCreatureGuide() {
    if (!ui.creatureGuide || !ui.creatureGuideList || !world) return;
    const items = world.getSpeciesSummary();
    ui.creatureGuideList.replaceChildren();
    for (const item of items) {
      const li = document.createElement('li');
      li.className = 'cg-item' + (item.active ? ' active' : '');
      li.dataset.kind = item.kind;
      const dot = document.createElement('span'); dot.className = 'cg-dot'; dot.style.background = speciesColors[item.kind] || '#fff1d7';
      const breed = document.createElement('span'); breed.className = 'cg-breed'; breed.textContent = item.breed;
      const status = document.createElement('span'); status.className = 'cg-status'; status.textContent = item.statusLabel;
      const hint = document.createElement('span'); hint.className = 'cg-hint'; hint.textContent = item.hint;
      li.append(dot, breed, status, hint);
      ui.creatureGuideList.append(li);
    }
    const narrow = innerWidth < 800;
    ui.creatureGuide.classList.toggle('collapsed', narrow);
    if (ui.creatureGuideToggle) {
      ui.creatureGuideToggle.setAttribute('aria-expanded', String(!narrow));
      ui.creatureGuideToggle.textContent = narrow ? '+' : '−';
    }
    ui.creatureGuide.hidden = false;
  }

  function updateCreatureGuideStatus() {
    if (!ui.creatureGuideList || !world || ui.creatureGuide?.hidden) return;
    const items = world.getSpeciesSummary();
    for (const item of items) {
      const li = ui.creatureGuideList.querySelector(`li[data-kind="${item.kind}"]`);
      if (!li) continue;
      li.classList.toggle('active', Boolean(item.active));
      const badge = li.querySelector('.cg-status');
      if (badge && badge.textContent !== item.statusLabel) badge.textContent = item.statusLabel;
    }
  }

  function openWorld(index = state.chosen) {
    if (!Number.isInteger(index) || index < 0 || index > 11) return;
    if (['travel', 'returning'].includes(state.phase)) return;
    state.holding = false; state.phase = 'travel'; state.travelStart = state.elapsed; state.chosen = index;
    effects?.leave();
    ui.knob.hidden = true; ui.capsule.hidden = true; ui.intro.classList.add('departed');
    if (ball) {
      const p = ball.position.clone().project(camera);
      $('passage').style.setProperty('--portal-x', (p.x * .5 + .5) * 100 + '%');
      $('passage').style.setProperty('--portal-y', (-p.y * .5 + .5) * 100 + '%');
      portal = new T.Mesh(new T.TorusGeometry(.30, .012, 8, 64), new T.MeshBasicMaterial({ color: '#fff1c0', transparent: true, opacity: .9, blending: T.AdditiveBlending, depthWrite: false }));
      portal.position.copy(ball.position); portal.lookAt(camera.position); hall.scene.add(portal);
    }
    effects?.event('open'); ui.instruction.textContent = '把这场风，轻轻打开';
  }

  function returnToHall() {
    if (!ready || state.phase === 'returning') return;
    clearMovementInput();
    if (state.phase === 'world' || state.phase === 'travel') {
      effects?.leave();
      state.phase = 'returning'; state.returnStart = state.elapsed; ui.worldTitle.hidden = true;
      if (ui.radar) ui.radar.hidden = true;
      if (ui.touchPad) ui.touchPad.hidden = true;
      if (ui.creaturePrompt) ui.creaturePrompt.hidden = true;
      if (ui.creatureGuide) ui.creatureGuide.hidden = true;
      daylight?.setInteriorWarmth(0);
      ui.canvas.classList.remove('creature-hover');
      activeCreaturePrompt = null;
      return;
    }
    resetHall(false);
  }

  function resetHall(near = true) {
    clearMovementInput();
    if (world) { world.dispose(); world = null; }
    disposeBall(); state.chosen = -1; state.worldIndex = -1; state.angle = 0; state.holding = false;
    state.progressTarget = near ? 1 : 0; state.progress = near ? 1 : 0; state.phase = near ? 'ready' : 'approach';
    ui.worldTitle.hidden = true; ui.back.hidden = true; ui.journey.hidden = false;
    if (ui.radar) ui.radar.hidden = true;
    if (ui.touchPad) ui.touchPad.hidden = true;
    if (ui.creaturePrompt) ui.creaturePrompt.hidden = true;
    if (ui.creatureGuide) ui.creatureGuide.hidden = true;
    daylight?.setInteriorWarmth(0);
    ui.canvas.classList.remove('creature-hover');
    activeCreaturePrompt = null;
    $('distance-label').textContent = '远景'; $('distance-end').textContent = '近景';
    $('place').textContent = '光与水的回廊'; $('place-sub').textContent = 'THE HALL OF POSSIBILITIES';
    ui.instruction.textContent = near ? '按住空格，旋转半圈' : '滚轮向前推，慢慢走近';
    ui.intro.classList.toggle('departed', near); ui.canvas.focus({ preventScroll: true });
    music.setScene(null); effects?.setScene(null);
  }

  function projectHint(element, position, offsetX, offsetY) {
    const p = position.clone().project(camera), x = (p.x * .5 + .5) * innerWidth + offsetX, y = (-p.y * .5 + .5) * innerHeight + offsetY;
    element.style.left = T.MathUtils.clamp(x, innerWidth < 600 ? 95 : 120, innerWidth - (innerWidth < 600 ? 95 : 120)) + 'px';
    element.style.top = T.MathUtils.clamp(y, 100, innerHeight - 90) + 'px';
  }

  function updateHall(dt) {
    const previousProgress = state.progress;
    state.progress = T.MathUtils.damp(state.progress, state.progressTarget, 4, dt);
    const p = T.MathUtils.smoothstep(state.progress, 0, 1), near = state.progress > .985 && state.progressTarget > .99;
    camera.fov = 48; camera.far = 240;
    camera.position.set(T.MathUtils.lerp(4.2, .14, p) + pointer.smooth.x * (1 - p) * .20, T.MathUtils.lerp(2.65, 2.42, p) + pointer.smooth.y * .035, T.MathUtils.lerp(33, 6.65, p));
    camera.lookAt(0, T.MathUtils.lerp(4.0, 2.08, p), T.MathUtils.lerp(-18, 0, p));
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    ui.distance.style.width = state.progress * 100 + '%';
    ui.intro.classList.toggle('departed', state.progressTarget > .07);
    if (near && state.phase === 'approach') { state.phase = 'ready'; ui.instruction.textContent = '按住空格，旋转半圈'; }
    if (!near && state.phase === 'ready') { state.phase = 'approach'; ui.instruction.textContent = '滚轮向前推，慢慢走近'; }
    ui.knob.hidden = !near || !['ready', 'turning'].includes(state.phase);
    if (!ui.knob.hidden) {
      projectHint(ui.knob, new T.Vector3(0, 1.2, 1.0), innerWidth > 700 ? 190 : 0, innerWidth > 700 ? -25 : 95);
      ui.angle.textContent = Math.floor(state.angle) + '° / 180°';
      ui.turn.style.width = state.angle / 180 * 100 + '%';
      $('knob-copy').textContent = state.holding ? '让梦转过半圈' : '按住，转动旋钮';
    }
    if (state.phase === 'turning' && state.holding) { state.angle = Math.min(180, state.angle + dt * 112); if (state.angle >= 180) dropCapsule(); }
    hall.update(state.elapsed, dt, state.pointerActive, state.angle, camera);
    effects?.update({ angle: state.angle, hopperSpeed: hall.machine.hopperMotion.speed, cameraSpeed: document.hidden ? 0 : Math.abs(state.progress - previousProgress) / Math.max(.001, dt) * 2 });
    if (ball) {
      if (state.phase === 'dropping') {
        const t = state.elapsed - state.dropStart, duration = 1.22, f = T.MathUtils.clamp(t / duration, 0, 1);
        const y = f < .50 ? .58 - .32 * Math.pow(f / .5, 2) : .26 + Math.abs(Math.sin((f - .5) * Math.PI * 2.9)) * .13 * (1 - f) * 2;
        ball.position.set(Math.sin(f * Math.PI) * .035, y, 1.0 + 1.18 * T.MathUtils.smoothstep(f, 0, 1)); ball.rotation.x = f * Math.PI * 1.3;
        if (f >= .5 && !ball.userData.landed) { ball.userData.landed = true; effects?.event('land'); }
        if (f >= 1) { state.phase = 'capsule'; ball.rotation.set(0, 0, 0); hall.ripple(ball.position.x, ball.position.z, 1.1); ui.instruction.textContent = '点击扭蛋，打开一场天气'; announce('一颗小小的梦，落在你面前'); }
      } else if (state.phase === 'capsule') { ball.position.y = .26 + Math.sin(state.elapsed * 1.3) * .012; }
      if (ballLight) ballLight.position.copy(ball.position).add(new T.Vector3(0, .15, 0));
      ui.capsule.hidden = state.phase !== 'capsule';
      if (!ui.capsule.hidden) projectHint(ui.capsule, ball.position, 0, -55);
    } else ui.capsule.hidden = true;
  }

  function updateWorld(dt) {
    const forward = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) + touchDirs.forward - touchDirs.backward;
    const right = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0) + touchDirs.right - touchDirs.left;
    const turnYaw = (keys.has('KeyQ') ? 1 : 0) - (keys.has('KeyE') ? 1 : 0);

    world.updateMovement({ forward, right, turnYaw, dragDX: drag.dx, dragDY: drag.dy, wheelForward: state.wheelForward }, dt, state.elapsed);
    drag.dx = 0; drag.dy = 0;
    state.wheelForward = T.MathUtils.damp(state.wheelForward, 0, 7, dt);

    world.setCamera(camera, pointer.smooth, dt);
    const centerUV = daylight.getCenterUV(), strength = daylight.getStrength();
    world.aimFlashlight(camera, centerUV, strength);
    world.update(state.elapsed, dt, state.pointerActive, 1, innerHeight * renderer.getPixelRatio());
    daylight.setInteriorWarmth(world.getInteriorWarmth());
    daylight.setLensUV(flashlight.getLensScreenUV());
    daylight.render(renderer, world.scene, camera, pointer.ndc, pointer.inside, state.elapsed, dt);
    flashlight.render(renderer, daylight.getCenterUV(), daylight.getStrength(), world.getWalkState(), state.elapsed, dt);

    drawRadar(world.getRadarState());

    // Update floating 3D-projected creature interaction prompt & live companion guide badges
    activeCreaturePrompt = world.getCreaturePrompt(pointer.ndc, camera);
    if (ui.creaturePrompt) {
      if (activeCreaturePrompt) {
        promptVec.fromArray(activeCreaturePrompt.worldPos);
        projectHint(ui.creaturePrompt, promptVec, 0, -18);
        const col = speciesColors[activeCreaturePrompt.kind] || '#ffe4b5';
        ui.cpDot.style.background = col; ui.cpDot.style.color = col;
        ui.cpName.textContent = activeCreaturePrompt.breed;
        ui.cpAction.textContent = activeCreaturePrompt.actionText;
        ui.creaturePrompt.hidden = false;
      } else {
        ui.creaturePrompt.hidden = true;
      }
    }
    ui.canvas.classList.toggle('creature-hover', Boolean(activeCreaturePrompt?.hovered));
    if (state.frames % 12 === 0) updateCreatureGuideStatus();

    effects?.update({ daylight: daylight.getStrength(), flash: world.uniforms.uFlash.value, cameraSpeed: document.hidden ? 0 : world.getWalkState().speed });
  }

  function tick(now) {
    if (!ready) return;
    const raw = (now - previous) / 1000, dt = Math.min(raw, .1); previous = now;
    if (!document.hidden) state.elapsed += dt;
    state.frames++; state.averageFrameMs = state.averageFrameMs * .97 + raw * 1000 * .03;
    pointer.smooth.lerp(pointer.ndc, Math.min(1, dt * 4.5));
    state.pointerActive = now - state.lastPointer < 1800;

    if (state.phase === 'world') updateWorld(dt);
    else if (state.phase === 'returning') {
      const f = (state.elapsed - state.returnStart) / 1.05;
      $('passage').style.opacity = String(Math.sin(Math.min(1, f) * Math.PI));
      if (f < .5 && world) updateWorld(dt);
      else { if (world) resetHall(true); updateHall(dt); hall.render(renderer, camera); }
      if (f >= 1) { state.phase = 'ready'; $('passage').style.opacity = '0'; }
      else state.phase = 'returning';
    } else if (state.phase === 'travel') {
      const f = (state.elapsed - state.travelStart) / 1.35;
      const glow = Math.sin(Math.min(1, f) * Math.PI);
      $('passage').style.opacity = String(Math.pow(Math.max(0, glow), .65));
      if (f < .54) {
        updateHall(dt);
        if (ball) { ball.userData.top.position.y = Math.min(1, f * 3) * .5; ball.userData.top.rotation.z = f * .7; ball.userData.bottom.position.y = -f * .15; }
        if (portal) { portal.scale.setScalar(1 + f * 13); portal.rotation.z = state.elapsed; portal.material.opacity = 1 - f; }
        if (ball) { camera.position.lerp(ball.position.clone().add(new T.Vector3(0, .25, 1.2)), f * .55); camera.lookAt(ball.position); }
        hall.render(renderer, camera);
      } else {
        if (!world || state.worldIndex !== state.chosen) { createWorld(state.chosen); disposeBall(); }
        updateWorld(dt);
      }
      if (f >= 1) {
        state.phase = 'world'; $('passage').style.opacity = '0'; ui.worldTitle.hidden = false; ui.back.hidden = false;
        ui.instruction.textContent = 'WASD / 方向键漫步 · 走进星座小屋 · 鼠标移动手电筒光圈 · 靠近小动物互动';
        ui.canvas.focus({ preventScroll: true });
      }
    } else { updateHall(dt); hall.render(renderer, camera); }
    if (state.frames === 2) CloudLoading.finish();
    if (testTelemetryEl && (state.frames <= 3 || state.frames % 3 === 0)) {
      const ws = world?.stats() || null;
      testTelemetryEl.textContent = JSON.stringify({
        phase: state.phase, world: state.worldIndex, frames: state.frames,
        flashlight: world ? { enabled: daylight.isEnabled(), center: daylight.getCenterUV().toArray().map(n => Number(n.toFixed(3))), strength: Number(daylight.getStrength().toFixed(3)) } : null,
        player: ws?.player || null, bounds: ws?.bounds || null,
        creatures: ws?.creatures || null
      });
    }
    requestAnimationFrame(tick);
  }

  function leavePointer() { pointer.inside = false; drag.active = false; hall?.leave(); world?.leave(); effects?.leave(); }
  function movePointer(event) {
    pointer.inside = true; pointer.x = event.clientX; pointer.y = event.clientY;
    pointer.ndc.set(event.clientX / innerWidth * 2 - 1, 1 - event.clientY / innerHeight * 2);
    state.lastPointer = performance.now(); state.pointerActive = true;

    if (drag.active && state.phase === 'world') {
      const mx = event.clientX - drag.lastX, my = event.clientY - drag.lastY;
      drag.lastX = event.clientX; drag.lastY = event.clientY;
      if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 6) drag.moved = true;
      if (drag.moved) { drag.dx += mx; drag.dy += my; }
    }

    const active = state.elapsed - state.lastRipple > .07;
    if (state.phase === 'world' && world) {
      const hit = world.pointer(pointer.ndc, camera, state.elapsed, active);
      effects?.pointer({ x: pointer.ndc.x, y: pointer.ndc.y, ...hit });
    } else if (hall && camera) {
      const hit = hall.pointer(pointer.ndc, camera, active, state.elapsed);
      if (!['travel', 'returning'].includes(state.phase)) {
        if (hit.surface === 'piano') effects?.leave();
        else effects?.pointer({ x: pointer.ndc.x, y: pointer.ndc.y, ...hit });
      }
    }
    if (active) state.lastRipple = state.elapsed;
    if (event.pointerType === 'touch' && lastTouch && state.phase !== 'world') {
      const dy = lastTouch.y - event.clientY;
      if (Math.abs(dy) > 1) setProgress(state.progressTarget + dy * .0022);
      lastTouch = { x: event.clientX, y: event.clientY };
    }
  }

  function onKeyDown(event) {
    if (!ready) return;
    if ($('help').open || $('atlas').open) return;
    if (event.code === 'Space' && event.target !== ui.knob && event.target.closest?.('button,a,input,textarea')) return;

    if (state.phase === 'world') {
      if (['KeyW', 'KeyS', 'KeyA', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyQ', 'KeyE'].includes(event.code)) {
        event.preventDefault(); keys.add(event.code); return;
      }
      if (event.code === 'KeyF' && !event.repeat) {
        event.preventDefault();
        const on = daylight.toggle();
        flashlight.pulseClick();
        effects?.event('flashlightClick');
        announce(on ? '手电筒已开启' : '手电筒已关闭 · 静赏星夜');
        return;
      }
      if (event.code === 'Space' && !event.repeat) {
        event.preventDefault();
        if (activeCreaturePrompt && world) world.interactCreature(activeCreaturePrompt.id, state.elapsed);
        return;
      }
    }

    if (event.code === 'Space') { event.preventDefault(); if (event.repeat) return; beginTurn(); }
    else if (event.code === 'Enter' && state.phase === 'capsule') { event.preventDefault(); openWorld(); }
    else if (event.code === 'Escape') returnToHall();
    else if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown'].includes(event.code)) {
      event.preventDefault();
      const direction = ['ArrowUp', 'PageDown'].includes(event.code) ? 1 : -1;
      setProgress(state.progressTarget + direction * .1);
    }
  }

  function onKeyUp(event) {
    keys.delete(event.code);
    if (event.code === 'Space') endTurn();
  }

  function installEvents() {
    document.addEventListener('pointerdown', resumeSound, true);
    document.addEventListener('keydown', resumeSound, true);
    window.addEventListener('wheel', e => {
      if (!ready || $('help').open || $('atlas').open) return;
      e.preventDefault();
      const d = -e.deltaY * (e.deltaMode === 1 ? 25 : e.deltaMode === 2 ? innerHeight : 1);
      if (state.phase === 'world') state.wheelForward = T.MathUtils.clamp(state.wheelForward + d * .0038, -1.4, 1.4);
      else setProgress(state.progressTarget + d * .00078);
    }, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', () => { endTurn(); clearMovementInput(); leavePointer(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) { endTurn(); clearMovementInput(); leavePointer(); } previous = performance.now(); });
    ui.canvas.addEventListener('contextmenu', e => { if (state.phase === 'world') e.preventDefault(); });
    ui.canvas.addEventListener('pointermove', movePointer);
    ui.canvas.addEventListener('pointerleave', leavePointer);
    ui.canvas.addEventListener('pointerdown', e => {
      if (!audio) sound();
      movePointer(e);
      if (state.phase === 'world') {
        drag.active = true; drag.moved = false;
        drag.startX = drag.lastX = e.clientX; drag.startY = drag.lastY = e.clientY;
      }
      if (e.pointerType === 'touch') { lastTouch = { x: e.clientX, y: e.clientY }; ui.canvas.setPointerCapture(e.pointerId); }
    });
    ui.canvas.addEventListener('pointerup', e => {
      drag.active = false; lastTouch = null;
      if (e.pointerType === 'touch') { hall.leave(); effects?.leave(); }
    });
    ui.canvas.addEventListener('pointercancel', () => { drag.active = false; lastTouch = null; endTurn(); leavePointer(); });
    ui.canvas.addEventListener('click', e => {
      if (state.phase === 'world' && world) {
        if (drag.moved) { drag.moved = false; return; }
        const ndc = new T.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2);
        const hit = world.click(ndc, camera, state.elapsed);
        if (hit.surface !== 'creature') effects?.event('pulse', undefined, { pan: ndc.x, ...hit });
        return;
      }
      if (state.phase !== 'capsule' || !ball) return;
      const ndc = new T.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), raycaster = new T.Raycaster();
      raycaster.setFromCamera(ndc, camera);
      if (raycaster.intersectObject(ball, true).length) openWorld();
    });

    // Touch D-pad controls for mobile / tablet first-person movement
    ui.touchPad?.querySelectorAll('button[data-dir]').forEach(btn => {
      const dir = btn.dataset.dir;
      const set = val => { touchDirs[dir] = val; };
      btn.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); btn.setPointerCapture(e.pointerId); set(1); });
      btn.addEventListener('pointerup', () => set(0));
      btn.addEventListener('pointercancel', () => set(0));
      btn.addEventListener('lostpointercapture', () => set(0));
    });

    ui.knob.addEventListener('pointerdown', e => { e.preventDefault(); ui.knob.setPointerCapture(e.pointerId); beginTurn(); });
    ui.knob.addEventListener('pointerup', endTurn); ui.knob.addEventListener('pointercancel', endTurn); ui.knob.addEventListener('lostpointercapture', endTurn);
    ui.capsule.addEventListener('click', () => openWorld());
    ui.creaturePrompt?.addEventListener('pointerdown', e => e.stopPropagation());
    ui.creaturePrompt?.addEventListener('click', e => {
      e.stopPropagation();
      if (state.phase === 'world' && world && activeCreaturePrompt) {
        world.interactCreature(activeCreaturePrompt.id, state.elapsed);
      }
    });
    ui.creatureGuideToggle?.addEventListener('click', e => {
      e.stopPropagation();
      const collapsed = ui.creatureGuide.classList.toggle('collapsed');
      ui.creatureGuideToggle.setAttribute('aria-expanded', String(!collapsed));
      ui.creatureGuideToggle.textContent = collapsed ? '+' : '−';
    });
    $('begin').addEventListener('click', () => { if (!audio) sound(); setProgress(.21); ui.canvas.focus({ preventScroll: true }); });
    $('brand-home').addEventListener('click', e => { e.preventDefault(); returnToHall(); });
    ui.back.addEventListener('click', returnToHall);
    $('sound').addEventListener('click', sound);
    $('help-button').addEventListener('click', () => { endTurn(); clearMovementInput(); $('help').showModal(); });
    $('atlas-button').addEventListener('click', () => { endTurn(); clearMovementInput(); renderAtlas(); $('atlas').showModal(); });
    document.querySelectorAll('.close-modal').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
    document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => {
      if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); }
    }));
    document.addEventListener('pointerover', e => {
      const control = e.target.closest?.('button,a');
      if (control && !control.disabled && !control.contains(e.relatedTarget)) effects?.event('uiHover', undefined, { pan: e.clientX / innerWidth * 2 - 1 });
    });
    document.addEventListener('click', e => {
      const control = e.target.closest?.('button,a');
      if (control && !control.disabled && !['sound', 'knob-hint', 'capsule-hint'].includes(control.id)) effects?.event('uiClick', undefined, { pan: e.clientX / innerWidth * 2 - 1 });
    }, true);
    window.addEventListener('resize', () => {
      renderer.setSize(innerWidth, innerHeight);
      camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
      hall.resize(innerWidth, innerHeight);
      daylight.resize(Math.round(innerWidth * renderer.getPixelRatio()), Math.round(innerHeight * renderer.getPixelRatio()));
      flashlight.resize(innerWidth, innerHeight);
    });
    ui.canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); ready = false; fail(new Error('图形上下文中断，请重新进入')); });
  }

  try {
    if (!T || !window.ART_DATA || !window.CloudHall || !window.ZodiacWorlds || !window.CloudFlashlight || !window.ZodiacCottages || !window.ZodiacCreatures || !window.ZodiacFlora || !window.CloudMusic || !window.CloudSound || !window.PIANO_TRACKS) {
      throw new Error('网页资源缺失，请保留整个文件夹');
    }
    CloudLoading.set(74, '为光与水留一片空间'); await CloudLoading.paint();
    renderer = new T.WebGLRenderer({ canvas: ui.canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.4));
    renderer.setSize(innerWidth, innerHeight);
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    CloudLoading.set(78, '让夕阳照进琴廊'); await CloudLoading.paint();
    camera = new T.PerspectiveCamera(48, innerWidth / innerHeight, .08, 420);
    hall = CloudHall.create(renderer, hit => effects?.event('bubble', undefined, hit), key => music?.playCue('piano-' + key.midi));
    hall.resize(innerWidth, innerHeight);
    daylight = CloudOptics.createDaylight({ reducedMotion });
    daylight.resize(Math.round(innerWidth * renderer.getPixelRatio()), Math.round(innerHeight * renderer.getPixelRatio()));
    flashlight = CloudFlashlight.create({ reducedMotion });
    flashlight.resize(innerWidth, innerHeight);
    music = CloudMusic.create(updateMusicUI, message => announce(message || '音乐暂未播放，请点击右上角重新开启'));
    installEvents(); renderAtlas();
    CloudLoading.set(88, '把水纹与微光轻轻铺开'); await CloudLoading.paint();
    await renderer.compileAsync(hall.scene, camera);
    CloudLoading.set(96, '等第一缕光落下来'); await CloudLoading.paint();
    previous = performance.now(); ready = true; ui.canvas.focus({ preventScroll: true }); requestAnimationFrame(tick);

    window.cloudExperience = {
      getState() {
        const screen = ball?.position.clone().project(camera);
        return {
          phase: state.phase, progress: state.progress, target: state.progressTarget, angle: state.angle,
          chosen: state.chosen, world: state.worldIndex, draws: state.draws, frames: state.frames,
          averageFrameMs: state.averageFrameMs, visited: visited.slice(),
          hall: hall.stats(), worldStats: world?.stats() || null,
          daylight: world ? daylight.stats() : null,
          flashlight: world ? { enabled: daylight.isEnabled(), center: daylight.getCenterUV().toArray(), strength: daylight.getStrength(), lensUv: flashlight.getLensScreenUV().toArray() } : null,
          capsulePosition: ball?.position.toArray() || null,
          capsuleScreen: screen ? [(screen.x * .5 + .5) * innerWidth, (-screen.y * .5 + .5) * innerHeight] : null,
          renderer: { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles }
        };
      },
      getMusic() { return music.stats(); },
      getSound() { return effects?.stats() || { enabled: false, scene: state.worldIndex + 1, context: 'not-started', rms: 0, peak: 0, events: {} }; },
      definitions: defs.map(d => ({ name: d.name, title: d.title, effects: d.effects.slice() }))
    };
    if (testMode) {
      window.cloudExperience.test = {
        enterWorld(index) {
          createWorld(index); state.phase = 'world'; ui.intro.classList.add('departed');
          ui.worldTitle.hidden = false; ui.back.hidden = false; ui.knob.hidden = true; ui.capsule.hidden = true;
        },
        returnHall() { resetHall(true); },
        setPlayerPose(x, z, yaw = 0, pitch = 0) { world?.setPlayerPose(x, z, yaw, pitch); },
        randomIndex
      };
      if (Number.isInteger(testWorldParam) && testWorldParam >= 0 && testWorldParam < 12) {
        window.cloudExperience.test.enterWorld(testWorldParam);
        if (testCottageView === 'inside') world?.enterCottageInterior();
        else if (testCottageView === 'outside') world?.lookAtCottageExterior();
      }
    }
    sound();
  } catch (error) { fail(error); }
})();
