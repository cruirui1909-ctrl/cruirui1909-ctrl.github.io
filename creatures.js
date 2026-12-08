/* 48 distinct procedural 3D zodiac companions: 12 breeds each of cat, dog, bird, and sky-swimming goldfish. */
window.ZodiacCreatures = (() => {
  'use strict';
  const T = THREE, PI = Math.PI;
  const clamp = T.MathUtils.clamp, lerp = T.MathUtils.lerp, damp = T.MathUtils.damp;

  const BREEDS = [
    // 00 白羊 · 春风双岬
    {
      cat: { breed: '橘白田园猫', en: 'Orange Tabby', base: '#e59249', secondary: '#fff5e6', accent: '#b85c22', eye: '#59a84f', pattern: 'tabby', fluffy: false, earScale: 1.0, tailFluff: 1.0, scale: 1.0 },
      dog: { breed: '威尔士柯基', en: 'Pembroke Corgi', base: '#d98943', secondary: '#fff7ec', accent: '#9e531d', eye: '#2b1b12', pattern: 'corgi', legScale: 0.62, bodyLen: 1.24, earType: 'upright', tailType: 'nub', fluffy: true, scale: 0.96 },
      bird: { breed: '春燕', en: 'Barn Swallow', body: '#274073', wing: '#1e325c', belly: '#f7ead8', head: '#274073', accent: '#c95432', beak: '#2d2622', crest: false, forkTail: true, longTail: false, longBeak: false, puffball: false, scale: 1.0 },
      fish: { breed: '红白琉金', en: 'Red & White Ryukin', body: '#f7f1e6', fin: '#ff7a52', spot: '#e84324', pattern: 'sarasa', telescopeEyes: false, wen: false, noDorsal: false, highBack: true, veilLen: 1.35, scale: 1.0 }
    },
    // 01 金牛 · 雨月青谷
    {
      cat: { breed: '英短蓝猫', en: 'British Shorthair Blue', base: '#798899', secondary: '#96a5b5', accent: '#566473', eye: '#e39c32', pattern: 'solid', fluffy: true, earScale: 0.88, tailFluff: 1.15, scale: 1.04 },
      dog: { breed: '金毛寻回犬', en: 'Golden Retriever', base: '#e0ad62', secondary: '#f2cf8e', accent: '#ba8338', eye: '#362112', pattern: 'solid', legScale: 1.05, bodyLen: 1.12, earType: 'floppy', tailType: 'feather', fluffy: true, scale: 1.16 },
      bird: { breed: '翡翠翠鸟', en: 'Common Kingfisher', body: '#1f8a9c', wing: '#146a7d', belly: '#e38039', head: '#1c7f94', accent: '#f7ede0', beak: '#292422', crest: false, forkTail: false, longTail: false, longBeak: true, puffball: false, scale: 0.95 },
      fish: { breed: '青文金鱼', en: 'Blue Oranda', body: '#5f7d99', fin: '#d8ecf5', spot: '#3a5570', pattern: 'pearl', telescopeEyes: false, wen: true, noDorsal: false, highBack: false, veilLen: 1.25, scale: 1.0 }
    },
    // 02 双子 · 双丘云间
    {
      cat: { breed: '三花猫', en: 'Calico Cat', base: '#fcf7ee', secondary: '#e3823d', accent: '#2f2d33', eye: '#c9a638', pattern: 'calico', fluffy: false, earScale: 1.02, tailFluff: 1.0, scale: 0.98 },
      dog: { breed: '边境牧羊犬', en: 'Border Collie', base: '#272a30', secondary: '#fbfaf7', accent: '#484d57', eye: '#593d24', pattern: 'collie', legScale: 1.06, bodyLen: 1.10, earType: 'semi', tailType: 'feather', fluffy: true, scale: 1.12 },
      bird: { breed: '黑枕黄鹂', en: 'Black-naped Oriole', body: '#f5cc38', wing: '#27282e', belly: '#ffe05c', head: '#f5cc38', accent: '#1e1f24', beak: '#d96e52', crest: false, forkTail: false, longTail: false, longBeak: false, puffball: false, scale: 1.02 },
      fish: { breed: '五花蝶尾', en: 'Calico Butterfly Telescope', body: '#faf3e6', fin: '#f7c873', spot: '#d94832', pattern: 'calico', telescopeEyes: true, wen: false, noDorsal: false, highBack: true, veilLen: 1.48, scale: 1.04 }
    },
    // 03 巨蟹 · 月弯潮汐
    {
      cat: { breed: '布偶猫', en: 'Ragdoll Cat', base: '#f7efe3', secondary: '#735e53', accent: '#4d3d36', eye: '#4da6e8', pattern: 'pointed', fluffy: true, earScale: 0.96, tailFluff: 1.38, scale: 1.06 },
      dog: { breed: '萨摩耶', en: 'Samoyed', base: '#fafcff', secondary: '#eef3f7', accent: '#d8e1eb', eye: '#261e1b', pattern: 'solid', legScale: 1.02, bodyLen: 1.08, earType: 'upright', tailType: 'curl', fluffy: true, scale: 1.16 },
      bird: { breed: '红嘴海鸥', en: 'Black-headed Gull', body: '#f5f7fa', wing: '#b8c4d1', belly: '#ffffff', head: '#f5f7fa', accent: '#3d4552', beak: '#d9483b', crest: false, forkTail: false, longTail: false, longBeak: false, puffball: false, scale: 1.18 },
      fish: { breed: '丹顶鹤顶红', en: 'Redcap Oranda', body: '#f7f9fc', fin: '#e6eff7', spot: '#e33229', pattern: 'redcap', telescopeEyes: false, wen: true, noDorsal: false, highBack: false, veilLen: 1.38, scale: 1.04 }
    },
    // 04 狮子 · 日晕旷野
    {
      cat: { breed: '阿比西尼亚猫', en: 'Abyssinian Cat', base: '#c97c42', secondary: '#ebd0a2', accent: '#783c1c', eye: '#d9a42e', pattern: 'solid', fluffy: false, earScale: 1.22, tailFluff: 0.85, scale: 1.02 },
      dog: { breed: '赤柴犬', en: 'Shiba Inu', base: '#d98841', secondary: '#fff2de', accent: '#994e1c', eye: '#2b1b12', pattern: 'shiba', legScale: 0.95, bodyLen: 1.04, earType: 'upright', tailType: 'curl', fluffy: false, scale: 1.02 },
      bird: { breed: '戴胜鸟', en: 'Eurasian Hoopoe', body: '#d9965b', wing: '#292624', belly: '#e8b987', head: '#d9965b', accent: '#f7f2e8', beak: '#38302b', crest: true, forkTail: false, longTail: false, longBeak: true, puffball: false, scale: 1.06 },
      fish: { breed: '黄金狮头', en: 'Golden Lionhead', body: '#f7bd36', fin: '#ffe38a', spot: '#e8831e', pattern: 'solid', telescopeEyes: false, wen: true, noDorsal: true, highBack: true, veilLen: 1.18, scale: 1.06 }
    },
    // 05 处女 · 蒲风麦原
    {
      cat: { breed: '美短银虎斑', en: 'Silver Tabby', base: '#bcc4cc', secondary: '#edf1f5', accent: '#424952', eye: '#5eb86c', pattern: 'tabby', fluffy: false, earScale: 0.96, tailFluff: 1.05, scale: 1.0 },
      dog: { breed: '比格犬', en: 'Beagle', base: '#faf5eb', secondary: '#ba7338', accent: '#2e2926', eye: '#3b2416', pattern: 'tricolor', legScale: 0.90, bodyLen: 1.08, earType: 'floppy', tailType: 'sickle', fluffy: false, scale: 0.98 },
      bird: { breed: '田野云雀', en: 'Eurasian Skylark', body: '#b89763', wing: '#876b42', belly: '#ede0c7', head: '#b89763', accent: '#5e492c', beak: '#63533d', crest: true, forkTail: false, longTail: false, longBeak: false, puffball: false, scale: 0.96 },
      fish: { breed: '奶牛兰寿', en: 'Panda Ranchu', body: '#faf6ee', fin: '#f2e6d3', spot: '#292b33', pattern: 'panda', telescopeEyes: false, wen: true, noDorsal: true, highBack: true, veilLen: 1.0, scale: 0.98 }
    },
    // 06 天秤 · 秋分双湖
    {
      cat: { breed: '暹罗猫', en: 'Siamese Cat', base: '#f0e2ca', secondary: '#543c31', accent: '#36241d', eye: '#389ee0', pattern: 'pointed', fluffy: false, earScale: 1.18, tailFluff: 0.80, scale: 0.98 },
      dog: { breed: '焦糖贵宾犬', en: 'Apricot Poodle', base: '#d98f55', secondary: '#edb07b', accent: '#a86231', eye: '#291a12', pattern: 'solid', legScale: 0.96, bodyLen: 0.96, earType: 'curly', tailType: 'pom', fluffy: true, scale: 0.94 },
      bird: { breed: '红胸知更鸟', en: 'European Robin', body: '#7a6855', wing: '#5e4e3f', belly: '#e8682c', head: '#7a6855', accent: '#f0e5d5', beak: '#2e2722', crest: false, forkTail: false, longTail: false, longBeak: false, puffball: true, scale: 0.94 },
      fish: { breed: '朱砂红龙睛', en: 'Crimson Telescope', body: '#e03924', fin: '#ff8f6b', spot: '#a31c10', pattern: 'solid', telescopeEyes: true, wen: false, noDorsal: false, highBack: true, veilLen: 1.42, scale: 1.02 }
    },
    // 07 天蝎 · 雷雨回湾
    {
      cat: { breed: '孟买黑猫', en: 'Bombay Black Cat', base: '#252630', secondary: '#363847', accent: '#15161c', eye: '#f2b830', pattern: 'solid', fluffy: false, earScale: 1.05, tailFluff: 0.92, scale: 1.0 },
      dog: { breed: '哈士奇', en: 'Siberian Husky', base: '#6f7987', secondary: '#f5f8fc', accent: '#313742', eye: '#6bc4ff', pattern: 'husky', legScale: 1.08, bodyLen: 1.12, earType: 'upright', tailType: 'sickle', fluffy: true, scale: 1.16 },
      bird: { breed: '紫啸蓝鹊', en: 'Blue Whistling Thrush', body: '#373e78', wing: '#262b59', belly: '#4d5596', head: '#2d3366', accent: '#a4b2ff', beak: '#e6c24c', crest: false, forkTail: false, longTail: true, longBeak: false, puffball: false, scale: 1.04 },
      fish: { breed: '墨龙睛', en: 'Black Moor', body: '#23242e', fin: '#525773', spot: '#d9a44a', pattern: 'starry', telescopeEyes: true, wen: false, noDorsal: false, highBack: true, veilLen: 1.45, scale: 1.04 }
    },
    // 08 射手 · 逐风箭谷
    {
      cat: { breed: '孟加拉豹猫', en: 'Bengal Cat', base: '#d49a4c', secondary: '#f5dfb3', accent: '#5c3314', eye: '#6cc464', pattern: 'rosette', fluffy: false, earScale: 1.06, tailFluff: 0.94, scale: 1.04 },
      dog: { breed: '澳大利亚牧羊犬', en: 'Australian Shepherd', base: '#8e9aa8', secondary: '#f7f4ed', accent: '#363d47', eye: '#59b2e8', pattern: 'merle', legScale: 1.04, bodyLen: 1.08, earType: 'semi', tailType: 'feather', fluffy: true, scale: 1.10 },
      bird: { breed: '红隼雨燕', en: 'Common Swift', body: '#9c5238', wing: '#5e3224', belly: '#e8d0b5', head: '#824632', accent: '#3d241b', beak: '#302622', crest: false, forkTail: true, longTail: false, longBeak: false, puffball: false, scale: 1.06 },
      fish: { breed: '红白更纱和金', en: 'Sarasa Comet', body: '#fff7eb', fin: '#ff6e4a', spot: '#e33b24', pattern: 'sarasa', telescopeEyes: false, wen: false, noDorsal: false, highBack: false, veilLen: 1.55, scale: 1.06 }
    },
    // 09 摩羯 · 雪峰入海
    {
      cat: { breed: '挪威森林猫', en: 'Norwegian Forest Cat', base: '#8c949e', secondary: '#f5f7fa', accent: '#4d545e', eye: '#73ba7c', pattern: 'tabby', fluffy: true, earScale: 1.10, tailFluff: 1.45, scale: 1.08 },
      dog: { breed: '阿拉斯加雪橇犬', en: 'Alaskan Malamute', base: '#596370', secondary: '#f7faff', accent: '#2f353d', eye: '#543a27', pattern: 'husky', legScale: 1.06, bodyLen: 1.15, earType: 'upright', tailType: 'curl', fluffy: true, scale: 1.22 },
      bird: { breed: '银喉长尾山雀', en: 'Long-tailed Tit', body: '#fcfdff', wing: '#b8a9a2', belly: '#ffffff', head: '#ffffff', accent: '#4d4644', beak: '#2d2826', crest: false, forkTail: false, longTail: true, longBeak: false, puffball: true, scale: 0.90 },
      fish: { breed: '白玉珍珠鳞', en: 'Pearlscale Goldfish', body: '#f2f7fc', fin: '#c4e3fa', spot: '#9bc4e8', pattern: 'pearl', telescopeEyes: false, wen: false, noDorsal: false, highBack: true, veilLen: 1.22, scale: 1.0 }
    },
    // 10 水瓶 · 天河悬雨
    {
      cat: { breed: '俄罗斯蓝猫', en: 'Russian Blue', base: '#70849c', secondary: '#9cb0c7', accent: '#4b5c70', eye: '#4cd47e', pattern: 'solid', fluffy: false, earScale: 1.14, tailFluff: 0.92, scale: 1.0 },
      dog: { breed: '银灰惠比特', en: 'Whippet', base: '#99a8b8', secondary: '#edf3f7', accent: '#627080', eye: '#382a20', pattern: 'collie', legScale: 1.22, bodyLen: 1.16, earType: 'semi', tailType: 'sickle', fluffy: false, scale: 1.06 },
      bird: { breed: '宝石蓝鸲', en: 'Eastern Bluebird', body: '#2c84d6', wing: '#1d62a8', belly: '#e89d6b', head: '#2c84d6', accent: '#f2f7fc', beak: '#2c2928', crest: false, forkTail: false, longTail: false, longBeak: false, puffball: false, scale: 0.98 },
      fish: { breed: '天青蓝丹凤', en: 'Sky-Blue Veil-tail', body: '#52b3d9', fin: '#b8f2ff', spot: '#247aa3', pattern: 'pearl', telescopeEyes: false, wen: false, noDorsal: false, highBack: false, veilLen: 1.62, scale: 1.06 }
    },
    // 11 双鱼 · 星河双湾
    {
      cat: { breed: '奶油加菲猫', en: 'Exotic Shorthair Cream', base: '#f0d4ad', secondary: '#fff6e8', accent: '#c99b65', eye: '#d98a2b', pattern: 'tabby', fluffy: true, earScale: 0.78, tailFluff: 1.18, scale: 0.98 },
      dog: { breed: '棉花糖比熊', en: 'Bichon Frise', base: '#fffcf7', secondary: '#f5efe6', accent: '#e0d6c8', eye: '#1f1916', pattern: 'solid', legScale: 0.78, bodyLen: 0.92, earType: 'curly', tailType: 'curl', fluffy: true, scale: 0.90 },
      bird: { breed: '蓝仙鹟', en: 'Fairy-wren', body: '#2b67db', wing: '#5b4ca6', belly: '#dce8ff', head: '#4794ff', accent: '#a887ff', beak: '#282633', crest: true, forkTail: false, longTail: true, longBeak: false, puffball: false, scale: 0.92 },
      fish: { breed: '星夜朱文锦', en: 'Starry Shubunkin', body: '#3b4a9c', fin: '#b8a8ff', spot: '#ffd56b', pattern: 'starry', telescopeEyes: false, wen: false, noDorsal: false, highBack: false, veilLen: 1.56, scale: 1.08 }
    }
  ];

  function seededRandom(seed) {
    let s = (seed * 9301 + 49297) % 233280;
    return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  }

  function makeCoatTexture(pattern, base, secondary, accent, seed, isFish = false) {
    const W = 256, H = 256;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d'), rand = seededRandom(seed);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, W, H);

    // Fine directional Signac painterly brushstrokes / fur / iridescent scale sheen.
    for (let i = 0; i < 420; i++) {
      ctx.fillStyle = i % 3 === 0 ? secondary : (i % 7 === 0 ? accent : base);
      ctx.globalAlpha = 0.14 + rand() * 0.15;
      ctx.beginPath();
      ctx.ellipse(rand() * W, rand() * H, 5 + rand() * 11, 2 + rand() * 4.5, (rand() - 0.5) * 0.45, 0, PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (pattern === 'tabby') {
      ctx.fillStyle = accent;
      for (let y = 12; y < H; y += 22) {
        ctx.globalAlpha = 0.52;
        ctx.beginPath();
        ctx.ellipse(W * 0.5, y, W * 0.46, 5.5, (rand() - 0.5) * 0.14, 0, PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 0.78;
      ctx.fillStyle = secondary;
      ctx.fillRect(0, H * 0.74, W, H * 0.26);
    } else if (pattern === 'calico' || pattern === 'tricolor') {
      for (let i = 0; i < 14; i++) {
        ctx.fillStyle = i % 2 === 0 ? secondary : accent;
        ctx.globalAlpha = 0.86;
        ctx.beginPath();
        ctx.ellipse(rand() * W, rand() * H * 0.85, 22 + rand() * 34, 16 + rand() * 26, rand() * PI, 0, PI * 2);
        ctx.fill();
      }
    } else if (pattern === 'rosette') {
      for (let i = 0; i < 32; i++) {
        const x = rand() * W, y = rand() * H, r = 8 + rand() * 9;
        ctx.strokeStyle = accent; ctx.lineWidth = 4.2; ctx.globalAlpha = 0.78;
        ctx.beginPath(); ctx.arc(x, y, r, 0, PI * 2); ctx.stroke();
        ctx.fillStyle = secondary; ctx.globalAlpha = 0.45;
        ctx.beginPath(); ctx.arc(x, y, r * 0.55, 0, PI * 2); ctx.fill();
      }
    } else if (pattern === 'pointed') {
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, accent); grad.addColorStop(0.24, base); grad.addColorStop(0.76, base); grad.addColorStop(1, secondary);
      ctx.globalAlpha = 0.62; ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    } else if (pattern === 'corgi' || pattern === 'shiba' || pattern === 'husky' || pattern === 'collie') {
      const grad = ctx.createLinearGradient(0, H * 0.52, 0, H * 0.74);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(1, secondary);
      ctx.globalAlpha = 0.92; ctx.fillStyle = grad; ctx.fillRect(0, H * 0.52, W, H * 0.48);
      ctx.fillStyle = secondary; ctx.fillRect(0, H * 0.72, W, H * 0.28);
      ctx.fillStyle = accent; ctx.globalAlpha = 0.22;
      ctx.fillRect(0, 0, W, H * 0.26);
    } else if (pattern === 'merle') {
      for (let i = 0; i < 48; i++) {
        ctx.fillStyle = i % 3 === 0 ? secondary : accent;
        ctx.globalAlpha = 0.64;
        ctx.beginPath();
        ctx.ellipse(rand() * W, rand() * H, 8 + rand() * 18, 5 + rand() * 14, rand() * PI, 0, PI * 2);
        ctx.fill();
      }
    } else if (pattern === 'sarasa' || pattern === 'panda') {
      for (let i = 0; i < 9; i++) {
        ctx.fillStyle = accent; ctx.globalAlpha = 0.88;
        ctx.beginPath();
        ctx.ellipse(28 + rand() * (W - 56), 28 + rand() * (H - 56), 26 + rand() * 34, 18 + rand() * 26, rand() * PI, 0, PI * 2);
        ctx.fill();
      }
    } else if (pattern === 'starry') {
      for (let i = 0; i < 58; i++) {
        ctx.fillStyle = i % 3 === 0 ? accent : secondary;
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.arc(rand() * W, rand() * H, 2.5 + rand() * 7.5, 0, PI * 2);
        ctx.fill();
      }
    }

    // Shimmering overlapping scalloped scales on all goldfish coats!
    if (isFish || pattern === 'pearl') {
      ctx.strokeStyle = secondary;
      ctx.lineWidth = 1.6;
      ctx.globalAlpha = 0.36;
      for (let y = 10; y < H; y += 15) {
        const off = (Math.floor(y / 15) % 2) * 9;
        for (let x = -8 + off; x < W + 8; x += 18) {
          ctx.beginPath();
          ctx.arc(x, y, 8.5, 0.15 * PI, 0.85 * PI);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    return tex;
  }

  function makeShadowDisc(radius) {
    const c = document.createElement('canvas'); c.width = 64; c.height = 64;
    const ctx = c.getContext('2d'), g = ctx.createRadialGradient(32, 32, 3, 32, 32, 30);
    g.addColorStop(0, 'rgba(8,18,30,0.48)'); g.addColorStop(0.65, 'rgba(8,18,30,0.18)'); g.addColorStop(1, 'rgba(8,18,30,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
    const tex = new T.CanvasTexture(c);
    const mat = new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.85 });
    const mesh = new T.Mesh(new T.PlaneGeometry(radius * 2, radius * 2), mat);
    mesh.rotation.x = -PI / 2; mesh.position.y = 0.03;
    return mesh;
  }

  function stdMat(color, opts = {}) {
    return new T.MeshStandardMaterial({ color, roughness: opts.roughness ?? 0.72, metalness: opts.metalness ?? 0.04, ...opts });
  }

  /* ===================== SCULPTURAL 3D GEOMETRY HELPERS ===================== */
  // Builds an outward-facing organic loft oriented along +Z (tail at zMin -> head at zMax).
  function makeOrganicLoft(profileRY, radialSegs, deformFn) {
    const pts = profileRY.map(([r, y]) => new T.Vector2(Math.max(0.003, r), y));
    const geo = new T.LatheGeometry(pts, radialSegs);
    geo.rotateX(PI / 2); // +Y -> +Z (forward), proper rotation preserves outward normals!
    const pos = geo.attributes.position;
    let zMin = Infinity, zMax = -Infinity;
    for (let i = 0; i < pos.count; i++) {
      const z = pos.getZ(i);
      if (z < zMin) zMin = z;
      if (z > zMax) zMax = z;
    }
    const span = Math.max(0.001, zMax - zMin);
    if (deformFn) {
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
        const t = clamp((z - zMin) / span, 0, 1);
        const out = deformFn(x, y, z, t);
        pos.setXYZ(i, out[0], out[1], out[2]);
      }
    }
    geo.computeVertexNormals();
    return geo;
  }

  // Sculpted concave cupped upright ear (replaces boxy 4-sided pyramids!).
  function makeCuppedEar(w, h, cupDepth) {
    const geo = new T.PlaneGeometry(w, h, 8, 10);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const ux = pos.getX(i) / (w * 0.5); // -1..1
      const vy = pos.getY(i) / h + 0.5; // 0 (base) .. 1 (tip)
      const taper = Math.pow(Math.max(0, 1 - vy * 0.92), 0.72);
      const nx = ux * (w * 0.5) * (0.20 + 0.85 * taper);
      const ny = vy * h;
      const cup = (1 - ux * ux) * Math.sin(vy * PI) * cupDepth;
      const backCurve = -vy * vy * cupDepth * 0.35;
      pos.setXYZ(i, nx, ny, -cup + backCurve);
    }
    geo.computeVertexNormals();
    return geo;
  }

  // Sculpted velvety curved drooping teardrop ear for floppy-eared dogs.
  function makeFloppyEar(w, h, thick) {
    const geo = new T.SphereGeometry(0.5, 12, 12);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const t = clamp(0.5 - y, 0, 1); // 0 at top attachment, 1 at drooping tip
      const widthScale = w * (0.68 + 0.42 * Math.sin(t * PI * 0.88));
      const nx = x * widthScale;
      const ny = (y - 0.45) * h;
      const curl = Math.sin(t * PI) * thick * 0.45;
      const nz = z * thick + curl;
      pos.setXYZ(i, nx, ny, nz);
    }
    geo.computeVertexNormals();
    return geo;
  }

  // Expressive sculpted eyes with upper eyelid rim, iris, almond/round pupil & dual catchlights.
  function addSculptedEyes(parent, eyeColor, x, y, z, radius, { protruding = false, almond = false, rimColor = '#1e1a20' } = {}) {
    const eyeMat = new T.MeshStandardMaterial({
      color: eyeColor, roughness: 0.12, metalness: 0.08,
      emissive: new T.Color(eyeColor), emissiveIntensity: 0.16
    });
    const pupilMat = new T.MeshBasicMaterial({ color: '#101016' });
    const glintMat = new T.MeshBasicMaterial({ color: '#ffffff' });
    const rimMat = stdMat(rimColor, { roughness: 0.55 });
    for (const side of [-1, 1]) {
      const g = new T.Group();
      g.position.set(side * x, y, z);
      g.rotation.y = side * 0.14;
      const ball = new T.Mesh(new T.SphereGeometry(radius, 14, 12), eyeMat);
      if (protruding) ball.scale.set(1.36, 1.18, 1.28);
      else ball.scale.set(1.06, 1.0, 0.92);

      const pupil = new T.Mesh(new T.SphereGeometry(radius * 0.56, 10, 8), pupilMat);
      pupil.position.set(0, 0, radius * (protruding ? 0.84 : 0.56));
      if (almond) pupil.scale.set(0.56, 1.12, 0.72);
      else pupil.scale.set(1.0, 1.0, 0.72);

      const glintMain = new T.Mesh(new T.SphereGeometry(radius * 0.25, 8, 6), glintMat);
      glintMain.position.set(side * radius * 0.24, radius * 0.28, radius * (protruding ? 1.12 : 0.82));
      const glintSub = new T.Mesh(new T.SphereGeometry(radius * 0.12, 6, 6), glintMat);
      glintSub.position.set(-side * radius * 0.22, -radius * 0.18, radius * (protruding ? 1.08 : 0.80));

      // Delicate upper eyelid arc
      if (!protruding) {
        const lid = new T.Mesh(new T.TorusGeometry(radius * 1.02, radius * 0.13, 6, 14, PI * 0.88), rimMat);
        lid.position.set(0, radius * 0.10, radius * 0.24);
        lid.rotation.z = PI * 0.06;
        g.add(lid);
      } else {
        const ring = new T.Mesh(new T.TorusGeometry(radius * 1.15, radius * 0.16, 8, 16), rimMat);
        ring.position.set(0, 0, radius * 0.10);
        g.add(ring);
      }
      g.add(ball, pupil, glintMain, glintSub);
      parent.add(g);
    }
  }

  // Tapered organic limb with shoulder/haunch curve, tapered shaft & 3-toe cushioned paw.
  function makeSculptedLimb(upperR, lowerR, len, isHind, limbMat, pawMat) {
    const g = new T.Group();
    const haunch = new T.Mesh(new T.SphereGeometry(upperR * (isHind ? 1.28 : 1.10), 12, 10), limbMat);
    haunch.scale.set(0.92, 1.18, isHind ? 1.25 : 1.05);
    haunch.position.set(0, -upperR * 0.35, isHind ? -upperR * 0.15 : 0);
    g.add(haunch);

    const pts = [
      new T.Vector2(lowerR * 0.88, -len),
      new T.Vector2(lowerR * 1.02, -len * 0.65),
      new T.Vector2(lerp(lowerR, upperR, 0.55), -len * 0.30),
      new T.Vector2(upperR * 0.96, 0)
    ];
    const shaft = new T.Mesh(new T.LatheGeometry(pts, 12), limbMat);
    if (isHind) shaft.position.z = -upperR * 0.08;
    g.add(shaft);

    const pawGroup = new T.Group();
    pawGroup.position.set(0, -len - lowerR * 0.28, lowerR * 0.42);
    const pad = new T.Mesh(new T.SphereGeometry(lowerR * 1.12, 10, 8), pawMat);
    pad.scale.set(1.05, 0.62, 1.22);
    pawGroup.add(pad);
    for (const tx of [-0.52, 0, 0.52]) {
      const toe = new T.Mesh(new T.SphereGeometry(lowerR * 0.46, 8, 6), pawMat);
      toe.position.set(tx * lowerR * 1.25, -lowerR * 0.08, lowerR * 0.88 - Math.abs(tx) * lowerR * 0.25);
      toe.scale.set(0.9, 0.72, 1.15);
      pawGroup.add(toe);
    }
    g.add(pawGroup);
    return g;
  }

  /* ===================== 1. SCULPTED ARTICULATED 3D CAT ===================== */
  function buildCat(cfg, seed) {
    const root = new T.Group();
    const s = cfg.scale;
    const coatTex = makeCoatTexture(cfg.pattern, cfg.base, cfg.secondary, cfg.accent, seed);
    const bodyMat = stdMat('#ffffff', { map: coatTex, roughness: 0.74, emissive: new T.Color(cfg.base).multiplyScalar(0.11) });
    const pointMat = stdMat(cfg.pattern === 'pointed' ? cfg.accent : cfg.base, { roughness: 0.76, emissive: new T.Color(cfg.pattern === 'pointed' ? cfg.accent : cfg.base).multiplyScalar(0.08) });
    const bellyMat = stdMat(cfg.secondary, { roughness: 0.80, emissive: new T.Color(cfg.secondary).multiplyScalar(0.06) });
    const innerEarMat = stdMat('#f2b6b0', { roughness: 0.78, side: T.DoubleSide });
    const noseMat = stdMat(cfg.base === '#252630' ? '#3a343b' : '#eb8f94', { roughness: 0.30 });

    const baseRigY = 0.35 * s;
    const rig = new T.Group();
    rig.position.y = baseRigY;
    root.add(rig);

    // Sculpted feline torso loft: arched spine, graceful slim waist, rounded ribcage & haunches!
    const torsoGeo = makeOrganicLoft([
      [0.015 * s, -0.32 * s],
      [0.115 * s, -0.27 * s],
      [0.162 * s, -0.17 * s],
      [0.145 * s, -0.02 * s],
      [0.165 * s, 0.14 * s],
      [0.148 * s, 0.25 * s],
      [0.088 * s, 0.31 * s],
      [0.015 * s, 0.34 * s]
    ], 18, (x, y, z, t) => {
      const waist = 1.0 - 0.12 * Math.exp(-Math.pow((t - 0.45) * 3.8, 2));
      const spineArch = Math.sin(t * PI) * 0.024 * s;
      const chestDrop = Math.exp(-Math.pow((t - 0.76) * 4.0, 2)) * -0.022 * s;
      return [x * 0.90 * waist, y * 1.04 + spineArch + (y < 0 ? chestDrop : 0), z];
    });
    const torso = new T.Mesh(torsoGeo, bodyMat);
    rig.add(torso);

    // Sloped sculptural feline neck connecting chest cleanly to head
    const neck = new T.Mesh(new T.CylinderGeometry(0.082 * s, 0.112 * s, 0.16 * s, 14), bodyMat);
    neck.position.set(0, 0.10 * s, 0.25 * s);
    neck.rotation.x = 0.48;
    rig.add(neck);

    // Layered fluffy chest ruff for long-haired breeds
    if (cfg.fluffy) {
      for (const [rx, ry, rz, rad] of [[0, 0.01, 0.24, 0.16], [-0.06, -0.01, 0.22, 0.12], [0.06, -0.01, 0.22, 0.12]]) {
        const ruff = new T.Mesh(new T.SphereGeometry(rad * s, 12, 10), bellyMat);
        ruff.position.set(rx * s, ry * s, rz * s);
        ruff.scale.set(1.05, 0.95, 0.85);
        rig.add(ruff);
      }
    }

    // Sculpted feline head group
    const headGroup = new T.Group();
    headGroup.position.set(0, 0.19 * s, 0.31 * s);
    rig.add(headGroup);

    const headGeo = new T.SphereGeometry(0.158 * s, 20, 16);
    const hp = headGeo.attributes.position;
    for (let i = 0; i < hp.count; i++) {
      let hx = hp.getX(i), hy = hp.getY(i), hz = hp.getZ(i);
      // Soft feline cheek fullness & gentle tapering toward chin
      const cheek = Math.exp(-Math.pow((hy + 0.025 * s) / (0.09 * s), 2)) * 0.11;
      hx *= (1.06 + cheek);
      hy *= 0.92;
      hz *= (hz > 0 ? 1.04 : 0.94);
      hp.setXYZ(i, hx, hy, hz);
    }
    headGeo.computeVertexNormals();
    const head = new T.Mesh(headGeo, cfg.pattern === 'pointed' ? pointMat : bodyMat);
    headGroup.add(head);

    // Twin plump whisker pads + cute chin + sculpted inverted-triangle nose
    const padMat = cfg.pattern === 'pointed' ? pointMat : bellyMat;
    for (const side of [-1, 1]) {
      const pad = new T.Mesh(new T.SphereGeometry(0.048 * s, 12, 10), padMat);
      pad.position.set(side * 0.036 * s, -0.038 * s, 0.132 * s);
      pad.scale.set(1.08, 0.84, 0.96);
      headGroup.add(pad);
    }
    const chin = new T.Mesh(new T.SphereGeometry(0.034 * s, 10, 8), padMat);
    chin.position.set(0, -0.072 * s, 0.122 * s);
    chin.scale.set(1.1, 0.72, 0.9);
    headGroup.add(chin);

    const nose = new T.Mesh(new T.SphereGeometry(0.021 * s, 10, 8), noseMat);
    nose.position.set(0, -0.015 * s, 0.174 * s);
    nose.scale.set(1.22, 0.85, 0.72);
    headGroup.add(nose);

    addSculptedEyes(headGroup, cfg.eye, 0.064 * s, 0.024 * s, 0.124 * s, 0.031 * s, { almond: true });

    // Sculpted concave cupped feline ears with warm inner concha!
    const earW = 0.105 * s * cfg.earScale, earH = 0.135 * s * cfg.earScale;
    const outerEarGeo = makeCuppedEar(earW, earH, 0.028 * s);
    const innerEarGeo = makeCuppedEar(earW * 0.66, earH * 0.72, 0.018 * s);
    const outerEarMat = pointMat.clone(); outerEarMat.side = T.DoubleSide;
    const ears = [];
    for (const side of [-1, 1]) {
      const eg = new T.Group();
      eg.position.set(side * 0.092 * s, 0.105 * s, 0.008 * s);
      eg.rotation.set(0.10, side * 0.24, -side * 0.26);
      const outer = new T.Mesh(outerEarGeo, outerEarMat);
      const inner = new T.Mesh(innerEarGeo, innerEarMat);
      inner.position.set(0, 0.006 * s, 0.008 * s);
      eg.add(outer, inner);
      headGroup.add(eg);
      ears.push(eg);
    }

    // Delicate gently arched whiskers
    const whiskerMat = new T.MeshBasicMaterial({ color: '#f7f2e8' });
    for (const side of [-1, 1]) {
      for (let w = -1; w <= 1; w++) {
        const wh = new T.Mesh(new T.CylinderGeometry(0.0018 * s, 0.0012 * s, 0.145 * s, 4), whiskerMat);
        wh.rotation.z = PI / 2 + side * (w * 0.15 + 0.06);
        wh.rotation.y = -side * 0.24;
        wh.position.set(side * 0.102 * s, (-0.036 + w * 0.013) * s, 0.138 * s);
        headGroup.add(wh);
      }
    }

    // 4 sculpted tapered feline limbs with 3-toe cushioned paws
    const limbMat = cfg.pattern === 'pointed' ? pointMat : bodyMat;
    const pawMat = cfg.pattern === 'pointed' ? pointMat : bellyMat;
    const legSpecs = [
      [-0.092 * s, -0.04 * s, 0.18 * s, false],
      [0.092 * s, -0.04 * s, 0.18 * s, false],
      [-0.096 * s, -0.03 * s, -0.18 * s, true],
      [0.096 * s, -0.03 * s, -0.18 * s, true]
    ];
    const legs = legSpecs.map(([lx, ly, lz, isHind]) => {
      const g = makeSculptedLimb(0.048 * s, 0.030 * s, 0.275 * s, isHind, limbMat, pawMat);
      g.position.set(lx, ly, lz);
      rig.add(g);
      return g;
    });

    // 3-segment smoothly tapered lofted tail (plush plume vs sleek whip)
    const tailSegs = [];
    let parentSeg = rig;
    const tf = cfg.tailFluff;
    for (let i = 0; i < 3; i++) {
      const pivot = new T.Group();
      if (i === 0) pivot.position.set(0, 0.065 * s, -0.28 * s);
      else pivot.position.set(0, 0.155 * s, 0);
      const r0 = (0.040 - i * 0.006) * s * tf;
      const r1 = (0.035 - i * 0.007) * s * tf;
      const pts = [
        new T.Vector2(Math.max(0.005, r0 * 0.85), 0),
        new T.Vector2(Math.max(0.005, r0), 0.05 * s),
        new T.Vector2(Math.max(0.005, r1), 0.14 * s),
        new T.Vector2(Math.max(0.004, i === 2 ? r1 * 0.45 : r1 * 0.85), 0.175 * s)
      ];
      const seg = new T.Mesh(new T.LatheGeometry(pts, 12), i === 2 ? pointMat : bodyMat);
      pivot.add(seg);
      parentSeg.add(pivot);
      tailSegs.push(pivot);
      parentSeg = pivot;
    }

    const shadow = makeShadowDisc(0.38 * s);
    root.add(shadow);

    return { root, rig, headGroup, ears, legs, tailSegs, shadow, hitRadius: 0.70 * s, baseRigY };
  }

  /* ===================== 2. SCULPTED ARTICULATED 3D DOG ===================== */
  function buildDog(cfg, seed) {
    const root = new T.Group();
    const s = cfg.scale, ls = cfg.legScale, bl = cfg.bodyLen;
    const coatTex = makeCoatTexture(cfg.pattern, cfg.base, cfg.secondary, cfg.accent, seed);
    const bodyMat = stdMat('#ffffff', { map: coatTex, roughness: 0.76, emissive: new T.Color(cfg.base).multiplyScalar(0.11) });
    const secMat = stdMat(cfg.secondary, { roughness: 0.80, emissive: new T.Color(cfg.secondary).multiplyScalar(0.06) });
    const accMat = stdMat(cfg.accent, { roughness: 0.76, emissive: new T.Color(cfg.accent).multiplyScalar(0.06) });
    const noseMat = stdMat('#1c1717', { roughness: 0.18, metalness: 0.08 });
    const tongueMat = stdMat('#f2859a', { roughness: 0.36 });

    const legLen = 0.28 * ls * s;
    const baseRigY = (0.14 + legLen) * s;
    const rig = new T.Group();
    rig.position.y = baseRigY;
    root.add(rig);

    // Sculpted canine torso loft: deep athletic barrel chest, tucked waist & rounded haunches!
    const torsoGeo = makeOrganicLoft([
      [0.020 * s, -0.36 * bl * s],
      [0.145 * s, -0.30 * bl * s],
      [0.188 * s, -0.18 * bl * s],
      [0.168 * s, -0.02 * bl * s],
      [0.205 * s, 0.15 * bl * s],
      [0.185 * s, 0.27 * bl * s],
      [0.115 * s, 0.34 * bl * s],
      [0.020 * s, 0.37 * bl * s]
    ], 18, (x, y, z, t) => {
      const chest = Math.exp(-Math.pow((t - 0.76) * 3.6, 2));
      const waist = 1.0 - 0.14 * Math.exp(-Math.pow((t - 0.38) * 4.0, 2));
      const tuck = y < 0 ? Math.exp(-Math.pow((t - 0.32) * 3.8, 2)) * 0.038 * s : 0;
      const chestDrop = y < 0 ? -chest * 0.036 * s : chest * 0.020 * s;
      return [x * (0.94 * waist), y * 1.02 + tuck + chestDrop, z];
    });
    const torso = new T.Mesh(torsoGeo, bodyMat);
    rig.add(torso);

    // Sturdy sloped canine neck joining barrel chest to head
    const neck = new T.Mesh(new T.CylinderGeometry(0.105 * s, 0.142 * s, 0.20 * s, 14), cfg.fluffy ? secMat : bodyMat);
    neck.position.set(0, 0.12 * s, 0.27 * bl * s);
    neck.rotation.x = 0.52;
    rig.add(neck);

    if (cfg.fluffy) {
      for (const [cx, cy, cz, cr] of [[0, 0.02, 0.27 * bl, 0.185], [-0.08, 0.01, 0.24 * bl, 0.14], [0.08, 0.01, 0.24 * bl, 0.14]]) {
        const mane = new T.Mesh(new T.SphereGeometry(cr * s, 12, 10), secMat);
        mane.position.set(cx * s, cy * s, cz * s);
        mane.scale.set(1.05, 1.0, 0.88);
        rig.add(mane);
      }
    }

    // Adorable fluffy peach rump contour for Corgi
    if (cfg.pattern === 'corgi') {
      for (const side of [-1, 1]) {
        const peach = new T.Mesh(new T.SphereGeometry(0.115 * s, 12, 10), secMat);
        peach.position.set(side * 0.068 * s, 0.01 * s, -0.31 * bl * s);
        rig.add(peach);
      }
    }

    // Sculpted canine head group
    const headGroup = new T.Group();
    headGroup.position.set(0, 0.22 * s, 0.34 * bl * s);
    rig.add(headGroup);

    const headGeo = new T.SphereGeometry(0.175 * s, 20, 16);
    const hp = headGeo.attributes.position;
    for (let i = 0; i < hp.count; i++) {
      let hx = hp.getX(i), hy = hp.getY(i), hz = hp.getZ(i);
      hx *= 0.98 + Math.exp(-Math.pow((hy + 0.03 * s) / (0.09 * s), 2)) * 0.10;
      hy *= 0.96;
      hz *= (hz > 0 ? 1.06 : 0.96);
      hp.setXYZ(i, hx, hy, hz);
    }
    headGeo.computeVertexNormals();
    const head = new T.Mesh(headGeo, bodyMat);
    headGroup.add(head);

    // Expressive little eyebrow puffs!
    const browMat = (cfg.pattern === 'husky' || cfg.pattern === 'shiba' || cfg.pattern === 'corgi') ? secMat : bodyMat;
    for (const side of [-1, 1]) {
      const brow = new T.Mesh(new T.SphereGeometry(0.030 * s, 8, 6), browMat);
      brow.position.set(side * 0.062 * s, 0.075 * s, 0.125 * s);
      brow.scale.set(1.25, 0.65, 0.85);
      headGroup.add(brow);
    }

    // Fluffy cloud crown for Poodle / Bichon
    if (cfg.earType === 'curly') {
      for (const [px, py, pz, pr] of [[0, 0.11, 0.01, 0.145], [-0.07, 0.08, 0.03, 0.10], [0.07, 0.08, 0.03, 0.10]]) {
        const puff = new T.Mesh(new T.SphereGeometry(pr * s, 12, 10), bodyMat);
        puff.position.set(px * s, py * s, pz * s);
        headGroup.add(puff);
      }
    }

    // Tapered sculpted snout + twin muzzle cheeks + lower jaw
    const snoutMat = (cfg.pattern === 'husky' || cfg.pattern === 'corgi' || cfg.pattern === 'shiba') ? secMat : bodyMat;
    const snoutGeo = makeOrganicLoft([
      [0.015 * s, 0],
      [0.092 * s, 0.02 * s],
      [0.082 * s, 0.09 * s],
      [0.062 * s, 0.16 * s],
      [0.038 * s, 0.195 * s],
      [0.012 * s, 0.21 * s]
    ], 14, (x, y, z, t) => [x * 1.06, y * 0.86 - t * 0.014 * s, z]);
    const snout = new T.Mesh(snoutGeo, snoutMat);
    snout.position.set(0, -0.024 * s, 0.065 * s);
    headGroup.add(snout);

    for (const side of [-1, 1]) {
      const cheek = new T.Mesh(new T.SphereGeometry(0.048 * s, 10, 8), snoutMat);
      cheek.position.set(side * 0.044 * s, -0.056 * s, 0.165 * s);
      cheek.scale.set(1.05, 0.85, 1.08);
      headGroup.add(cheek);
    }
    const jaw = new T.Mesh(new T.SphereGeometry(0.050 * s, 10, 8), snoutMat);
    jaw.position.set(0, -0.082 * s, 0.155 * s);
    jaw.scale.set(1.02, 0.58, 1.18);
    headGroup.add(jaw);

    const nose = new T.Mesh(new T.SphereGeometry(0.033 * s, 12, 10), noseMat);
    nose.position.set(0, -0.012 * s, 0.264 * s);
    nose.scale.set(1.24, 0.88, 0.85);
    headGroup.add(nose);

    // Curved happy animated pink tongue
    const tongueGeo = new T.CapsuleGeometry(0.022 * s, 0.056 * s, 6, 10);
    const tongue = new T.Mesh(tongueGeo, tongueMat);
    tongue.position.set(0, -0.092 * s, 0.195 * s);
    tongue.rotation.x = 0.48;
    tongue.scale.set(1.15, 1.0, 0.52);
    headGroup.add(tongue);

    addSculptedEyes(headGroup, cfg.eye, 0.072 * s, 0.036 * s, 0.132 * s, 0.030 * s);

    // Breed-authentic sculpted hinged ears
    const ears = [];
    const innerDogEar = stdMat('#ebb5b2', { roughness: 0.82, side: T.DoubleSide });
    const earOuterMat = bodyMat.clone(); earOuterMat.side = T.DoubleSide;
    const accOuterMat = accMat.clone(); accOuterMat.side = T.DoubleSide;
    for (const side of [-1, 1]) {
      const eg = new T.Group();
      if (cfg.earType === 'upright') {
        eg.position.set(side * 0.105 * s, 0.125 * s, 0.005 * s);
        eg.rotation.set(0.08, side * 0.24, -side * 0.24);
        const eScale = cfg.pattern === 'corgi' ? 1.38 : 1.04;
        const outer = new T.Mesh(makeCuppedEar(0.118 * s * eScale, 0.165 * s * eScale, 0.032 * s), earOuterMat);
        const inner = new T.Mesh(makeCuppedEar(0.076 * s * eScale, 0.118 * s * eScale, 0.020 * s), innerDogEar);
        inner.position.set(0, 0.008 * s, 0.009 * s);
        eg.add(outer, inner);
      } else if (cfg.earType === 'floppy') {
        eg.position.set(side * 0.148 * s, 0.082 * s, 0.015 * s);
        const ear = new T.Mesh(makeFloppyEar(0.125 * s, 0.22 * s, 0.044 * s), cfg.pattern === 'tricolor' ? accMat : bodyMat);
        ear.rotation.z = side * 0.14;
        eg.add(ear);
      } else if (cfg.earType === 'curly') {
        eg.position.set(side * 0.142 * s, 0.075 * s, 0.015 * s);
        for (let k = 0; k < 3; k++) {
          const pom = new T.Mesh(new T.SphereGeometry((0.068 - k * 0.008) * s, 10, 8), bodyMat);
          pom.position.set(side * 0.016 * s, (-0.035 - k * 0.062) * s, (k === 1 ? 0.012 : 0) * s);
          eg.add(pom);
        }
      } else { // semi-erect folded tip (Collie, Aussie, Whippet)
        eg.position.set(side * 0.112 * s, 0.118 * s, 0.005 * s);
        eg.rotation.set(0.28, side * 0.20, -side * 0.36);
        const outer = new T.Mesh(makeCuppedEar(0.105 * s, 0.142 * s, 0.028 * s), accOuterMat);
        eg.add(outer);
      }
      headGroup.add(eg);
      ears.push(eg);
    }

    // 4 sculpted tapered canine limbs with 3-toe paws
    const limbMat = (cfg.pattern === 'collie' || cfg.pattern === 'corgi') ? secMat : bodyMat;
    const legSpecs = [
      [-0.114 * s, -0.04 * s, 0.21 * bl * s, false],
      [0.114 * s, -0.04 * s, 0.21 * bl * s, false],
      [-0.118 * s, -0.03 * s, -0.21 * bl * s, true],
      [0.118 * s, -0.03 * s, -0.21 * bl * s, true]
    ];
    const legs = legSpecs.map(([lx, ly, lz, isHind]) => {
      const g = makeSculptedLimb(0.058 * s, 0.036 * s, legLen, isHind, limbMat, secMat);
      g.position.set(lx, ly, lz);
      rig.add(g);
      return g;
    });

    // Sculpted breed-specific wagging tail
    const tailGroup = new T.Group();
    tailGroup.position.set(0, 0.08 * s, -0.32 * bl * s);
    if (cfg.tailType === 'nub') {
      const nub = new T.Mesh(new T.SphereGeometry(0.064 * s, 12, 10), secMat);
      nub.scale.set(1.08, 0.92, 1.15);
      nub.position.set(0, 0.02 * s, -0.035 * s);
      tailGroup.add(nub);
    } else if (cfg.tailType === 'curl') {
      const t1 = new T.Mesh(new T.TorusGeometry(0.11 * s, 0.052 * s, 10, 18, PI * 1.32), cfg.fluffy ? secMat : bodyMat);
      t1.rotation.y = PI / 2;
      t1.position.set(0, 0.115 * s, 0.015 * s);
      tailGroup.add(t1);
    } else if (cfg.tailType === 'pom') {
      const stem = new T.Mesh(new T.CylinderGeometry(0.022 * s, 0.032 * s, 0.16 * s, 10), bodyMat);
      stem.position.set(0, 0.08 * s, -0.05 * s); stem.rotation.x = -0.5;
      const pom = new T.Mesh(new T.SphereGeometry(0.078 * s, 12, 10), secMat);
      pom.position.set(0, 0.16 * s, -0.10 * s);
      tailGroup.add(stem, pom);
    } else {
      const plumePts = [
        new T.Vector2(0.038 * s, 0),
        new T.Vector2((cfg.tailType === 'feather' ? 0.068 : 0.044) * s, 0.12 * s),
        new T.Vector2((cfg.tailType === 'feather' ? 0.056 : 0.032) * s, 0.25 * s),
        new T.Vector2(0.012 * s, 0.34 * s)
      ];
      const tail = new T.Mesh(new T.LatheGeometry(plumePts, 12), cfg.tailType === 'feather' ? secMat : bodyMat);
      tail.position.set(0, 0.02 * s, -0.02 * s);
      tail.rotation.x = -0.72;
      tailGroup.add(tail);
    }
    rig.add(tailGroup);

    const shadow = makeShadowDisc(0.48 * s);
    root.add(shadow);

    return { root, rig, headGroup, ears, tongue, legs, tailGroup, shadow, hitRadius: 0.88 * s, baseRigY };
  }

  /* ===================== 3. SCULPTED 3D BIRD WITH LAYERED WINGS ===================== */
  function buildBird(cfg) {
    const root = new T.Group();
    const s = cfg.scale;
    const bodyMat = stdMat(cfg.body, { roughness: 0.62, emissive: new T.Color(cfg.body).multiplyScalar(0.10) });
    const wingMat = stdMat(cfg.wing, { roughness: 0.58, side: T.DoubleSide, emissive: new T.Color(cfg.wing).multiplyScalar(0.08) });
    const bellyMat = stdMat(cfg.belly, { roughness: 0.68, emissive: new T.Color(cfg.belly).multiplyScalar(0.08) });
    const headMat = stdMat(cfg.head, { roughness: 0.60, emissive: new T.Color(cfg.head).multiplyScalar(0.10) });
    const accentMat = stdMat(cfg.accent, { roughness: 0.62, side: T.DoubleSide });
    const beakMat = stdMat(cfg.beak, { roughness: 0.30 });
    const legMat = stdMat('#5c4636', { roughness: 0.72 });

    const bodyGroup = new T.Group();
    bodyGroup.position.y = 0.16 * s;
    root.add(bodyGroup);

    // Sculpted aerodynamic teardrop songbird body loft
    const puff = cfg.puffball ? 1.22 : 1.0;
    const bodyGeo = makeOrganicLoft([
      [0.010 * s, -0.24 * s],
      [0.068 * s, -0.17 * s],
      [0.128 * s * puff, -0.04 * s],
      [0.145 * s * puff, 0.08 * s],
      [0.118 * s * puff, 0.17 * s],
      [0.062 * s, 0.22 * s],
      [0.012 * s, 0.24 * s]
    ], 16, (x, y, z, t) => {
      const breast = Math.exp(-Math.pow((t - 0.65) * 3.2, 2)) * -0.025 * s;
      return [x * (cfg.puffball ? 1.02 : 0.88), y * (cfg.puffball ? 0.98 : 0.86) + (y < 0 ? breast : 0), z];
    });
    const body = new T.Mesh(bodyGeo, bodyMat);
    bodyGroup.add(body);

    const belly = new T.Mesh(new T.SphereGeometry(0.118 * s * puff, 14, 12), bellyMat);
    belly.position.set(0, -0.042 * s, 0.052 * s);
    belly.scale.set(0.92, 0.82, 1.18);
    bodyGroup.add(belly);

    // Smooth curved avian neck + sculpted head
    const headGroup = new T.Group();
    headGroup.position.set(0, 0.112 * s, 0.155 * s);
    bodyGroup.add(headGroup);

    const head = new T.Mesh(new T.SphereGeometry(0.094 * s * (cfg.puffball ? 1.10 : 1.0), 16, 14), headMat);
    head.scale.set(0.96, 0.94, 1.06);
    headGroup.add(head);

    addSculptedEyes(headGroup, '#15151a', 0.056 * s, 0.022 * s, 0.054 * s, 0.021 * s, { rimColor: cfg.accent });

    // Sculpted two-part upper & lower beak
    const beakLen = (cfg.longBeak ? 0.185 : 0.092) * s;
    const upperBeak = new T.Mesh(new T.ConeGeometry(0.024 * s, beakLen, 8), beakMat);
    upperBeak.rotation.x = PI / 2 + 0.06;
    upperBeak.scale.set(0.88, 1.0, 0.72);
    upperBeak.position.set(0, 0.002 * s, 0.084 * s + beakLen * 0.44);
    const lowerBeak = new T.Mesh(new T.ConeGeometry(0.018 * s, beakLen * 0.86, 8), beakMat);
    lowerBeak.rotation.x = PI / 2 - 0.04;
    lowerBeak.scale.set(0.82, 1.0, 0.58);
    lowerBeak.position.set(0, -0.011 * s, 0.080 * s + beakLen * 0.38);
    headGroup.add(upperBeak, lowerBeak);

    // Sculpted fanned feather crest (Hoopoe / Skylark / Fairy-wren)
    if (cfg.crest) {
      for (let i = 0; i < 5; i++) {
        const feather = new T.Mesh(new T.ConeGeometry(0.017 * s, (0.105 - i * 0.008) * s, 6), i % 2 ? accentMat : headMat);
        feather.scale.set(0.55, 1.0, 1.25);
        feather.position.set(0, 0.098 * s, (0.032 - i * 0.024) * s);
        feather.rotation.x = -0.18 - i * 0.22;
        headGroup.add(feather);
      }
    }

    // Layered 3D sculpted cambered wings (shoulder covert pad + 5 overlapping tapered flight feathers!)
    function makeLayeredWing(side) {
      const wg = new T.Group();
      wg.position.set(side * 0.092 * s, 0.038 * s, 0.032 * s);
      const covert = new T.Mesh(new T.SphereGeometry(0.095 * s, 10, 8), bodyMat);
      covert.scale.set(1.55, 0.34, 1.15);
      covert.position.set(side * 0.09 * s, 0.006 * s, -0.01 * s);
      wg.add(covert);

      for (let f = 0; f < 5; f++) {
        const frac = f / 4;
        const fLen = (0.44 - frac * 0.14) * s;
        const fGeo = new T.ConeGeometry(0.048 * s, fLen, 6);
        fGeo.scale(1.0, 1.0, 0.22);
        fGeo.rotateZ(-side * PI / 2);
        const fm = new T.Mesh(fGeo, f === 0 ? accentMat : wingMat);
        fm.position.set(side * (0.14 + (1 - frac) * 0.15) * s, -frac * 0.006 * s, (0.03 - frac * 0.12) * s);
        fm.rotation.y = side * (0.16 - frac * 0.42);
        wg.add(fm);
      }
      return wg;
    }
    const leftWing = makeLayeredWing(1);
    const rightWing = makeLayeredWing(-1);
    bodyGroup.add(leftWing, rightWing);

    // Layered fan of individual tapered tail feathers
    const tailGroup = new T.Group();
    tailGroup.position.set(0, 0.008 * s, -0.20 * s);
    if (cfg.forkTail) {
      for (const side of [-1, 1]) {
        const outer = new T.Mesh(new T.ConeGeometry(0.026 * s, 0.30 * s, 6), wingMat);
        outer.scale.set(1.0, 1.0, 0.22);
        outer.rotation.x = -PI / 2; outer.rotation.z = side * 0.24;
        outer.position.set(side * 0.048 * s, 0, -0.13 * s);
        const inner = new T.Mesh(new T.ConeGeometry(0.022 * s, 0.17 * s, 6), wingMat);
        inner.scale.set(1.0, 1.0, 0.22);
        inner.rotation.x = -PI / 2; inner.rotation.z = side * 0.08;
        inner.position.set(side * 0.018 * s, 0, -0.075 * s);
        tailGroup.add(outer, inner);
      }
    } else {
      const tLen = (cfg.longTail ? 0.38 : 0.20) * s;
      const fanCount = cfg.longTail ? 3 : 5;
      for (let i = 0; i < fanCount; i++) {
        const off = i - (fanCount - 1) * 0.5;
        const feather = new T.Mesh(new T.ConeGeometry(0.024 * s, tLen * (1 - Math.abs(off) * 0.08), 6), (cfg.longTail && i === 1) ? accentMat : wingMat);
        feather.scale.set(1.0, 1.0, 0.22);
        feather.rotation.x = -PI / 2;
        feather.rotation.z = off * 0.11;
        feather.position.set(off * 0.020 * s, 0, -tLen * 0.44);
        tailGroup.add(feather);
      }
    }
    bodyGroup.add(tailGroup);

    // Delicate slender avian legs with 3 splayed front toes + 1 rear hallux toe!
    const legsGroup = new T.Group();
    for (const side of [-1, 1]) {
      const leg = new T.Mesh(new T.CylinderGeometry(0.007 * s, 0.006 * s, 0.14 * s, 6), legMat);
      leg.position.set(side * 0.046 * s, -0.082 * s, 0.012 * s);
      legsGroup.add(leg);
      for (const ang of [-0.42, 0, 0.42]) {
        const toe = new T.Mesh(new T.CylinderGeometry(0.004 * s, 0.003 * s, 0.052 * s, 5), legMat);
        toe.rotation.x = PI / 2; toe.rotation.z = -ang;
        toe.position.set(side * 0.046 * s + Math.sin(ang) * 0.022 * s, -0.150 * s, 0.012 * s + Math.cos(ang) * 0.024 * s);
        legsGroup.add(toe);
      }
      const hallux = new T.Mesh(new T.CylinderGeometry(0.004 * s, 0.003 * s, 0.032 * s, 5), legMat);
      hallux.rotation.x = PI / 2;
      hallux.position.set(side * 0.046 * s, -0.150 * s, -0.006 * s);
      legsGroup.add(hallux);
    }
    bodyGroup.add(legsGroup);

    const shadow = makeShadowDisc(0.24 * s);
    root.add(shadow);

    return { root, bodyGroup, headGroup, leftWing, rightWing, tailGroup, legsGroup, shadow, hitRadius: 0.68 * s };
  }

  /* ===================== 4. SCULPTED SKY-SWIMMING 3D GOLDFISH ===================== */
  function buildGoldfish(cfg, seed, sizeScale = 1.0) {
    const root = new T.Group();
    const s = cfg.scale * sizeScale;
    const scaleTex = makeCoatTexture(cfg.pattern, cfg.body, cfg.fin, cfg.spot, seed, true);
    const bodyMat = new T.MeshStandardMaterial({
      color: '#ffffff', map: scaleTex, roughness: 0.24, metalness: 0.16,
      emissive: new T.Color(cfg.body).multiplyScalar(0.18)
    });

    const bodyGroup = new T.Group();
    root.add(bodyGroup);

    // Hydrodynamic sculpted goldfish body loft: pouty lips -> cheek gills -> arched back/belly -> graceful narrow tail peduncle!
    const plump = cfg.highBack ? 1.18 : 0.88;
    const bodyGeo = makeOrganicLoft([
      [0.012 * s, -0.48 * s], // tail peduncle tip
      [0.058 * s, -0.40 * s], // narrow graceful tail stalk
      [0.145 * s, -0.25 * s],
      [0.245 * s * plump, -0.08 * s],
      [0.290 * s * plump, 0.10 * s],
      [0.255 * s * plump, 0.25 * s],
      [0.165 * s, 0.38 * s],
      [0.072 * s, 0.46 * s], // cute snout
      [0.016 * s, 0.49 * s]
    ], 22, (x, y, z, t) => {
      const widthRatio = cfg.highBack ? 0.64 : 0.52;
      // Arched dorsal hump & full curved belly
      const dorsalArch = (y > 0) ? Math.sin(t * PI) * (cfg.highBack ? 0.085 : 0.032) * s : 0;
      const bellyCurve = (y < 0) ? -Math.sin(Math.pow(t, 0.85) * PI) * (cfg.highBack ? 0.080 : 0.035) * s : 0;
      // Subtle flared gill-cover cheeks around t ≈ 0.72
      const gillFlare = Math.exp(-Math.pow((t - 0.72) * 8.0, 2)) * 0.025 * s * Math.sign(x);
      return [x * widthRatio + gillFlare, y * (cfg.highBack ? 1.06 : 0.82) + dorsalArch + bellyCurve, z];
    });
    const body = new T.Mesh(bodyGeo, bodyMat);
    bodyGroup.add(body);

    // Cute sculpted upturned goldfish lips at snout tip
    const lipMat = stdMat(cfg.spot || cfg.fin, { roughness: 0.30, emissive: new T.Color(cfg.fin).multiplyScalar(0.14) });
    const lips = new T.Mesh(new T.TorusGeometry(0.038 * s, 0.014 * s, 8, 14), lipMat);
    lips.position.set(0, 0.008 * s, 0.478 * s);
    lips.rotation.x = -0.18;
    bodyGroup.add(lips);

    // Sculpted berry-cluster crown wen (6 overlapping pearl lobules) for Oranda / Lionhead / Ranchu / Redcap
    if (cfg.wen) {
      const wenColor = cfg.pattern === 'redcap' ? cfg.spot : cfg.body;
      const wenMat = stdMat(wenColor, { roughness: 0.34, emissive: new T.Color(wenColor).multiplyScalar(0.18) });
      const lobules = [
        [0, 0.145, 0.33, 0.072],
        [-0.052, 0.125, 0.32, 0.062],
        [0.052, 0.125, 0.32, 0.062],
        [0, 0.115, 0.39, 0.058],
        [-0.042, 0.135, 0.26, 0.056],
        [0.042, 0.135, 0.26, 0.056]
      ];
      for (const [wx, wy, wz, wr] of lobules) {
        const lob = new T.Mesh(new T.SphereGeometry(wr * s, 10, 8), wenMat);
        lob.position.set(wx * s, wy * s, wz * s);
        bodyGroup.add(lob);
      }
    }

    // Glossy or protruding telescope eyes with golden/pearly eye-rings
    addSculptedEyes(bodyGroup, cfg.telescopeEyes ? '#ffe6a3' : '#1b1d26', 0.138 * s, 0.048 * s, 0.33 * s, (cfg.telescopeEyes ? 0.064 : 0.042) * s, {
      protruding: cfg.telescopeEyes,
      rimColor: cfg.telescopeEyes ? '#ffd98a' : cfg.fin
    });

    // Billowing translucent pleated silk fin shader with fine fin-ray striations & pearlescent rim!
    const finUniforms = {
      uTime: { value: 0 },
      uPhase: { value: seed * 3.7 },
      uColorA: { value: new T.Color(cfg.fin) },
      uColorB: { value: new T.Color(cfg.spot) }
    };
    const veilMat = new T.ShaderMaterial({
      uniforms: finUniforms,
      transparent: true, depthWrite: false, side: T.DoubleSide,
      vertexShader: `
        uniform float uTime, uPhase;
        varying vec2 vUv;
        void main(){
          vUv = uv;
          vec3 p = position;
          float trail = clamp(-p.z / 1.45, 0., 1.25);
          float wave = sin(uTime * 4.2 + uPhase - trail * 4.6) * 0.24 * trail * trail;
          float flutter = cos(uTime * 2.9 + uPhase + p.y * 3.4) * 0.065 * trail;
          p.x += wave + flutter;
          p.y += sin(uTime * 2.2 + uPhase - trail * 2.8) * 0.065 * trail;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
        }`,
      fragmentShader: `
        uniform vec3 uColorA, uColorB;
        varying vec2 vUv;
        void main(){
          float fadeEdge = smoothstep(0.0, 0.12, vUv.x) * (1.0 - smoothstep(0.56, 1.0, vUv.x));
          float rays = 0.82 + 0.18 * pow(0.5 + 0.5 * sin(vUv.y * 46.0), 2.0);
          vec3 col = mix(uColorA, uColorB, smoothstep(0.14, 0.85, vUv.x) * 0.52) * rays;
          col += vec3(0.22, 0.19, 0.14) * (1.0 - vUv.x) + vec3(0.18, 0.16, 0.12) * smoothstep(0.62, 0.92, vUv.x);
          float alpha = (0.36 + 0.46 * (1.0 - vUv.x)) * fadeEdge;
          if (alpha < 0.02) discard;
          gl_FragColor = vec4(col, alpha);
          #include <colorspace_fragment>
        }`
    });

    // Quad-lobed billowing butterfly / veil tail extending seamlessly from the tail peduncle (-Z)
    const tailLen = 1.02 * cfg.veilLen * s;
    const tailGeo = new T.PlaneGeometry(tailLen, 0.62 * s, 14, 6);
    const tp = tailGeo.attributes.position;
    for (let i = 0; i < tp.count; i++) {
      const u = clamp((tp.getX(i) / tailLen) + 0.5, 0, 1);
      const v = tp.getY(i) / (0.62 * s);
      const flare = 0.18 + Math.pow(u, 0.72) * 1.24;
      const scallop = 1.0 - 0.24 * Math.exp(-Math.pow(v * 4.2, 2.0)) * u;
      tp.setXYZ(i, 0, v * 0.62 * s * flare, -u * tailLen * scallop);
    }
    tailGeo.computeVertexNormals();

    // 4 graceful silk tail lobes: upper-left, upper-right, lower-left, lower-right!
    for (const side of [-1, 1]) {
      const upperLobe = new T.Mesh(tailGeo, veilMat);
      upperLobe.position.set(side * 0.025 * s, 0.04 * s, -0.42 * s);
      upperLobe.rotation.set(0.16, side * 0.28, side * 0.14);
      bodyGroup.add(upperLobe);

      const lowerLobe = new T.Mesh(tailGeo, veilMat);
      lowerLobe.scale.set(1, 0.76, 0.84);
      lowerLobe.position.set(side * 0.032 * s, -0.05 * s, -0.40 * s);
      lowerLobe.rotation.set(-0.22, side * 0.42, -side * 0.24);
      bodyGroup.add(lowerLobe);
    }

    // Flowing translucent sail-like dorsal fin (omitted on Ranchu / Lionhead)
    if (!cfg.noDorsal) {
      const dGeo = new T.PlaneGeometry(0.56 * s, 0.36 * s, 8, 4);
      const dp = dGeo.attributes.position;
      for (let i = 0; i < dp.count; i++) {
        const u = clamp(dp.getX(i) / (0.56 * s) + 0.5, 0, 1);
        const v = clamp(dp.getY(i) / (0.36 * s) + 0.5, 0, 1);
        dp.setXYZ(i, 0, v * 0.34 * s * Math.sin(u * PI * 0.88 + 0.18), (0.5 - u) * 0.56 * s);
      }
      dGeo.computeVertexNormals();
      const dorsal = new T.Mesh(dGeo, veilMat);
      dorsal.position.set(0, (cfg.highBack ? 0.30 : 0.21) * s, -0.02 * s);
      bodyGroup.add(dorsal);
    }

    // Flowing translucent anal fin + paired pelvic fins
    const analGeo = new T.PlaneGeometry(0.26 * s, 0.20 * s, 6, 3);
    const ap = analGeo.attributes.position;
    for (let i = 0; i < ap.count; i++) {
      const u = clamp(ap.getX(i) / (0.26 * s) + 0.5, 0, 1);
      const v = clamp(ap.getY(i) / (0.20 * s) + 0.5, 0, 1);
      ap.setXYZ(i, 0, -v * 0.20 * s * Math.sin(u * PI * 0.85 + 0.2), (0.5 - u) * 0.26 * s);
    }
    analGeo.computeVertexNormals();
    const analFin = new T.Mesh(analGeo, veilMat);
    analFin.position.set(0, -0.17 * s, -0.24 * s);
    bodyGroup.add(analFin);

    const pecMat = new T.MeshBasicMaterial({ color: cfg.fin, transparent: true, opacity: 0.64, side: T.DoubleSide, depthWrite: false });
    const pecGeo = new T.CircleGeometry(0.21 * s, 12, 0, PI * 1.15);
    const leftPec = new T.Mesh(pecGeo, pecMat);
    leftPec.position.set(0.16 * s, -0.10 * s, 0.14 * s);
    leftPec.rotation.set(PI / 2.2, 0.35, -0.3);
    const rightPec = new T.Mesh(pecGeo, pecMat);
    rightPec.position.set(-0.16 * s, -0.10 * s, 0.14 * s);
    rightPec.rotation.set(PI / 2.2, -0.35, PI + 0.3);
    bodyGroup.add(leftPec, rightPec);

    for (const side of [-1, 1]) {
      const pelvic = new T.Mesh(new T.CircleGeometry(0.13 * s, 10, 0, PI * 1.1), pecMat);
      pelvic.position.set(side * 0.08 * s, -0.22 * s, -0.02 * s);
      pelvic.rotation.set(PI / 2.4, side * 0.25, side > 0 ? -0.4 : PI + 0.4);
      bodyGroup.add(pelvic);
    }

    return { root, bodyGroup, leftPec, rightPec, finUniforms, hitRadius: 0.96 * s };
  }

  /* ===================== SPARKLE & SKY-BUBBLE PARTICLE POOL ===================== */
  function createSparklePool(scene) {
    const N = 160;
    const pos = new Float32Array(N * 3), vel = new Float32Array(N * 3), life = new Float32Array(N), maxLife = new Float32Array(N), col = new Float32Array(N * 3), size = new Float32Array(N);
    for (let i = 0; i < N; i++) { pos[i * 3 + 1] = -999; life[i] = 1; maxLife[i] = 1; size[i] = 1; }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('aColor', new T.BufferAttribute(col, 3));
    geo.setAttribute('aAlpha', new T.BufferAttribute(new Float32Array(N), 1));
    geo.setAttribute('aSize', new T.BufferAttribute(size, 1));
    const mat = new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false,
      vertexShader: `attribute vec3 aColor;attribute float aAlpha,aSize;varying vec3 vColor;varying float vAlpha;
        void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(aSize*120./max(1.5,-mv.z),2.,26.);vColor=aColor;vAlpha=aAlpha;}`,
      fragmentShader: `varying vec3 vColor;varying float vAlpha;
        void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float core=pow(1.-d,1.8);float ring=exp(-pow((d-.72)*7.,2.))*.55;gl_FragColor=vec4(vColor,(core+ring)*vAlpha);}`
    });
    const points = new T.Points(geo, mat);
    points.frustumCulled = false; points.renderOrder = 5;
    scene.add(points);
    let cursor = 0;
    const tmpCol = new T.Color();

    function emit(x, y, z, colorHex, count = 1, spread = 0.45, lift = 1.1, sz = 1.0) {
      tmpCol.set(colorHex);
      for (let i = 0; i < count; i++) {
        const idx = cursor; cursor = (cursor + 1) % N;
        pos[idx * 3] = x + (Math.random() - 0.5) * spread;
        pos[idx * 3 + 1] = y + (Math.random() - 0.5) * spread * 0.5;
        pos[idx * 3 + 2] = z + (Math.random() - 0.5) * spread;
        vel[idx * 3] = (Math.random() - 0.5) * 0.65;
        vel[idx * 3 + 1] = lift * (0.65 + Math.random() * 0.65);
        vel[idx * 3 + 2] = (Math.random() - 0.5) * 0.65;
        col[idx * 3] = tmpCol.r; col[idx * 3 + 1] = tmpCol.g; col[idx * 3 + 2] = tmpCol.b;
        life[idx] = 0; maxLife[idx] = 0.9 + Math.random() * 0.9; size[idx] = sz * (0.7 + Math.random() * 0.6);
      }
    }

    function update(dt) {
      const alphaAttr = geo.attributes.aAlpha.array;
      for (let i = 0; i < N; i++) {
        if (life[i] < maxLife[i]) {
          life[i] += dt;
          const t = life[i] / maxLife[i];
          pos[i * 3] += vel[i * 3] * dt;
          pos[i * 3 + 1] += vel[i * 3 + 1] * dt;
          pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
          vel[i * 3 + 1] *= Math.max(0.2, 1 - dt * 0.7);
          alphaAttr[i] = t < 1 ? Math.sin(t * PI) * 0.85 : 0;
          if (t >= 1) pos[i * 3 + 1] = -999;
        } else {
          alphaAttr[i] = 0;
        }
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.aColor.needsUpdate = true;
      geo.attributes.aAlpha.needsUpdate = true;
      geo.attributes.aSize.needsUpdate = true;
    }

    return { emit, update, object: points };
  }

  /* ===================== WORLD CREATURES CONTROLLER ===================== */
  function create(index, { scene, bounds, spawn, sampleHeight, isDry, findDryPoint, onInteract }) {
    const roster = BREEDS[index % BREEDS.length];
    const group = new T.Group();
    group.name = 'zodiac-3d-creatures';
    scene.add(group);

    const sparkles = createSparklePool(scene);
    const rand = seededRandom(index * 7919 + 137);
    const clampX = x => clamp(x, bounds.minX + 1.5, bounds.maxX - 1.5);
    const clampZ = z => clamp(z, bounds.minZ + 1.5, bounds.maxZ - 1.5);

    function randomDryWaypoint(nearX = 0, nearZ = 10, maxDist = 18) {
      for (let attempt = 0; attempt < 24; attempt++) {
        const tx = clampX(nearX + (Math.random() - 0.5) * maxDist * 2);
        const tz = clampZ(nearZ + (Math.random() - 0.5) * maxDist * 2);
        if (isDry(tx, tz)) return new T.Vector3(tx, sampleHeight(tx, tz), tz);
      }
      const p = findDryPoint(nearX, nearZ);
      return new T.Vector3(p.x, sampleHeight(p.x, p.z), p.z);
    }

    /* ----- 1. HERO CAT ----- */
    const catMesh = buildCat(roster.cat, index * 41 + 1);
    const catStart = findDryPoint(spawn[0] + 4.8, spawn[1] - 8.5);
    catMesh.root.position.set(catStart.x, sampleHeight(catStart.x, catStart.z), catStart.z);
    group.add(catMesh.root);

    const cat = {
      kind: 'cat', breed: roster.cat.breed, en: roster.cat.en, mesh: catMesh,
      pos: catMesh.root.position, yaw: PI, state: 'running',
      target: randomDryWaypoint(catStart.x, catStart.z, 12),
      timer: 0, stride: 0, hop: 0, hopVel: 0, modeTimer: 0, circleAngle: 0,
      lastVoice: -10, interactions: 0, distToPlayer: 10
    };

    /* ----- 2. HERO DOG ----- */
    const dogMesh = buildDog(roster.dog, index * 41 + 2);
    const dogStart = findDryPoint(spawn[0] - 5.2, spawn[1] - 9.5);
    dogMesh.root.position.set(dogStart.x, sampleHeight(dogStart.x, dogStart.z), dogStart.z);
    group.add(dogMesh.root);

    const dog = {
      kind: 'dog', breed: roster.dog.breed, en: roster.dog.en, mesh: dogMesh,
      pos: dogMesh.root.position, yaw: PI, state: 'running',
      target: randomDryWaypoint(dogStart.x, dogStart.z, 14),
      timer: 0, stride: 0, hop: 0, hopVel: 0, modeTimer: 0,
      lastVoice: -10, interactions: 0, distToPlayer: 10
    };

    /* ----- 3. TWO BIRDS (flying -> descend & land near player -> takeoff when player leaves) ----- */
    const birds = [0, 1].map(bi => {
      const birdMesh = buildBird(roster.bird);
      const orbitCx = spawn[0] + (bi === 0 ? -2.5 : 5.5);
      const orbitCz = spawn[1] - (bi === 0 ? 11.5 : 15.0);
      const orbitR = 7.5 + bi * 3.0;
      const baseAlt = 4.2 + bi * 1.4;
      const startAng = bi * PI + 0.6;
      const bx = clampX(orbitCx + Math.cos(startAng) * orbitR);
      const bz = clampZ(orbitCz + Math.sin(startAng) * orbitR);
      birdMesh.root.position.set(bx, sampleHeight(bx, bz) + baseAlt, bz);
      group.add(birdMesh.root);
      return {
        kind: 'bird', breed: roster.bird.breed, en: roster.bird.en, mesh: birdMesh,
        pos: birdMesh.root.position, yaw: 0, pitch: 0, roll: 0,
        state: 'flying', orbitCx, orbitCz, orbitR, baseAlt,
        angle: startAng, speed: 0.42 + bi * 0.08,
        landTarget: new T.Vector3(bx, sampleHeight(bx, bz), bz),
        wingPhase: bi * 2.1, hopPhase: 0, landedTime: 0,
        lastVoice: -10, interactions: 0, altitude: baseAlt, distToPlayer: 12
      };
    });

    /* ----- 4. THREE SKY-SWIMMING GOLDFISH ----- */
    const fishes = [0, 1, 2].map(fi => {
      const sizeScale = fi === 0 ? 1.25 : (fi === 1 ? 0.94 : 0.80);
      const fishMesh = buildGoldfish(roster.fish, index * 41 + 10 + fi, sizeScale);
      const cx = spawn[0] + (fi - 1) * 7.5;
      const cz = spawn[1] - 11.5 - fi * 3.5;
      const rx = 10.5 + fi * 3.2;
      const rz = 8.0 + fi * 2.4;
      const baseAlt = 5.4 + fi * 1.7;
      fishMesh.root.position.set(cx, sampleHeight(cx, cz) + baseAlt, cz);
      group.add(fishMesh.root);
      return {
        kind: 'fish', breed: roster.fish.breed, en: roster.fish.en, mesh: fishMesh,
        pos: fishMesh.root.position, yaw: 0, pitch: 0, roll: 0,
        state: 'swimming', cx, cz, rx, rz, baseAlt, altOffset: 0,
        phase: fi * 2.1 + rand() * PI, speed: 0.24 + fi * 0.055,
        twirl: 0, bubbleTimer: fi * 0.4, lastVoice: -10, interactions: 0,
        altitude: baseAlt, distToPlayer: 14
      };
    });

    const allCreatures = [cat, dog, ...birds, ...fishes];
    const tmpVec = new T.Vector3();

    function steerYaw(current, target, rate, dt) {
      let diff = ((target - current + PI * 3) % (PI * 2)) - PI;
      return current + diff * Math.min(1, dt * rate);
    }

    function updateCat(dt, time, playerPos, flashTarget, flashStr) {
      const dxP = playerPos.x - cat.pos.x, dzP = playerPos.z - cat.pos.z;
      const distP = Math.hypot(dxP, dzP);
      cat.distToPlayer = distP;
      const angleToPlayer = Math.atan2(dxP, dzP);

      // Check if flashlight beam is shining on the ground near the cat (playful light chase!)
      let lightNear = false;
      if (flashStr > 0.35 && flashTarget && distP < 15.0) {
        const dFlash = Math.hypot(flashTarget.x - cat.pos.x, flashTarget.z - cat.pos.z);
        if (dFlash < 5.2 && dFlash > 1.0 && isDry(flashTarget.x, flashTarget.z)) lightNear = true;
      }

      if (cat.state === 'running' || cat.state === 'chase_light') {
        if (distP < 7.0) {
          cat.state = 'approaching';
          cat.modeTimer = 0;
          if (time - cat.lastVoice > 5.0) {
            cat.lastVoice = time; cat.interactions++;
            onInteract?.({ kind: 'cat', sound: 'catMeow', text: `${cat.breed}竖起小尾巴向你跑来` });
            sparkles.emit(cat.pos.x, cat.pos.y + 0.65, cat.pos.z, '#ffe09e', 8, 0.4, 1.2, 1.0);
          }
        } else if (lightNear) {
          cat.state = 'chase_light';
          cat.target.set(clampX(flashTarget.x), sampleHeight(flashTarget.x, flashTarget.z), clampZ(flashTarget.z));
        } else {
          cat.state = 'running';
        }
      } else if (distP > 10.6) {
        cat.state = 'running';
        cat.target = randomDryWaypoint(playerPos.x, playerPos.z - 6, 15);
      }

      let moveSpeed = 0, sitPose = 0, pawWave = 0;

      if (cat.state === 'running' || cat.state === 'chase_light') {
        const dx = cat.target.x - cat.pos.x, dz = cat.target.z - cat.pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 1.1) {
          cat.timer += dt;
          if (cat.timer > (cat.state === 'chase_light' ? 0.5 : 1.1 + rand() * 1.4)) {
            cat.timer = 0;
            cat.target = randomDryWaypoint(cat.pos.x, cat.pos.z, 15);
          }
        } else {
          moveSpeed = cat.state === 'chase_light' ? 4.3 : 3.2;
          const desiredYaw = Math.atan2(dx, dz);
          cat.yaw = steerYaw(cat.yaw, desiredYaw, 6.5, dt);
          cat.pos.x = clampX(cat.pos.x + Math.sin(cat.yaw) * moveSpeed * dt);
          cat.pos.z = clampZ(cat.pos.z + Math.cos(cat.yaw) * moveSpeed * dt);
        }
      } else if (cat.state === 'approaching') {
        if (distP <= 2.45) {
          cat.state = 'interact_sit';
          cat.modeTimer = 0;
          cat.circleAngle = Math.atan2(cat.pos.z - playerPos.z, cat.pos.x - playerPos.x);
          sparkles.emit(cat.pos.x, cat.pos.y + 0.6, cat.pos.z, '#ffd6a5', 10, 0.5, 1.1, 1.1);
        } else {
          moveSpeed = 3.4;
          cat.yaw = steerYaw(cat.yaw, angleToPlayer, 8.0, dt);
          cat.pos.x = clampX(cat.pos.x + Math.sin(cat.yaw) * moveSpeed * dt);
          cat.pos.z = clampZ(cat.pos.z + Math.cos(cat.yaw) * moveSpeed * dt);
        }
      } else if (cat.state === 'interact_sit') {
        cat.modeTimer += dt;
        cat.yaw = steerYaw(cat.yaw, angleToPlayer, 7.0, dt);
        sitPose = 1;
        pawWave = Math.sin(time * 5.2) * 0.5 + 0.5;
        if (distP > 4.2) cat.state = 'approaching';
        else if (cat.modeTimer > 4.8) { cat.state = 'interact_circle'; cat.modeTimer = 0; }
      } else if (cat.state === 'interact_circle') {
        cat.modeTimer += dt;
        cat.circleAngle += dt * 1.15;
        const radius = 2.35;
        const tx = clampX(playerPos.x + Math.cos(cat.circleAngle) * radius);
        const tz = clampZ(playerPos.z + Math.sin(cat.circleAngle) * radius);
        const dx = tx - cat.pos.x, dz = tz - cat.pos.z;
        moveSpeed = 2.3;
        cat.yaw = steerYaw(cat.yaw, Math.atan2(dx, dz), 9.0, dt);
        cat.pos.x = clampX(cat.pos.x + dx * Math.min(1, dt * 3.5));
        cat.pos.z = clampZ(cat.pos.z + dz * Math.min(1, dt * 3.5));
        if (Math.random() < dt * 2.2) sparkles.emit(cat.pos.x, cat.pos.y + 0.55, cat.pos.z, '#ffe4b5', 1, 0.3, 0.9, 0.85);
        if (cat.modeTimer > 4.6) { cat.state = 'interact_sit'; cat.modeTimer = 0; }
      }

      // Vertical physics (hop + smooth terrain hugging)
      if (cat.hop > 0 || cat.hopVel > 0) {
        cat.hop += cat.hopVel * dt;
        cat.hopVel -= 14 * dt;
        if (cat.hop <= 0) { cat.hop = 0; cat.hopVel = 0; }
      }
      const groundY = sampleHeight(cat.pos.x, cat.pos.z);
      cat.pos.y = groundY + cat.hop;
      catMesh.root.rotation.y = cat.yaw;
      catMesh.shadow.position.y = 0.03 - cat.hop;

      // Procedural leg, torso, head & S-curve tail animation
      cat.stride += moveSpeed * dt * 3.4;
      const runAmp = clamp(moveSpeed / 3.5, 0, 1);
      catMesh.rig.position.y = damp(catMesh.rig.position.y, catMesh.baseRigY - sitPose * 0.06 + Math.abs(Math.sin(cat.stride)) * 0.045 * runAmp, 10, dt);
      catMesh.rig.rotation.x = damp(catMesh.rig.rotation.x, sitPose ? -0.44 : Math.sin(cat.stride) * 0.08 * runAmp, 9, dt);

      const [fl, fr, bl, br] = catMesh.legs;
      if (sitPose > 0.5) {
        fl.rotation.x = damp(fl.rotation.x, 0.35, 10, dt);
        fr.rotation.x = damp(fr.rotation.x, -1.15 - pawWave * 0.55, 12, dt);
        bl.rotation.x = damp(bl.rotation.x, -0.75, 10, dt);
        br.rotation.x = damp(br.rotation.x, -0.75, 10, dt);
      } else {
        fl.rotation.x = Math.sin(cat.stride) * 0.68 * runAmp;
        fr.rotation.x = Math.sin(cat.stride + 0.55) * 0.68 * runAmp;
        bl.rotation.x = Math.sin(cat.stride + PI) * 0.72 * runAmp;
        br.rotation.x = Math.sin(cat.stride + PI + 0.55) * 0.72 * runAmp;
      }

      // Head tilt & curious look
      catMesh.headGroup.rotation.z = damp(catMesh.headGroup.rotation.z, sitPose ? Math.sin(time * 2.1) * 0.22 : 0, 8, dt);
      catMesh.headGroup.rotation.x = damp(catMesh.headGroup.rotation.x, sitPose ? 0.30 : 0, 8, dt);

      // Happy ? tail when interacting, flowing S-curve when running
      const happyTail = cat.state !== 'running';
      catMesh.tailSegs[0].rotation.x = damp(catMesh.tailSegs[0].rotation.x, happyTail ? -0.15 : -0.72, 7, dt);
      catMesh.tailSegs[0].rotation.z = Math.sin(time * (happyTail ? 4.2 : 2.6)) * 0.24;
      catMesh.tailSegs[1].rotation.x = damp(catMesh.tailSegs[1].rotation.x, happyTail ? 0.18 : 0.25, 7, dt);
      catMesh.tailSegs[1].rotation.z = Math.sin(time * 3.8 - 0.8) * 0.20;
      catMesh.tailSegs[2].rotation.x = damp(catMesh.tailSegs[2].rotation.x, happyTail ? 0.55 : 0.15, 7, dt);
    }

    function updateDog(dt, time, playerPos) {
      const dxP = playerPos.x - dog.pos.x, dzP = playerPos.z - dog.pos.z;
      const distP = Math.hypot(dxP, dzP);
      dog.distToPlayer = distP;
      const angleToPlayer = Math.atan2(dxP, dzP);

      if (dog.state === 'running') {
        if (distP < 8.0) {
          dog.state = 'approaching';
          dog.modeTimer = 0;
          if (time - dog.lastVoice > 5.0) {
            dog.lastVoice = time; dog.interactions++;
            onInteract?.({ kind: 'dog', sound: 'dogBark', text: `${dog.breed}欢快地摇着尾巴奔向你` });
            sparkles.emit(dog.pos.x, dog.pos.y + 0.75, dog.pos.z, '#ffcf96', 10, 0.5, 1.3, 1.1);
          }
        }
      } else if (distP > 11.6) {
        dog.state = 'running';
        dog.target = randomDryWaypoint(playerPos.x - 4, playerPos.z - 8, 16);
      }

      let moveSpeed = 0, playBow = 0, sitPose = 0, wagSpeed = 5.5;

      if (dog.state === 'running') {
        const dx = dog.target.x - dog.pos.x, dz = dog.target.z - dog.pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 1.25) {
          dog.timer += dt;
          if (dog.timer > 0.9 + rand() * 1.2) {
            dog.timer = 0;
            dog.target = randomDryWaypoint(dog.pos.x, dog.pos.z, 17);
          }
        } else {
          moveSpeed = 3.9;
          dog.yaw = steerYaw(dog.yaw, Math.atan2(dx, dz), 6.0, dt);
          dog.pos.x = clampX(dog.pos.x + Math.sin(dog.yaw) * moveSpeed * dt);
          dog.pos.z = clampZ(dog.pos.z + Math.cos(dog.yaw) * moveSpeed * dt);
        }
      } else if (dog.state === 'approaching') {
        wagSpeed = 14;
        if (distP <= 2.85) {
          dog.state = 'interact_bow';
          dog.modeTimer = 0;
          dog.hopVel = 3.8;
          sparkles.emit(dog.pos.x, dog.pos.y + 0.8, dog.pos.z, '#ffe4a8', 12, 0.55, 1.3, 1.15);
        } else {
          moveSpeed = 4.5;
          dog.yaw = steerYaw(dog.yaw, angleToPlayer, 8.0, dt);
          dog.pos.x = clampX(dog.pos.x + Math.sin(dog.yaw) * moveSpeed * dt);
          dog.pos.z = clampZ(dog.pos.z + Math.cos(dog.yaw) * moveSpeed * dt);
        }
      } else if (dog.state === 'interact_bow') {
        dog.modeTimer += dt;
        dog.yaw = steerYaw(dog.yaw, angleToPlayer, 8.0, dt);
        playBow = 1; wagSpeed = 16;
        if (Math.random() < dt * 2.5) sparkles.emit(dog.pos.x, dog.pos.y + 0.7, dog.pos.z, '#ffd596', 1, 0.4, 1.0, 0.9);
        if (distP > 4.6) dog.state = 'approaching';
        else if (dog.modeTimer > 3.6) { dog.state = 'interact_sit'; dog.modeTimer = 0; }
      } else if (dog.state === 'interact_sit') {
        dog.modeTimer += dt;
        dog.yaw = steerYaw(dog.yaw, angleToPlayer, 7.0, dt);
        sitPose = 1; wagSpeed = 11;
        if (distP > 4.4) dog.state = 'approaching';
        else if (dog.modeTimer > 4.2) { dog.state = 'interact_bow'; dog.modeTimer = 0; dog.hopVel = 3.4; }
      }

      if (dog.hop > 0 || dog.hopVel > 0) {
        dog.hop += dog.hopVel * dt;
        dog.hopVel -= 15 * dt;
        if (dog.hop <= 0) { dog.hop = 0; dog.hopVel = 0; }
      }
      dog.pos.y = sampleHeight(dog.pos.x, dog.pos.z) + dog.hop;
      dogMesh.root.rotation.y = dog.yaw;
      dogMesh.shadow.position.y = 0.03 - dog.hop;

      dog.stride += moveSpeed * dt * 3.1;
      const runAmp = clamp(moveSpeed / 4.2, 0, 1);
      const targetPitch = playBow ? 0.34 : (sitPose ? -0.36 : Math.sin(dog.stride) * 0.08 * runAmp);
      const targetRigY = dogMesh.baseRigY - (playBow ? 0.08 : sitPose ? 0.06 : 0) + Math.abs(Math.sin(dog.stride)) * 0.055 * runAmp;
      dogMesh.rig.rotation.x = damp(dogMesh.rig.rotation.x, targetPitch, 9, dt);
      dogMesh.rig.position.y = damp(dogMesh.rig.position.y, targetRigY, 10, dt);

      const [fl, fr, bl, br] = dogMesh.legs;
      if (playBow) {
        fl.rotation.x = damp(fl.rotation.x, -0.82, 10, dt);
        fr.rotation.x = damp(fr.rotation.x, -0.82, 10, dt);
        bl.rotation.x = damp(bl.rotation.x, 0.18, 10, dt);
        br.rotation.x = damp(br.rotation.x, 0.18, 10, dt);
      } else if (sitPose) {
        fl.rotation.x = damp(fl.rotation.x, 0.25, 10, dt);
        fr.rotation.x = damp(fr.rotation.x, 0.25, 10, dt);
        bl.rotation.x = damp(bl.rotation.x, -0.78, 10, dt);
        br.rotation.x = damp(br.rotation.x, -0.78, 10, dt);
      } else {
        fl.rotation.x = Math.sin(dog.stride) * 0.72 * runAmp;
        fr.rotation.x = Math.sin(dog.stride + 0.45) * 0.72 * runAmp;
        bl.rotation.x = Math.sin(dog.stride + PI) * 0.74 * runAmp;
        br.rotation.x = Math.sin(dog.stride + PI + 0.45) * 0.74 * runAmp;
      }

      // Head look up at player, panting pink tongue, bouncing floppy ears & fast-wagging tail!
      const excited = dog.state !== 'running';
      dogMesh.headGroup.rotation.x = damp(dogMesh.headGroup.rotation.x, playBow ? -0.52 : (sitPose ? -0.18 : 0), 9, dt);
      dogMesh.headGroup.rotation.z = damp(dogMesh.headGroup.rotation.z, excited ? Math.sin(time * 2.5) * 0.14 : 0, 8, dt);
      dogMesh.tongue.scale.y = excited ? 0.95 + Math.sin(time * 13) * 0.22 : 0.45;
      dogMesh.tailGroup.rotation.z = Math.sin(time * wagSpeed) * (excited ? 0.62 : 0.28);
      for (const ear of dogMesh.ears) {
        ear.rotation.x = Math.sin(dog.stride * 1.2) * 0.16 * runAmp + (excited ? -0.10 : 0);
      }
    }

    function updateBirds(dt, time, playerPos, playerForward) {
      for (let bi = 0; bi < birds.length; bi++) {
        const b = birds[bi], bm = b.mesh;
        const distXZ = Math.hypot(playerPos.x - b.pos.x, playerPos.z - b.pos.z);
        const distToOrbit = Math.hypot(playerPos.x - b.orbitCx, playerPos.z - b.orbitCz);
        b.distToPlayer = distXZ;

        if (b.state === 'flying') {
          b.angle += b.speed * dt;
          const tx = clampX(b.orbitCx + Math.cos(b.angle) * b.orbitR);
          const tz = clampZ(b.orbitCz + Math.sin(b.angle * 0.85) * b.orbitR * 0.82);
          const groundY = sampleHeight(tx, tz);
          const ty = groundY + b.baseAlt + Math.sin(time * 1.15 + bi * 2.0) * 1.05;

          const dx = tx - b.pos.x, dy = ty - b.pos.y, dz = tz - b.pos.z;
          b.pos.x += dx * Math.min(1, dt * 2.6);
          b.pos.y += dy * Math.min(1, dt * 2.2);
          b.pos.z += dz * Math.min(1, dt * 2.6);
          b.yaw = steerYaw(b.yaw, Math.atan2(dx, dz), 6.0, dt);
          b.pitch = damp(b.pitch, clamp(-dy * 0.35, -0.38, 0.38), 6, dt);
          b.roll = damp(b.roll, -0.26 * Math.sign(b.speed), 5, dt);

          // Flap wings with occasional glides
          b.wingPhase += dt * 11.5;
          const glide = Math.sin(time * 0.7 + bi * 2.4) > 0.65 ? 0.18 : 1.0;
          const flap = Math.sin(b.wingPhase) * 0.82 * glide;
          bm.leftWing.rotation.set(0, 0, flap);
          bm.rightWing.rotation.set(0, 0, -flap);
          bm.legsGroup.visible = false;

          // Trigger graceful descent & landing when player approaches!
          if (distXZ < 13.0 || distToOrbit < 11.0) {
            const sideAngle = (bi === 0 ? -0.45 : 0.45);
            const fwdYaw = Math.atan2(playerForward.x, playerForward.z) + sideAngle;
            const landDist = 3.4 + bi * 1.3;
            let lx = clampX(playerPos.x + Math.sin(fwdYaw) * landDist);
            let lz = clampZ(playerPos.z + Math.cos(fwdYaw) * landDist);
            if (!isDry(lx, lz)) {
              const dry = findDryPoint(lx, lz);
              lx = dry.x; lz = dry.z;
            }
            b.landTarget.set(lx, sampleHeight(lx, lz), lz);
            b.state = 'descending';
            if (time - b.lastVoice > 4.5) {
              b.lastVoice = time; b.interactions++;
              onInteract?.({ kind: 'bird', sound: 'birdChirp', text: `${b.breed}收起双翼，轻巧地落在你身旁的地上` });
            }
          }
        } else if (b.state === 'descending') {
          const dx = b.landTarget.x - b.pos.x, dy = b.landTarget.y - b.pos.y, dz = b.landTarget.z - b.pos.z;
          const dist = Math.hypot(dx, dy, dz);
          const step = Math.min(dist, 4.4 * dt);
          if (dist > 0.08) {
            b.pos.x += (dx / dist) * step;
            b.pos.y += (dy / dist) * step;
            b.pos.z += (dz / dist) * step;
            b.yaw = steerYaw(b.yaw, Math.atan2(dx, dz), 7.5, dt);
          }
          b.pitch = damp(b.pitch, 0.24, 6, dt);
          b.roll = damp(b.roll, 0, 7, dt);
          b.wingPhase += dt * 15.5; // Rapid braking wingbeats!
          const flap = Math.sin(b.wingPhase) * 0.72;
          bm.leftWing.rotation.set(0, 0, flap);
          bm.rightWing.rotation.set(0, 0, -flap);
          bm.legsGroup.visible = dist < 1.8;

          if (dist < 0.16) {
            b.pos.copy(b.landTarget);
            b.state = 'landed';
            b.landedTime = 0;
            sparkles.emit(b.pos.x, b.pos.y + 0.25, b.pos.z, '#e8f5ff', 8, 0.4, 0.9, 0.9);
          }
        } else if (b.state === 'landed') {
          b.landedTime += dt;
          const angleToPlayer = Math.atan2(playerPos.x - b.pos.x, playerPos.z - b.pos.z);
          b.yaw = steerYaw(b.yaw, angleToPlayer, 5.5, dt);
          b.pitch = damp(b.pitch, 0, 8, dt);
          b.roll = damp(b.roll, 0, 8, dt);

          // Fold wings neatly against flanks & extend legs onto ground
          bm.leftWing.rotation.x = damp(bm.leftWing.rotation.x, 0.18, 10, dt);
          bm.leftWing.rotation.y = damp(bm.leftWing.rotation.y, -1.25, 10, dt);
          bm.leftWing.rotation.z = damp(bm.leftWing.rotation.z, -0.35, 10, dt);
          bm.rightWing.rotation.x = damp(bm.rightWing.rotation.x, 0.18, 10, dt);
          bm.rightWing.rotation.y = damp(bm.rightWing.rotation.y, 1.25, 10, dt);
          bm.rightWing.rotation.z = damp(bm.rightWing.rotation.z, 0.35, 10, dt);
          bm.legsGroup.visible = true;

          // Adorable periodic two-footed hops + curious head-cocking!
          b.hopPhase += dt * 3.4;
          const hopWave = Math.max(0, Math.sin(b.hopPhase) - 0.62) / 0.38;
          const hopY = Math.sin(hopWave * PI) * 0.14;
          b.pos.y = sampleHeight(b.pos.x, b.pos.z) + hopY;
          bm.headGroup.rotation.z = Math.sin(time * 2.3 + bi) * 0.26;
          bm.headGroup.rotation.x = Math.sin(time * 1.7 + bi * 1.4) > 0.72 ? 0.35 : -0.06;

          // Take off gracefully when player walks far away
          if (distXZ > 17.5 && b.landedTime > 4.5) {
            b.state = 'takeoff';
          }
        } else if (b.state === 'takeoff') {
          b.pos.y += 3.6 * dt;
          b.pos.x += Math.sin(b.yaw) * 2.8 * dt;
          b.pos.z += Math.cos(b.yaw) * 2.8 * dt;
          b.pitch = damp(b.pitch, -0.32, 6, dt);
          b.wingPhase += dt * 16.5;
          const flap = Math.sin(b.wingPhase) * 0.9;
          bm.leftWing.rotation.set(0, 0, flap);
          bm.rightWing.rotation.set(0, 0, -flap);
          bm.legsGroup.visible = false;
          const altNow = b.pos.y - sampleHeight(b.pos.x, b.pos.z);
          if (altNow >= b.baseAlt - 0.4) b.state = 'flying';
        }

        const groundHere = sampleHeight(b.pos.x, b.pos.z);
        b.altitude = Math.max(0, b.pos.y - groundHere);
        bm.root.rotation.order = 'YXZ';
        bm.root.rotation.set(b.pitch, b.yaw, b.roll);
        bm.shadow.position.y = 0.03 - b.altitude;
        bm.shadow.material.opacity = clamp(0.85 * (1 - b.altitude / 7.5), 0.06, 0.85);
      }
    }

    function updateFishes(dt, time, playerPos, flashTarget, flashStr) {
      for (let fi = 0; fi < fishes.length; fi++) {
        const f = fishes[fi], fm = f.mesh;
        f.phase += f.speed * dt;
        // Dreamy 3D figure-8 / lemniscate sky trajectory
        const t = f.phase;
        const tx = f.cx + Math.sin(t) * f.rx;
        const tz = f.cz + Math.sin(t * 2) * f.rz * 0.52;
        const groundY = sampleHeight(tx, tz);

        const distXZ = Math.hypot(playerPos.x - f.pos.x, playerPos.z - f.pos.z);
        f.distToPlayer = distXZ;
        const flashLit = flashStr > 0.35 && flashTarget && f.pos.distanceTo(flashTarget) < 8.5;
        f.lit = Boolean(flashLit);
        const dipTarget = (flashLit || distXZ < 8.5) ? -1.85 : 0;
        f.altOffset = damp(f.altOffset, dipTarget, 1.8, dt);

        const ty = groundY + Math.max(3.2, f.baseAlt + f.altOffset) + Math.sin(t * 1.7 + fi) * 1.1;
        const dx = tx - f.pos.x, dy = ty - f.pos.y, dz = tz - f.pos.z;
        f.pos.x += dx * Math.min(1, dt * 1.8);
        f.pos.y += dy * Math.min(1, dt * 1.8);
        f.pos.z += dz * Math.min(1, dt * 1.8);

        if (Math.hypot(dx, dz) > 0.02) {
          f.yaw = steerYaw(f.yaw, Math.atan2(dx, dz), 4.0, dt);
          f.pitch = damp(f.pitch, clamp(-dy * 0.25, -0.35, 0.35), 4.0, dt);
        }
        if (f.twirl > 0) {
          f.twirl = Math.max(0, f.twirl - dt * 1.4);
          f.roll = Math.sin(f.twirl * PI) * PI * 2;
        } else {
          f.roll = Math.sin(time * 1.4 + fi * 1.8) * 0.14;
        }

        f.altitude = Math.max(0, f.pos.y - sampleHeight(f.pos.x, f.pos.z));
        fm.root.rotation.order = 'YXZ';
        fm.root.rotation.set(f.pitch, f.yaw, f.roll);
        // Sinuous body swim wave & fluttering pectoral fins
        fm.bodyGroup.rotation.y = Math.sin(time * 3.8 + fi * 2.1) * 0.12;
        fm.leftPec.rotation.z = -0.3 + Math.sin(time * 5.2 + fi) * 0.26;
        fm.rightPec.rotation.z = PI + 0.3 - Math.sin(time * 5.2 + fi) * 0.26;
        fm.finUniforms.uTime.value = time;

        // Occasional luminous sky-bubbles trailing behind each goldfish
        f.bubbleTimer += dt * (flashLit ? 2.4 : 1.0);
        if (f.bubbleTimer > 0.65) {
          f.bubbleTimer = 0;
          sparkles.emit(f.pos.x - Math.sin(f.yaw) * 0.6, f.pos.y, f.pos.z - Math.cos(f.yaw) * 0.6, roster.fish.fin, 1, 0.35, 0.6, 0.95);
        }
      }
    }

    function update(dt, time, playerPos, playerForward, flashTarget, flashStr) {
      updateCat(dt, time, playerPos, flashTarget, flashStr);
      updateDog(dt, time, playerPos);
      updateBirds(dt, time, playerPos, playerForward);
      updateFishes(dt, time, playerPos, flashTarget, flashStr);
      sparkles.update(dt);
    }

    const projVec = new T.Vector3();

    function promptCopy(c) {
      if (c.kind === 'cat') {
        if (c.state === 'chase_light') return '追逐手电筒光斑中 · 点击/空格轻抚';
        if (c.state !== 'running') return '正在向你撒娇招手 · 点击/空格轻抚';
        return '走近招手 · 用光圈逗它 · 点击轻抚';
      }
      if (c.kind === 'dog') {
        if (c.state !== 'running') return '摇尾撒欢中 · 点击/空格陪它玩';
        return '走近摇尾互动 · 点击陪它蹦跳';
      }
      if (c.kind === 'bird') {
        if (c.state === 'landed') return '已落在你身旁 · 点击/空格听它鸣唱';
        if (c.state === 'descending') return '正收翼轻巧落到你身旁的地上…';
        return '走近或点击，它会落在你身旁的地上';
      }
      if (c.lit || c.twirl > 0) return '游进手电筒日光中 · 点击/空格摆尾洒泡';
      return '在空中漂游 · 照光或点击看它摆尾';
    }

    function interactByIndex(idx, time) {
      const best = allCreatures[idx];
      if (!best) return null;
      best.interactions++;
      if (best.kind === 'cat') {
        best.hopVel = 4.2;
        best.state = 'interact_sit'; best.modeTimer = 0;
        sparkles.emit(best.pos.x, best.pos.y + 0.65, best.pos.z, '#ffe09e', 14, 0.55, 1.4, 1.15);
        onInteract?.({ kind: 'cat', sound: 'catMeow', text: `${best.breed}开心地眯起眼睛向你招手` });
      } else if (best.kind === 'dog') {
        best.hopVel = 4.8;
        best.state = 'interact_bow'; best.modeTimer = 0;
        sparkles.emit(best.pos.x, best.pos.y + 0.80, best.pos.z, '#ffcf96', 16, 0.60, 1.5, 1.2);
        onInteract?.({ kind: 'dog', sound: 'dogBark', text: `${best.breed}兴奋地原地蹦跳撒欢` });
      } else if (best.kind === 'bird') {
        if (best.state === 'flying') {
          best.state = 'descending';
          const dry = findDryPoint(best.pos.x, best.pos.z);
          best.landTarget.set(dry.x, sampleHeight(dry.x, dry.z), dry.z);
        }
        sparkles.emit(best.pos.x, best.pos.y + 0.35, best.pos.z, '#e8f7ff', 12, 0.45, 1.2, 1.0);
        onInteract?.({ kind: 'bird', sound: 'birdChirp', text: `${best.breed}轻盈地扑扇翅膀唱起短歌` });
      } else if (best.kind === 'fish') {
        best.twirl = 1.0;
        sparkles.emit(best.pos.x, best.pos.y, best.pos.z, roster.fish.fin, 16, 0.75, 0.9, 1.25);
        onInteract?.({ kind: 'fish', sound: 'fishChime', text: `${best.breed}在半空中优雅地摆尾回旋` });
      }
      return { kind: best.kind, breed: best.breed, depth: best.distToPlayer };
    }

    function click(raycaster, time) {
      let bestIdx = -1, bestDist = Infinity;
      for (let i = 0; i < allCreatures.length; i++) {
        const c = allCreatures[i];
        const d = raycaster.ray.distanceToPoint(c.pos);
        const camDist = raycaster.ray.origin.distanceTo(c.pos);
        if (d < c.mesh.hitRadius * 1.55 && camDist < bestDist && camDist < 36) {
          bestIdx = i; bestDist = camDist;
        }
      }
      if (bestIdx < 0) return null;
      const res = interactByIndex(bestIdx, time);
      if (res) res.depth = bestDist;
      return res;
    }

    function getPromptTarget(raycaster, camera, playerPos) {
      let bestIdx = -1, bestDist = Infinity, hovered = false;
      for (let i = 0; i < allCreatures.length; i++) {
        const c = allCreatures[i];
        const d = raycaster.ray.distanceToPoint(c.pos);
        const camDist = raycaster.ray.origin.distanceTo(c.pos);
        if (d < c.mesh.hitRadius * 1.70 && camDist < bestDist && camDist < 36) {
          bestIdx = i; bestDist = camDist; hovered = true;
        }
      }
      if (bestIdx < 0) {
        for (let i = 0; i < allCreatures.length; i++) {
          const c = allCreatures[i];
          const maxD = c.kind === 'cat' ? 7.8 : c.kind === 'dog' ? 9.0 : c.kind === 'bird' ? (c.state === 'landed' || c.state === 'descending' ? 10.0 : 0) : (c.lit ? 16.0 : 0);
          if (!maxD || c.distToPlayer > maxD) continue;
          projVec.copy(c.pos).project(camera);
          if (projVec.z <= -1 || projVec.z >= 1 || Math.abs(projVec.x) > 0.84 || Math.abs(projVec.y) > 0.80) continue;
          if (c.distToPlayer < bestDist) { bestDist = c.distToPlayer; bestIdx = i; }
        }
      }
      if (bestIdx < 0) return null;
      const c = allCreatures[bestIdx];
      const lift = c.kind === 'cat' ? 0.85 : c.kind === 'dog' ? 1.05 : c.kind === 'bird' ? 0.55 : 0.78;
      return {
        id: bestIdx,
        kind: c.kind,
        breed: c.breed,
        state: c.state,
        hovered,
        actionText: promptCopy(c),
        worldPos: [c.pos.x, c.pos.y + lift, c.pos.z]
      };
    }

    function getSpeciesSummary() {
      const birdLanded = birds.some(b => b.state === 'landed');
      const birdDesc = birds.some(b => b.state === 'descending');
      const fishActive = fishes.some(f => f.lit || f.twirl > 0);
      return [
        {
          kind: 'cat', breed: cat.breed, hint: '走近撒娇 · 追光 · 点击轻抚',
          active: cat.state !== 'running',
          statusLabel: cat.state === 'chase_light' ? '追光中' : (cat.state !== 'running' ? '互动中' : '奔跑中')
        },
        {
          kind: 'dog', breed: dog.breed, hint: '走近摇尾 · 点击陪它蹦跳',
          active: dog.state !== 'running',
          statusLabel: dog.state !== 'running' ? '撒欢中' : '奔跑中'
        },
        {
          kind: 'bird', breed: roster.bird.breed, hint: '走近自动降落到地上',
          active: birdLanded || birdDesc,
          statusLabel: birdLanded ? '已落地上' : (birdDesc ? '降落中' : '盘旋中')
        },
        {
          kind: 'fish', breed: roster.fish.breed, hint: '空中漂游 · 照光/点击回旋',
          active: fishActive,
          statusLabel: fishActive ? '日光游近' : '空中漂游'
        }
      ];
    }

    function getRadarEntries() {
      return allCreatures.map(c => ({ kind: c.kind, x: c.pos.x, z: c.pos.z, state: c.state }));
    }

    function stats() {
      return allCreatures.map(c => ({
        kind: c.kind,
        breed: c.breed,
        en: c.en,
        state: c.state,
        position: [Number(c.pos.x.toFixed(2)), Number(c.pos.y.toFixed(2)), Number(c.pos.z.toFixed(2))],
        altitude: c.altitude !== undefined ? Number(c.altitude.toFixed(2)) : 0,
        distanceToPlayer: Number(c.distToPlayer.toFixed(2)),
        interactions: c.interactions
      }));
    }

    function dispose() {
      group.traverse(o => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          const list = Array.isArray(o.material) ? o.material : [o.material];
          list.forEach(m => { if (m.map) m.map.dispose(); m.dispose(); });
        }
      });
      if (sparkles.object.geometry) sparkles.object.geometry.dispose();
      if (sparkles.object.material) sparkles.object.material.dispose();
    }

    return { group, roster, update, click, interactByIndex, getPromptTarget, getSpeciesSummary, getRadarEntries, stats, dispose };
  }

  return { BREEDS, create };
})();
