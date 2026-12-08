/* First-person vintage teal-and-brass handheld flashlight synchronized with the daylight aperture. */
window.CloudFlashlight = (() => {
  'use strict';
  const T = THREE, PI = Math.PI;

  function create({ reducedMotion = false } = {}) {
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(46, innerWidth / Math.max(1, innerHeight), 0.04, 30);

    // Subtle twilight ambient fill + warm lens bounce so the brass bezel reads richly in the foreground.
    const hemi = new T.HemisphereLight('#7e9cc8', '#152734', 1.35);
    const rim = new T.DirectionalLight('#ffdfa6', 0.95);
    rim.position.set(-2.2, 2.6, 1.8);
    const bounce = new T.PointLight('#ffdf9e', 1.6, 3.2, 1.5);
    bounce.position.set(0.32, -0.22, -1.05);
    scene.add(hemi, rim, bounce);

    // Materials echoing the Hall of Possibilities: deep sea-teal satin enamel + warm brushed brass.
    const enamelMat = new T.MeshPhysicalMaterial({
      color: '#174857', roughness: 0.28, metalness: 0.36, clearcoat: 0.72, clearcoatRoughness: 0.16
    });
    const brassMat = new T.MeshStandardMaterial({
      color: '#dfb774', roughness: 0.26, metalness: 0.80
    });
    const darkBrassMat = new T.MeshStandardMaterial({
      color: '#9c7844', roughness: 0.38, metalness: 0.72
    });
    const reflectorMat = new T.MeshStandardMaterial({
      color: '#fff3d6', roughness: 0.16, metalness: 0.78, emissive: '#ffdf9a', emissiveIntensity: 0.45, side: T.DoubleSide
    });
    const lensMat = new T.MeshBasicMaterial({
      color: '#fff8e2', transparent: true, opacity: 0.96
    });
    const ledMat = new T.MeshBasicMaterial({ color: '#ffd37d' });

    // Pivot holds the flashlight pointing along local -Z (so lookAt points the lens directly at target!).
    const rig = new T.Group();
    const body = new T.Group();
    rig.add(body);
    scene.add(rig);

    // Cylinder geometries are Y-aligned; rotateX(PI/2) aligns +Y to +Z and -Y to -Z (front muzzle).
    const barrel = new T.Mesh(new T.CylinderGeometry(0.036, 0.040, 0.34, 24), enamelMat);
    barrel.rotation.x = PI / 2;
    barrel.position.z = 0.06;
    body.add(barrel);

    // Knurled brass grip rings around the handle.
    for (let i = 0; i < 4; i++) {
      const ring = new T.Mesh(new T.TorusGeometry(0.039, 0.0036, 8, 28), i % 2 ? brassMat : darkBrassMat);
      ring.position.z = 0.02 + i * 0.042;
      body.add(ring);
    }

    // Tail cap (rear brass pommel).
    const tailCap = new T.Mesh(new T.CylinderGeometry(0.041, 0.035, 0.055, 24), brassMat);
    tailCap.rotation.x = PI / 2;
    tailCap.position.z = 0.245;
    body.add(tailCap);

    // Mid-collar & vintage thumb slide switch with warm amber power jewel.
    const collar = new T.Mesh(new T.CylinderGeometry(0.042, 0.039, 0.042, 24), brassMat);
    collar.rotation.x = PI / 2;
    collar.position.z = -0.10;
    body.add(collar);

    const switchBase = new T.Mesh(new T.BoxGeometry(0.018, 0.012, 0.046), darkBrassMat);
    switchBase.position.set(0, 0.040, -0.055);
    body.add(switchBase);

    const switchThumb = new T.Mesh(new T.BoxGeometry(0.013, 0.010, 0.020), brassMat);
    switchThumb.position.set(0, 0.046, -0.062);
    body.add(switchThumb);

    const powerLed = new T.Mesh(new T.SphereGeometry(0.0052, 10, 8), ledMat);
    powerLed.position.set(0, 0.043, -0.026);
    body.add(powerLed);

    // Flared brass head housing.
    const head = new T.Mesh(new T.CylinderGeometry(0.064, 0.042, 0.115, 28), brassMat);
    head.rotation.x = PI / 2;
    head.position.z = -0.172;
    body.add(head);

    // Dark teal accent band on the head.
    const headBand = new T.Mesh(new T.CylinderGeometry(0.057, 0.048, 0.038, 28), enamelMat);
    headBand.rotation.x = PI / 2;
    headBand.position.z = -0.160;
    body.add(headBand);

    // Front scalloped brass bezel lip.
    const bezel = new T.Mesh(new T.TorusGeometry(0.062, 0.0068, 12, 32), brassMat);
    bezel.position.z = -0.228;
    body.add(bezel);

    // Inner glowing reflector cone & glass lens disc.
    const reflector = new T.Mesh(new T.CylinderGeometry(0.058, 0.020, 0.045, 24, 1, true), reflectorMat);
    reflector.rotation.x = PI / 2;
    reflector.position.z = -0.205;
    body.add(reflector);

    const lens = new T.Mesh(new T.CircleGeometry(0.056, 28), lensMat);
    lens.position.z = -0.226;
    lens.rotation.y = PI; // Faces along -Z (forward), visible in slight side angle + rim glow.
    body.add(lens);

    // Subtle glowing front halo ring right at the lens mouth.
    const lensGlowMat = new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide,
      uniforms: { uStrength: { value: 1 } },
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 vUv;uniform float uStrength;
        void main(){
          float d=length(vUv-.5)*2.;
          float g=exp(-d*d*3.4)*(.85+.15*smoothstep(1.,.2,d));
          gl_FragColor=vec4(vec3(1.,.93,.74),g*.52*uStrength);
        }`
    });
    const lensGlow = new T.Mesh(new T.PlaneGeometry(0.22, 0.22), lensGlowMat);
    lensGlow.position.z = -0.232;
    body.add(lensGlow);

    // Volumetric translucent light cone projecting along -Z from the lens tip.
    const coneLen = 4.4;
    const coneGeo = new T.CylinderGeometry(0.86, 0.056, coneLen, 32, 1, true);
    coneGeo.translate(0, coneLen * 0.5, 0); // Base at y=0, flares to y=+coneLen
    coneGeo.rotateX(-PI / 2); // Now base at z=0, flares forward along -Z to z=-coneLen!
    const coneUniforms = { uStrength: { value: 1 }, uTime: { value: 0 } };
    const coneMat = new T.ShaderMaterial({
      uniforms: coneUniforms,
      transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide,
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormalV, vViewDir;
        void main(){
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.);
          vNormalV = normalize(normalMatrix * normal);
          vViewDir = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying vec2 vUv;
        varying vec3 vNormalV, vViewDir;
        uniform float uStrength, uTime;
        void main(){
          // vUv.y: 0 near lens, 1 at far end of cone
          float fresnel = pow(abs(dot(normalize(vNormalV), normalize(vViewDir))), 1.55);
          float nearFade = smoothstep(0.0, 0.08, vUv.y);
          float farFade = pow(1.0 - smoothstep(0.05, 1.0, vUv.y), 1.65);
          float dust = 0.90 + 0.10 * sin(vUv.x * 25.13 + uTime * 0.9 + vUv.y * 12.0);
          float alpha = fresnel * nearFade * farFade * dust * 0.175 * uStrength;
          vec3 col = mix(vec3(1.0, 0.95, 0.80), vec3(0.95, 0.88, 0.68), vUv.y);
          gl_FragColor = vec4(col, alpha);
        }`
    });
    const beamCone = new T.Mesh(coneGeo, coneMat);
    beamCone.position.z = -0.228;
    body.add(beamCone);

    const lensTipLocal = new T.Vector3(0, 0, -0.232);
    const lensWorld = new T.Vector3();
    const lensUv = new T.Vector2(0.84, 0.14);
    const aimPoint = new T.Vector3(0, 0, -6.5);
    const desiredQuat = new T.Quaternion();
    const lookMatrix = new T.Matrix4();
    const upVec = new T.Vector3(0, 1, 0);
    const unproj = new T.Vector3();

    let clickPulse = 0;

    function resize(width, height) {
      camera.aspect = width / Math.max(1, height);
      camera.updateProjectionMatrix();
    }

    function pulseClick() {
      clickPulse = 1;
    }

    function render(renderer, centerUV, strength, walkState, time, dt) {
      const aspect = camera.aspect;
      const narrow = aspect < 0.9;
      const baseX = narrow ? 0.25 : 0.39;
      const baseY = narrow ? -0.37 : -0.34;
      const baseZ = narrow ? -0.80 : -0.72;

      const walkSpeed = walkState ? walkState.speed : 0;
      const walkPhase = walkState ? walkState.phase : 0;
      const swayScale = reducedMotion ? 0 : 1;
      const bobX = Math.cos(walkPhase * 0.5) * 0.011 * walkSpeed * swayScale;
      const bobY = Math.abs(Math.sin(walkPhase)) * 0.013 * walkSpeed * swayScale + Math.sin(time * 1.45) * 0.0035 * swayScale;

      clickPulse = Math.max(0, clickPulse - dt * 6.5);
      const recoilZ = clickPulse * 0.022;

      const nx = (centerUV ? centerUV.x : 0.5) * 2 - 1;
      const ny = (centerUV ? centerUV.y : 0.52) * 2 - 1;

      rig.position.set(
        baseX + nx * 0.055 + bobX,
        baseY + ny * 0.038 - bobY,
        baseZ + recoilZ
      );

      // Compute 3D aim point in view-space along the exact ray of the daylight aperture center.
      unproj.set(nx, ny, 0.5).unproject(camera).sub(camera.position).normalize();
      aimPoint.copy(camera.position).addScaledVector(unproj, 6.8);

      // Orient flashlight local -Z toward aimPoint cleanly.
      lookMatrix.lookAt(rig.position, aimPoint, upVec);
      desiredQuat.setFromRotationMatrix(lookMatrix);
      const rotBlend = reducedMotion ? 1 : 1 - Math.exp(-dt * 16);
      rig.quaternion.slerp(desiredQuat, rotBlend);

      // Update switch position, lens glow, bounce light, and volumetric beam cone.
      const s = T.MathUtils.clamp(strength, 0, 1);
      switchThumb.position.z = T.MathUtils.lerp(-0.044, -0.066, s);
      ledMat.color.setRGB(0.25 + 0.75 * s, 0.20 + 0.62 * s, 0.14 + 0.34 * s);
      reflectorMat.emissiveIntensity = 0.08 + 0.85 * s;
      lensMat.opacity = 0.25 + 0.72 * s;
      lensGlowMat.uniforms.uStrength.value = s;
      coneUniforms.uStrength.value = s;
      coneUniforms.uTime.value = time;
      bounce.intensity = 0.25 + 1.65 * s;
      bounce.position.copy(rig.position).add(new T.Vector3(-0.08, 0.08, -0.25));

      rig.updateMatrixWorld(true);
      lensWorld.copy(lensTipLocal).applyMatrix4(rig.matrixWorld).project(camera);
      lensUv.set(T.MathUtils.clamp(lensWorld.x * 0.5 + 0.5, 0, 1), T.MathUtils.clamp(lensWorld.y * 0.5 + 0.5, 0, 1));

      const prevAutoClear = renderer.autoClear;
      renderer.autoClear = false;
      renderer.clearDepth();
      renderer.render(scene, camera);
      renderer.autoClear = prevAutoClear;
    }

    function getLensScreenUV() {
      return lensUv;
    }

    function dispose() {
      scene.traverse(o => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          const list = Array.isArray(o.material) ? o.material : [o.material];
          list.forEach(m => m.dispose());
        }
      });
    }

    return { resize, render, pulseClick, getLensScreenUV, dispose };
  }

  return { create };
})();
