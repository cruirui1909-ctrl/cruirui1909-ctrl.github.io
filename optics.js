/* Hall HDR glow and a first-person flashlight daylight lens for the twelve 3D zodiac worlds. */
window.CloudOptics = (() => {
  'use strict';
  const T = THREE;
  const vertex = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const daylightGLSL = `uniform vec2 uDayCenter,uDayViewport;uniform float uDayRadius,uDayStrength;
    float cloudDayAmount(vec2 uv){vec2 p=(uv-uDayCenter)*uDayViewport/min(uDayViewport.x,uDayViewport.y);return (1.-smoothstep(uDayRadius*.58,uDayRadius*1.38,length(p)))*uDayStrength;}`;

  function create() {
    const full = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, depthBuffer: true });
    const smallA = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, depthBuffer: false }), smallB = smallA.clone();
    const scene = new T.Scene(), camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), plane = new T.Mesh(new T.PlaneGeometry(2, 2));
    scene.add(plane);
    const bright = new T.ShaderMaterial({
      toneMapped: false, depthTest: false, depthWrite: false,
      uniforms: { uImage: { value: full.texture } },
      vertexShader: vertex,
      fragmentShader: 'varying vec2 vUv;uniform sampler2D uImage;void main(){vec3 c=texture2D(uImage,vUv).rgb;float l=max(max(c.r,c.g),c.b);gl_FragColor=vec4(c*smoothstep(.8,2.1,l),1.);}'
    });
    const blur = new T.ShaderMaterial({
      toneMapped: false, depthTest: false, depthWrite: false,
      uniforms: { uImage: { value: null }, uStep: { value: new T.Vector2() } },
      vertexShader: vertex,
      fragmentShader: `varying vec2 vUv;uniform sampler2D uImage;uniform vec2 uStep;void main(){vec3 c=texture2D(uImage,vUv).rgb*.227027;c+=(texture2D(uImage,vUv+uStep*1.384615).rgb+texture2D(uImage,vUv-uStep*1.384615).rgb)*.316216;c+=(texture2D(uImage,vUv+uStep*3.230769).rgb+texture2D(uImage,vUv-uStep*3.230769).rgb)*.070270;gl_FragColor=vec4(c,1.);}`
    });
    const composite = new T.ShaderMaterial({
      depthTest: false, depthWrite: false,
      uniforms: { uImage: { value: full.texture }, uBloom: { value: smallA.texture }, uTime: { value: 0 } },
      vertexShader: vertex,
      fragmentShader: `varying vec2 vUv;uniform sampler2D uImage,uBloom;uniform float uTime;
      void main(){vec3 c=texture2D(uImage,vUv).rgb+texture2D(uBloom,vUv).rgb*.14;c*=vec3(1.035,1.,1.015);float v=1.-smoothstep(.34,.92,length((vUv-.5)*vec2(.85,1.)));c*=.94+.06*v;gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`
    });
    let w = 1, h = 1;
    function pass(renderer, material, target) { plane.material = material; renderer.setRenderTarget(target); renderer.render(scene, camera); }
    return {
      resize(width, height) {
        w = Math.max(1, Math.round(width / 4));
        h = Math.max(1, Math.round(height / 4));
        full.setSize(width, height);
        smallA.setSize(w, h);
        smallB.setSize(w, h);
      },
      render(renderer, source, view) {
        const previous = renderer.getRenderTarget();
        renderer.setRenderTarget(full);
        renderer.render(source, view);
        pass(renderer, bright, smallA);
        blur.uniforms.uImage.value = smallA.texture; blur.uniforms.uStep.value.set(1.9 / w, 0); pass(renderer, blur, smallB);
        blur.uniforms.uImage.value = smallB.texture; blur.uniforms.uStep.value.set(0, 1.9 / h); pass(renderer, blur, smallA);
        pass(renderer, composite, previous);
      }
    };
  }

  function createDaylight({ reducedMotion = false } = {}) {
    const full = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, depthBuffer: true });
    const mask = {
      uDayCenter: { value: new T.Vector2(.5, .52) },
      uDayViewport: { value: new T.Vector2(1, 1) },
      uDayRadius: { value: .30 },
      uDayStrength: { value: 0 }
    };
    const uniforms = {
      ...mask,
      uImage: { value: full.texture },
      uTime: { value: 0 },
      uNightTint: { value: new T.Color() },
      uDayLift: { value: 0 },
      uInteriorWarmth: { value: 0 },
      uLensUv: { value: new T.Vector2(.84, .14) }
    };
    const scene = new T.Scene(), camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const material = new T.ShaderMaterial({
      toneMapped: false, depthTest: false, depthWrite: false,
      uniforms,
      vertexShader: vertex,
      fragmentShader: `
      varying vec2 vUv;
      uniform sampler2D uImage;
      uniform vec3 uNightTint;
      uniform float uTime, uDayLift, uInteriorWarmth;
      uniform vec2 uLensUv;
      ${daylightGLSL}
      void main(){
        vec3 source = max(texture2D(uImage, vUv).rgb, vec3(0.));
        float luminance = dot(source, vec3(.2126, .7152, .0722));
        vec3 day = pow(source, vec3(.90)) * vec3(1.055, 1.018, .97) + vec3(.020, .017, .012) * uDayLift;
        vec3 night = mix(source * vec3(.17, .24, .42), vec3(luminance) * uNightTint, .28) + vec3(.0024, .0042, .010);
        night += max(source - vec3(.62), vec3(0.)) * vec3(.22, .17, .12);
        // Warm emissive pass-through so cottage windows, lanterns & fairy lights glow warmly across the night meadow
        night += max(source - vec3(.78), vec3(0.)) * vec3(.42, .30, .18);

        float aspect = uDayViewport.x / max(1., uDayViewport.y);
        vec2 aspectScale = uDayViewport / max(1., min(uDayViewport.x, uDayViewport.y));
        float distanceToLight = length((vUv - uDayCenter) * aspectScale);
        float daylight = cloudDayAmount(vUv);

        // Subtle atmospheric beam corridor bridging the bottom-right flashlight lens and the daylight aperture.
        vec2 lensPos = uLensUv * aspectScale;
        vec2 targetPos = uDayCenter * aspectScale;
        vec2 fragPos = vUv * aspectScale;
        vec2 beamVec = targetPos - lensPos;
        float beamLen = max(.08, length(beamVec));
        vec2 beamDir = beamVec / beamLen;
        float proj = dot(fragPos - lensPos, beamDir);
        float tBeam = clamp(proj / beamLen, 0., 1.);
        float perp = length((fragPos - lensPos) - beamDir * clamp(proj, 0., beamLen));
        float coneWidth = mix(.028, uDayRadius * .76, tBeam);
        float corridor = exp(-pow(perp / max(.018, coneWidth), 2.)) * smoothstep(0., .16, tBeam) * (1. - smoothstep(.78, 1.05, tBeam)) * uDayStrength;

        float indoor = clamp(uInteriorWarmth, 0., 1.);
        vec3 c = mix(night, day, clamp(max(daylight, indoor * .86) + corridor * .16, 0., 1.));
        c += vec3(.034, .022, .009) * indoor;
        float hotspot = exp(-pow(distanceToLight / max(.04, uDayRadius * .55), 2.)) * uDayStrength;
        float penumbra = exp(-pow((distanceToLight - uDayRadius * .98) / max(.03, uDayRadius * .24), 2.)) * uDayStrength;
        c += vec3(.032, .025, .014) * hotspot;
        c += vec3(.014, .010, .005) * penumbra;
        c += vec3(.024, .020, .012) * corridor;

        // Gentle cinematic edge vignette so the flashlight pool feels tactile.
        float vig = 1. - smoothstep(.52, 1.18, length((vUv - .5) * vec2(aspect * .56, 1.)));
        c *= .92 + .08 * vig;

        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`
    });
    const plane = new T.Mesh(new T.PlaneGeometry(2, 2), material);
    scene.add(plane);

    let index = -1, enabled = true;
    const lastTarget = new T.Vector2(.5, .52);

    return {
      mask,
      resize(width, height) {
        full.setSize(width, height);
        mask.uDayViewport.value.set(width, height);
      },
      reset(sceneIndex, ndc) {
        index = sceneIndex;
        enabled = true;
        const hasValidNdc = ndc && Number.isFinite(ndc.x) && Number.isFinite(ndc.y) && (Math.abs(ndc.x) > 0.001 || Math.abs(ndc.y) > 0.001);
        if (hasValidNdc) lastTarget.set(T.MathUtils.clamp(ndc.x * .5 + .5, .06, .94), T.MathUtils.clamp(ndc.y * .5 + .5, .08, .94));
        else lastTarget.set(.5, .52);
        mask.uDayCenter.value.copy(lastTarget);
        mask.uDayStrength.value = 0;
        const tints = ['#677dba', '#677ca0', '#647faa', '#7083bb', '#8776a2', '#707fa4', '#7b72a4', '#66669c', '#6b7eaf', '#6e84ad', '#5e8aa6', '#7a70b0'];
        const tint = new T.Color(tints[index]);
        uniforms.uNightTint.value.setRGB(.10 + tint.r * .20, .14 + tint.g * .20, .29 + tint.b * .20);
        uniforms.uDayLift.value = [1, 3, 11].includes(index) ? 1 : 0;
        uniforms.uInteriorWarmth.value = 0;
      },
      setEnabled(flag) { enabled = Boolean(flag); },
      isEnabled() { return enabled; },
      toggle() { enabled = !enabled; return enabled; },
      setInteriorWarmth(val) { uniforms.uInteriorWarmth.value = T.MathUtils.clamp(val || 0, 0, 1); },
      setLensUV(uv) { if (uv) uniforms.uLensUv.value.copy(uv); },
      getCenterUV() { return mask.uDayCenter.value; },
      getStrength() { return mask.uDayStrength.value; },
      render(renderer, source, view, ndc, active, time, dt) {
        if (active && ndc) {
          lastTarget.set(T.MathUtils.clamp(ndc.x * .5 + .5, .04, .96), T.MathUtils.clamp(ndc.y * .5 + .5, .06, .96));
        }
        const follow = reducedMotion ? 1 : 1 - Math.exp(-dt * 14);
        mask.uDayCenter.value.lerp(lastTarget, follow);
        const desiredStrength = enabled ? (active ? 1.0 : .90) : 0.0;
        mask.uDayStrength.value = T.MathUtils.damp(mask.uDayStrength.value, desiredStrength, enabled ? 6.5 : 5.5, dt);
        mask.uDayRadius.value = .30 * (reducedMotion ? 1 : 1 + .012 * Math.sin(time * .46));
        uniforms.uTime.value = time;
        const previous = renderer.getRenderTarget();
        renderer.setRenderTarget(full);
        renderer.render(source, view);
        renderer.setRenderTarget(previous);
        renderer.render(scene, camera);
      },
      stats() {
        return {
          index,
          enabled,
          center: mask.uDayCenter.value.toArray(),
          radius: mask.uDayRadius.value,
          strength: mask.uDayStrength.value,
          viewport: mask.uDayViewport.value.toArray(),
          innerRadius: mask.uDayRadius.value * .58,
          outerRadius: mask.uDayRadius.value * 1.38
        };
      }
    };
  }

  return { create, createDaylight, daylightGLSL };
})();
