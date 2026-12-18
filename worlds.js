/* Twelve seamless 360° 3D Signac pointillist zodiac worlds with first-person exploration, boundaries, flashlight lighting, and 3D creatures. */
window.ZodiacWorlds = (() => {
  'use strict';
  const T = THREE, PI = Math.PI;
  const clamp = T.MathUtils.clamp, lerp = T.MathUtils.lerp, damp = T.MathUtils.damp;

  const definitions = [
    { name: '白羊座', en: 'ARIES', glyph: '♈', title: '春风双岬', color: '#efb088', horizon: .47, weather: '春日初晴 · 晨风强劲', effects: ['逆风低云', '珊瑚花瓣', '逐层白浪', '草坡风浪'], particle: 'petal' },
    { name: '金牛座', en: 'TAURUS', glyph: '♉', title: '雨月青谷', color: '#a6c2a3', horizon: .48, weather: '暮春阴雨 · 一轮低月', effects: ['垂直细雨', '浅洼叠环', '草叶滑露', '低云移动'], particle: 'rain' },
    { name: '双子座', en: 'GEMINI', glyph: '♊', title: '双丘云间', color: '#c6d7ad', horizon: .65, weather: '多云午后 · 晴影交替', effects: ['双云错移', '云影扫坡', '双股草浪', '交汇风流'], particle: 'pollen' },
    { name: '巨蟹座', en: 'CANCER', glyph: '♋', title: '月弯潮汐', color: '#b7c8f0', horizon: .50, weather: '有风月夜 · 薄云缓行', effects: ['向岸卷浪', '飞沫抛落', '月影伸缩', '月夜薄云'], particle: 'spray' },
    { name: '狮子座', en: 'LEO', glyph: '♌', title: '日晕旷野', color: '#f6c36f', horizon: .63, weather: '盛夏晴空 · 干热之风', effects: ['沙丘流沙', '低掠扬沙', '地平热浪', '日晕呼吸'], particle: 'sand' },
    { name: '处女座', en: 'VIRGO', glyph: '♍', title: '蒲风麦原', color: '#dfd18b', horizon: .53, weather: '初秋晨光 · 薄雾渐退', effects: ['蒲种旋飞', '整齐麦浪', '露滴滑落', '渐退晨雾'], particle: 'seed' },
    { name: '天秤座', en: 'LIBRA', glyph: '♎', title: '秋分双湖', color: '#e2a878', horizon: .52, weather: '秋日多云 · 零星落叶', effects: ['枫叶翻转', '触水漂叶', '双湖交替涟漪', '低云湖影'], particle: 'leaf' },
    { name: '天蝎座', en: 'SCORPIO', glyph: '♏', title: '雷雨回湾', color: '#ab9cd2', horizon: .47, weather: '雷云低垂 · 斜雨掠过', effects: ['斜向雨幕', '叠加水圈', '沿岸薄雾', '枝状闪电'], particle: 'storm' },
    { name: '射手座', en: 'SAGITTARIUS', glyph: '♐', title: '逐风箭谷', color: '#d8c793', horizon: .52, weather: '雨后晴隙 · 长风未停', effects: ['逐层草浪', '低弧花瓣', '后退雨帘', '扩张光隙与彩虹'], particle: 'petal' },
    { name: '摩羯座', en: 'CAPRICORN', glyph: '♑', title: '雪峰入海', color: '#c1d2ea', horizon: .74, weather: '冬日阴天 · 低云飘雪', effects: ['近远分层斜雪', '山脚游雾', '海面潮纹', '低云缓行'], particle: 'snow' },
    { name: '水瓶座', en: 'AQUARIUS', glyph: '♒', title: '天河悬雨', color: '#b6e2e1', horizon: .56, weather: '晴空逆雨 · 天河悬起', effects: ['湖面逆雨上升', '离水圆环', '平行云带', '雨滴汇入天河'], particle: 'up' },
    { name: '双鱼座', en: 'PISCES', glyph: '♓', title: '星河双湾', color: '#c0b2e0', horizon: .45, weather: '清澈星夜 · 银河轻悬', effects: ['双湾反向涡流', '连通水道', '随流漂瓣', '银河星点闪烁'], particle: 'vortex' }
  ];

  const sceneConfigs = [
    { spawn: [0, 26], bounds: { minX: -22, maxX: 22, minZ: -10, maxZ: 34 }, style: 'coastal', sun: [-0.4, 0.85, 0.35], treeColor: '#4c8248', rockColor: '#a89f8d' },
    { spawn: [0, 26], bounds: { minX: -22, maxX: 22, minZ: -12, maxZ: 34 }, style: 'rainValley', sun: [-0.25, 0.9, 0.25], treeColor: '#3d6e58', rockColor: '#69787a' },
    { spawn: [0, 26], bounds: { minX: -24, maxX: 24, minZ: -14, maxZ: 34 }, style: 'twinHills', sun: [0.35, 0.88, 0.30], treeColor: '#6b9445', rockColor: '#9e9b85' },
    { spawn: [0, 27], bounds: { minX: -22, maxX: 22, minZ: -4, maxZ: 35 }, style: 'moonBay', sun: [-0.3, 0.78, -0.5], treeColor: '#4c6d78', rockColor: '#b3a39a' },
    { spawn: [0, 26], bounds: { minX: -24, maxX: 24, minZ: -14, maxZ: 34 }, style: 'desert', sun: [0.45, 0.82, -0.32], treeColor: '#b08b4a', rockColor: '#c99761' },
    { spawn: [0, 26], bounds: { minX: -24, maxX: 24, minZ: -14, maxZ: 34 }, style: 'wheat', sun: [0.35, 0.82, 0.42], treeColor: '#8ea14c', rockColor: '#b5a37a' },
    { spawn: [0, 26], bounds: { minX: -22, maxX: 22, minZ: -12, maxZ: 34 }, style: 'autumnLakes', sun: [-0.35, 0.78, 0.45], treeColor: '#d45a2a', rockColor: '#8c7662' },
    { spawn: [0, 26], bounds: { minX: -22, maxX: 22, minZ: -10, maxZ: 34 }, style: 'stormBay', sun: [-0.2, 0.85, -0.4], treeColor: '#3f495e', rockColor: '#5c5a70' },
    { spawn: [0, 26], bounds: { minX: -24, maxX: 24, minZ: -14, maxZ: 34 }, style: 'windValley', sun: [0.4, 0.85, 0.35], treeColor: '#69854a', rockColor: '#9c927d' },
    { spawn: [0, 27], bounds: { minX: -22, maxX: 22, minZ: -2, maxZ: 35 }, style: 'snowCoast', sun: [0.28, 0.80, 0.48], treeColor: '#5c7c8c', rockColor: '#aebbd1' },
    { spawn: [0, 26], bounds: { minX: -22, maxX: 22, minZ: -10, maxZ: 34 }, style: 'skyRiver', sun: [-0.2, 0.92, 0.32], treeColor: '#528c7c', rockColor: '#8ea6a6' },
    { spawn: [0, 26], bounds: { minX: -22, maxX: 22, minZ: -12, maxZ: 34 }, style: 'starBays', sun: [0.22, 0.80, -0.5], treeColor: '#4a5a85', rockColor: '#73708c' }
  ];

  const vertexShader = `
    attribute vec3 aCenter,aNormal;attribute vec3 aColor;attribute vec4 aMeta;attribute vec4 aBrush;
    uniform float uTime,uTheme,uReveal,uHover,uZoom,uMotion;uniform vec2 uMouse;uniform vec3 uPointer;uniform vec4 uPulse;
    varying vec3 vColor;varying vec2 vUv,vPaint;varying float vDistance,vDepth,vSeed,vLight,vKind;
    void main(){
      vec2 uv=aMeta.xy;float kind=aMeta.z;float seed=aMeta.w;float t=uTime;vec3 p=aCenter;
      float isArena=step(uv.x,-.5);
      vec2 wuv=mix(uv,fract(p.xz*.03),isArena);
      float lower=smoothstep(.45,1.,wuv.y);float wave=sin(wuv.x*37.-t*.82+wuv.y*23.);
      if(kind<.5){p.x+=sin(t*.08+wuv.y*7.)*.07;}
      else if(kind<1.5){
        float speed=.055;
        if(uTheme==2.)speed=mix(.07,-.055,step(.5,wuv.x));
        if(uTheme==0.)speed=-.065;
        if(uTheme==10.)speed=.075;
        p.x+=sin(t*speed+wuv.y*16.)*1.1;
        p.y+=sin(t*.11+wuv.x*3.)*.035;
      }else if(kind>2.5&&kind<3.5){
        p.y+=sin(p.x*.76+t*.64+sin(p.z*.32))*.042+sin(p.z*.91-t*.82)*.034;
        float distanceToPointer=length(p.xz-uPointer.xz);p.y+=sin(distanceToPointer*3.8-t*3.)*exp(-distanceToPointer*.32)*uHover*.055;
        if(uTheme==3.)p.y+=sin(p.z*.91-t*.82)*.015;
        if(uTheme==6.)p.y+=sin(t*.7+step(0.,p.x)*3.14)*.012;
        if(uTheme==11.){float side=step(0.,p.x),a=atan(p.z+16.,p.x-mix(-24.,24.,side));p.y+=sin(a*7.+length(p.xz-vec2(mix(-24.,24.,side),-16.))*.7-t*mix(1.,-1.,side))*.045;}
      }else{
        float wind=sin(wuv.x*17.+wuv.y*29.-t*1.3)*sin(t*.5+wuv.y*7.);
        if(uTheme==2.)wind=sin(abs(wuv.x-.5)*22.-t+wuv.y*17.);
        if(uTheme==5.)wind=sin(wuv.x*29.+wuv.y*18.-t*1.5);
        if(uTheme==8.)wind=sin(wuv.y*30.-t*2.2+wuv.x*8.);
        p.x+=wind*lower*.06;p.y+=wind*lower*.025;
        if(uTheme==4.){float heat=exp(-pow((wuv.y-.62)*15.,2.));p.x+=sin(wuv.y*190.+t*2.7)*heat*.06;p.y+=sin(wuv.x*80.+t*2.)*heat*.018;}
      }
      vec2 d=wuv-uMouse;float influence=exp(-dot(p-uPointer,p-uPointer)*.13)*uHover;
      p.y+=influence*.35;p.xy+=normalize(d+vec2(.0001))*influence*.15;
      float scatter=(1.-uReveal);p.xy+=vec2(sin(seed*99.),cos(seed*71.))*scatter*(2.+seed*6.);p.z+=scatter*(seed-.5)*12.;
      float angle=aBrush.x+influence*sin(t*.8+seed*19.)*.10;
      mat2 rot=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));
      vec2 brush=rot*(position.xy*aBrush.yz);
      float age=t-uPulse.w;float pulse=exp(-pow((length(p-uPulse.xyz)-age*5.5)*1.15,2.))*exp(-max(0.,age)*1.2)*step(0.,age);p.y+=pulse*.5;
      p.x+=sin(seed*19.+t*.4)*uMotion*.07;
      vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
      if(kind>1.5){right=normalize(vec3(1.,-aNormal.x/max(.1,aNormal.y),0.));up=normalize(cross(right,aNormal));p+=right*brush.x+up*brush.y*2.0;}
      else p+=right*brush.x+up*brush.y;
      vPaint=position.xy+.5;vDistance=length(cameraPosition-p);vDepth=-(modelViewMatrix*vec4(p,1.)).z;
      vColor=aColor;vUv=uv;vSeed=seed;vLight=influence+pulse*.7;vKind=kind;
      if(uTheme==2.&&kind>1.5)vColor*=.94+.06*sin(wuv.x*12.-t*.18+sin(wuv.y*8.));
      if(uTheme==4.&&kind<1.5)vColor*=1.+.055*sin(t*.42)*exp(-length(wuv-vec2(.65,.16))*8.);
      if(uTheme==8.&&kind<1.5){float width=.02+.025*(.5+.5*sin(t*.18));float gap=exp(-pow((wuv.y-(.57-.47*wuv.x))/width,2.));vColor*=1.+gap*.10;}
      if(kind>2.5&&kind<3.5)vColor*=.96+.12*pow(max(0.,wave),3.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`;

  const fragmentShader = `
    uniform float uTime,uFlash;uniform vec3 uHorizonColor;
    varying vec3 vColor;varying vec2 vUv,vPaint;varying float vDistance,vDepth,vSeed,vLight,vKind;
    void main(){
      if(smoothstep(1.5,5.2,vDepth)<vSeed)discard;
      if(vUv.x>=0.0){
        float wNoise=sin(vUv.x*23.0+vUv.y*13.0)*0.07+cos(vUv.x*39.0-vUv.y*19.0)*0.045;
        float keep=1.0;
        if(vKind<0.5){
          float topFade=smoothstep(0.08+wNoise,0.46+wNoise,vUv.y);
          float sideFade=smoothstep(0.05+wNoise,0.34+wNoise,vUv.x)*(1.0-smoothstep(0.66+wNoise,0.95+wNoise,vUv.x));
          keep=topFade*sideFade;
        }else if(vKind<1.5){
          float topFade=smoothstep(0.02+wNoise*0.6,0.22+wNoise*0.6,vUv.y);
          float sideFade=smoothstep(0.04+wNoise,0.26+wNoise,vUv.x)*(1.0-smoothstep(0.74+wNoise,0.96+wNoise,vUv.x));
          keep=topFade*sideFade;
        }else{
          float botFade=1.0-smoothstep(0.62+wNoise,0.98+wNoise,vUv.y);
          float sideFade=smoothstep(0.02+wNoise,0.24+wNoise,vUv.x)*(1.0-smoothstep(0.76+wNoise,0.98+wNoise,vUv.x));
          keep=botFade*sideFade;
        }
        if(keep<vSeed)discard;
      }
      vec2 dab=(vPaint-.5)*2.;float edge=1.04+.12*sin(atan(dab.y,dab.x)*5.+vSeed*19.);if(dot(dab,dab)>edge)discard;
      vec3 col=vColor*(.97+.045*sin(gl_FragCoord.x*1.2+vSeed*60.)*sin(gl_FragCoord.y*1.7));
      col+=vec3(.035,.025,.009)*vLight;col+=vec3(.16,.18,.25)*uFlash;
      col=mix(col,uHorizonColor,smoothstep(85.,215.,vDistance)*.42);
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`;

  function decode(value) { return Uint8Array.from(atob(value), c => c.charCodeAt(0)); }
  function random(seed) { const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  const wetScenes = [0, 1, 3, 6, 7, 9, 10, 11];
  function hill(x, z, cx, cz, rx, rz) { return Math.exp(-(((x - cx) / rx) ** 2 + ((z - cz) / rz) ** 2)); }

  function terrainHeight(index, x, z) {
    const undulation = Math.sin(x * .071 + z * .024) * .28 + Math.cos(z * .083 - x * .019) * .20;
    const rearRise = Math.max(0, z - 44) * 0.085 + 5.5 * hill(x, z, -28, 76, 36, 26) + 6.0 * hill(x, z, 32, 82, 38, 28);
    const sideRise = Math.max(0, Math.abs(x) - 54) * 0.075;
    switch (index) {
      case 0: return -.9 + Math.max(0, Math.abs(x - 5 - Math.sin(z * .045) * 6) - 15) * .22 + 2.2 * hill(x, z, -2, 30, 48, 16) + 7 * hill(x, z, -31, -65, 20, 25) + 6 * hill(x, z, 35, -77, 25, 27) + rearRise * 0.6;
      case 1: return .55 + undulation + 7 * hill(x, z, -35, -68, 27, 45) + 8 * hill(x, z, 38, -75, 30, 40) - 2.1 * hill(x, z, 4, -8, 19, 34) + 1.5 * hill(x, z, 0, 28, 34, 16) + rearRise * 0.6;
      case 2: return 1 + undulation + 10 * hill(x, z, -26, -59, 22, 29) + 9 * hill(x, z, 28, -65, 25, 32) + rearRise * 0.7 + sideRise * 0.6;
      case 3: {
        const beach = 1.95 * hill(x, z, 0, 26, 36, 22);
        return -1.2 + beach + Math.max(0, x - 20 + Math.sin(z * .045) * 8) * .13 + 7 * hill(x, z, -47, -89, 23, 31) + 3 * hill(x, z, 47, -100, 30, 25) + rearRise * 0.55;
      }
      case 4: return 2 + Math.sin(x * .095 + z * .055) * 1.1 + Math.sin(z * .13 - x * .047) * .9 + 10 * hill(x, z, -28, -74, 29, 28) + 5 * hill(x, z, 37, -101, 32, 36) + rearRise * 0.7 + sideRise * 0.6;
      case 5: return 1 + undulation + 2.5 * hill(x, z, -37, -93, 48, 45) + Math.sin(x * .7 + z * .025) * .045 + rearRise * 0.55 + sideRise * 0.45;
      case 6: {
        const terrace = 1.35 * hill(x, z, 0, 26, 36, 16);
        return 1.15 + terrace + undulation * .25 - 3.4 * hill(x, z, -23, -20, 17, 46) - 3.4 * hill(x, z, 23, -20, 17, 46) + 4 * hill(x, z, 0, -120, 90, 20) + rearRise * 0.6;
      }
      case 7: return -.85 + 1.75 * hill(x, z, 0, 27, 36, 18) + Math.abs(x - Math.sin(z * .053) * 9) * .105 + undulation * .3 + 5 * hill(x, z, -43, -115, 35, 24) + 6 * hill(x, z, 45, -113, 33, 24) + rearRise * 0.6;
      case 8: return .9 + undulation + 11 * hill(x, z, -35, -82, 27, 37) + 12 * hill(x, z, 37, -91, 30, 37) + rearRise * 0.7 + sideRise * 0.6;
      case 9: {
        const snowShore = 2.45 * hill(x, z, 0, 26, 34, 21);
        return -1.6 + snowShore + 34 * hill(x, z, 19, -113, 18, 24) + 17 * hill(x, z, -7, -119, 21, 21) + 11 * hill(x, z, 44, -124, 26, 27) + rearRise * 0.65;
      }
      case 10: return .85 + 1.35 * hill(x, z, 0, 27, 34, 16) + undulation * .4 - 2.4 * Math.exp(-(((x - 1) / 25) ** 4 + ((z + 14) / 34) ** 4)) + 3 * hill(x, z, -51, -119, 42, 28) + rearRise * 0.55;
      default: {
        const shore = 1.45 * hill(x, z, 0, 27, 36, 16);
        return .85 + shore + undulation * .25 - 3.1 * hill(x, z, -24, -16, 20, 35) - 3.1 * hill(x, z, 24, -16, 20, 35) - Math.max(0, -z - 68) * .045 + rearRise * 0.55;
      }
    }
  }

  function surfaceHeight(index, x, z) {
    const h = terrainHeight(index, x, z);
    return wetScenes.includes(index) ? Math.max(.04, h) : h;
  }

  function traceSurface(index, origin, direction) {
    let previous = 0, above = origin.y - surfaceHeight(index, origin.x, origin.z);
    for (let distance = 1; distance <= 240; distance += 2.2 + distance * .018) {
      const x = origin.x + direction.x * distance, y = origin.y + direction.y * distance, z = origin.z + direction.z * distance;
      if (Math.abs(x) > 185 || z < -205 || z > 165) break;
      const difference = y - surfaceHeight(index, x, z);
      if (difference <= 0 && above > 0) {
        let lo = previous, hi = distance;
        for (let j = 0; j < 9; j++) {
          const mid = (lo + hi) / 2, mx = origin.x + direction.x * mid, mz = origin.z + direction.z * mid;
          if (origin.y + direction.y * mid > surfaceHeight(index, mx, mz)) lo = mid; else hi = mid;
        }
        return origin.clone().addScaledVector(direction, (lo + hi) / 2);
      }
      previous = distance; above = difference;
    }
    return null;
  }

  function sourceSpace(index) {
    const data = ART_DATA[index], rgb = decode(data.rgb), kinds = decode(data.kinds);
    const camera = new T.PerspectiveCamera(48, 16 / 9, .08, 300);
    const pitch = Math.atan((definitions[index].horizon - .5) * 2 * Math.tan(24 * PI / 180));
    camera.position.set(0, surfaceHeight(index, 0, 30) + 4.8, 30);
    camera.lookAt(0, camera.position.y + Math.tan(pitch) * 90, -60);
    camera.updateMatrixWorld();

    const temp = new T.Vector3();
    const landTint = new T.Color(['#86b765', '#5f9a70', '#9fbc67', '#d8b7b0', '#e7b166', '#d8b857', '#c09045', '#7c709f', '#b3b06d', '#c1d2ea', '#91bb71', '#6e7894'][index]);

    // Extract authentic linear Signac palettes from the source painting for 360° sky, terrain & clouds.
    const palettes = { sky: [], cloud: [], horizon: [], land: [], water: [] };
    let horR = 0, horG = 0, horB = 0, horN = 0;
    for (let i = 0; i < data.cols * data.rows; i += 7) {
      const k = kinds[i], row = Math.floor(i / data.cols) / data.rows;
      const r = rgb[i * 3], g = rgb[i * 3 + 1], b = rgb[i * 3 + 2];
      const hex = `rgb(${r},${g},${b})`;
      if (k === 0) {
        if (Math.abs(row - data.horizon) < 0.14) {
          palettes.horizon.push(hex);
          horR += Math.pow(r / 255, 2.2); horG += Math.pow(g / 255, 2.2); horB += Math.pow(b / 255, 2.2); horN++;
        } else palettes.sky.push(hex);
      } else if (k === 1) palettes.cloud.push(hex);
      else if (k === 3) palettes.water.push(hex);
      else palettes.land.push(hex);
    }
    if (!palettes.sky.length) palettes.sky.push('#3c78c8');
    if (!palettes.cloud.length) palettes.cloud.push('#f5ecd8');
    if (!palettes.horizon.length) palettes.horizon.push(palettes.sky[0]);
    if (!palettes.land.length) palettes.land.push('#' + landTint.getHexString());
    if (!palettes.water.length) palettes.water.push('#3a7ca8');

    const pickLinear = (arr, frac) => new T.Color(arr[Math.min(arr.length - 1, Math.floor(frac * arr.length))]);
    const horizonColor = horN > 0 ? new T.Color().setRGB(horR / horN, horG / horN, horB / horN) : pickLinear(palettes.horizon, 0.5);
    const landA = pickLinear(palettes.land, 0.22);
    const landB = pickLinear(palettes.land, 0.62);
    const landAccent = pickLinear(palettes.land, 0.86);
    const skyAccentA = pickLinear(palettes.sky, 0.25);
    const skyAccentB = pickLinear(palettes.sky, 0.78);
    const cloudWarm = pickLinear(palettes.cloud, 0.55);

    const landLinear = [];
    for (let i = 0; i < 6; i++) landLinear.push(pickLinear(palettes.land, i / 6));

    // Build a smooth mirrored sky+cloud field texture from the upper rows of ART_DATA[index].
    const sw = 320, sh = 128;
    const sc = document.createElement('canvas'); sc.width = sw; sc.height = sh;
    const sctx = sc.getContext('2d'), imgData = sctx.createImageData(sw, sh);
    const horizonRow = Math.max(16, Math.floor(data.horizon * data.rows));
    for (let y = 0; y < sh; y++) {
      // Top row (y=0) -> zenith; bottom row (y=sh-1) -> horizon
      const srcY = Math.min(horizonRow - 1, Math.floor((y / (sh - 1)) * horizonRow));
      for (let x = 0; x < sw; x++) {
        // Mirror-blend horizontally so left and right edges wrap seamlessly in 360°!
        const u = x / sw;
        const srcX = Math.min(data.cols - 1, Math.floor(u * data.cols));
        const idx = (srcY * data.cols + srcX) * 3;
        const mX = Math.min(data.cols - 1, data.cols - 1 - srcX);
        const mIdx = (srcY * data.cols + mX) * 3;
        const edgeBlend = T.MathUtils.smoothstep(Math.abs(u - 0.5), 0.36, 0.5) * 0.5;
        const r = Math.round(lerp(rgb[idx], rgb[mIdx], edgeBlend));
        const g = Math.round(lerp(rgb[idx + 1], rgb[mIdx + 1], edgeBlend));
        const b = Math.round(lerp(rgb[idx + 2], rgb[mIdx + 2], edgeBlend));
        const o = (y * sw + x) * 4;
        imgData.data[o] = r; imgData.data[o + 1] = g; imgData.data[o + 2] = b; imgData.data[o + 3] = 255;
      }
    }
    sctx.putImageData(imgData, 0, 0);
    const skyFieldTex = new T.CanvasTexture(sc);
    skyFieldTex.colorSpace = T.SRGBColorSpace;
    skyFieldTex.wrapS = T.MirroredRepeatWrapping;
    skyFieldTex.wrapT = T.ClampToEdgeWrapping;
    skyFieldTex.minFilter = T.LinearFilter;
    skyFieldTex.magFilter = T.LinearFilter;

    function sample(u, v, out = new T.Color()) {
      const i = (Math.floor(clamp(v, 0, .9999) * data.rows) * data.cols + Math.floor(clamp(u, 0, .9999) * data.cols)) * 3;
      return out.setRGB(Math.pow(rgb[i] / 255, 2.2), Math.pow(rgb[i + 1] / 255, 2.2), Math.pow(rgb[i + 2] / 255, 2.2));
    }

    const procCol = new T.Color();
    function projectColor360(x, y, z, out = new T.Color()) {
      temp.set(x, y, z).project(camera);
      const inFront = z < camera.position.z - 0.5;
      const edge = Math.max(Math.abs(temp.x), Math.abs(temp.y));
      const frustumWeight = inFront ? (1 - T.MathUtils.smoothstep(edge, 0.72, 0.96)) : 0;

      const v = .5 - temp.y * .5;
      sample(temp.x * .5 + .5, v, out);
      if (index !== 9 && y > .12) out.lerp(landTint, T.MathUtils.smoothstep(data.horizon - v, -.02, .12) * .40);

      if (frustumWeight < 0.999) {
        const n1 = Math.sin(x * 0.08 + z * 0.06) * 0.5 + 0.5;
        const n2 = Math.cos(x * 0.14 - z * 0.11 + y * 0.3) * 0.5 + 0.5;
        const cA = landLinear[Math.floor(n1 * 5.99)];
        const cB = landLinear[Math.floor(n2 * 5.99)];
        procCol.copy(cA).lerp(cB, 0.5).lerp(landTint, 0.28);
        if (y > 4.0) procCol.multiplyScalar(1.06);
        out.lerp(procCol, 1 - frustumWeight);
      }
      return out;
    }

    return {
      data, rgb, kinds, camera, pitch, sample, palettes, landTint,
      landA, landB, landAccent, skyAccentA, skyAccentB, cloudWarm, horizonColor, skyFieldTex,
      projectColor: projectColor360
    };
  }

  /* ===================== RESOLUTION-INDEPENDENT 360° SIGNAC POINTILLIST SKY DOME ===================== */
  function makeSkyDome(index, source, uniforms) {
    const mat = new T.ShaderMaterial({
      side: T.BackSide, depthWrite: false, toneMapped: false,
      uniforms: {
        uSkyField: { value: source.skyFieldTex },
        uTime: uniforms.uTime,
        uFlash: uniforms.uFlash,
        uSkyAccentA: { value: source.skyAccentA },
        uSkyAccentB: { value: source.skyAccentB },
        uCloudWarm: { value: source.cloudWarm },
        uHorizonColor: { value: source.horizonColor }
      },
      vertexShader: 'varying vec3 vLocalPos;void main(){vLocalPos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `
        varying vec3 vLocalPos;
        uniform sampler2D uSkyField;
        uniform float uTime, uFlash;
        uniform vec3 uSkyAccentA, uSkyAccentB, uCloudWarm, uHorizonColor;

        vec2 hash22(vec2 p){
          p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
          return fract(sin(p) * 43758.5453);
        }

        // Evaluate one crisp Signac oval brushstroke dab layer on a 2D coordinate grid.
        void dabLayer(vec2 coord, vec3 baseCol, inout vec3 accCol, float mixAmt, float seedOff){
          vec2 cell = floor(coord);
          vec2 f = fract(coord) - 0.5;
          vec2 rnd = hash22(cell + seedOff);
          vec2 jitter = (rnd - 0.5) * 0.44;
          vec2 d = f - jitter;
          float ang = (rnd.x - 0.5) * 1.15;
          float ca = cos(ang), sa = sin(ang);
          vec2 rd = mat2(ca, -sa, sa, ca) * d;
          float oval = length(rd * vec2(1.0, 1.62));
          float mask = 1.0 - smoothstep(0.32, 0.48, oval);
          if(mask > 0.01){
            float lum = dot(baseCol, vec3(0.2126, 0.7152, 0.0722));
            vec3 pal = rnd.y < 0.36 ? uSkyAccentA : (rnd.y < 0.72 ? uSkyAccentB : uCloudWarm);
            vec3 dabCol = mix(baseCol, pal, 0.24 + 0.14 * rnd.x);
            // Bright cloud regions get warm/cool creamy impasto highlights!
            dabCol = mix(dabCol, mix(baseCol * 1.12, uCloudWarm, 0.35), smoothstep(0.45, 0.85, lum) * 0.45);
            dabCol *= 0.88 + 0.24 * rnd.y;
            accCol = mix(accCol, dabCol, mask * mixAmt);
          }
        }

        void main(){
          vec3 dir = normalize(vLocalPos);
          float az = atan(dir.x, -dir.z); // 0 = straight ahead (-Z)
          float elev = asin(clamp(dir.y, -1.0, 1.0));

          // Seamless 360° sky & cloud field lookup matching the front painting at az=0
          float drift = uTime * 0.004;
          float u = 0.5 + az / 1.72 + drift;
          float v = clamp(1.0 - elev / 1.12, 0.01, 0.99);
          vec3 baseCol = texture2D(uSkyField, vec2(u, v)).rgb;

          // Dominant-axis cubemap projection for zero pole pinching & zero ±180° seam!
          vec3 ad = abs(dir);
          vec2 faceUv;
          if(ad.y >= ad.x && ad.y >= ad.z) faceUv = dir.xz / max(0.001, ad.y);
          else if(ad.x >= ad.z) faceUv = vec2(dir.z, dir.y) / max(0.001, ad.x);
          else faceUv = vec2(dir.x, dir.y) / max(0.001, ad.z);

          vec3 col = baseCol;
          // 3 overlapping staggered crisp Signac pointillist dab layers!
          dabLayer(faceUv * 54.0 + vec2(drift * 18.0, 0.0), baseCol, col, 0.72, 1.3);
          dabLayer(faceUv * 68.0 + vec2(17.4 + drift * 22.0, 9.2), baseCol, col, 0.58, 7.9);
          dabLayer(faceUv * 42.0 + vec2(-11.1 + drift * 14.0, 23.7), baseCol, col, 0.42, 15.1);

          // Luminous atmospheric horizon mist fusing sky dome cleanly into distant terrain!
          float horBlend = 1.0 - smoothstep(-0.02, 0.14, elev);
          col = mix(col, uHorizonColor * 1.04, horBlend * 0.72);
          col += vec3(.14, .16, .24) * uFlash;
          gl_FragColor = vec4(col, 1.);
          #include <colorspace_fragment>
        }`
    });
    const dome = new T.Mesh(new T.SphereGeometry(260, 48, 28), mat);
    dome.name = 'sky-dome-360';
    dome.frustumCulled = false;
    return dome;
  }

  /* ===================== 360° INSTANCED SIGNAC POINTILLIST 3D CLOUDS ===================== */
  function make3DClouds(index, source) {
    const numClusters = 16, dabsPerCluster = 78, total = numClusters * dabsPerCluster;
    const centers = new Float32Array(total * 3), offsets = new Float32Array(total * 3), colors = new Float32Array(total * 3), meta = new Float32Array(total * 4);
    const cWarm = source.cloudWarm, cCool = source.skyAccentA, tmp = new T.Color();
    let ptr = 0;

    for (let i = 0; i < numClusters; i++) {
      const ang = (i / numClusters) * PI * 2 + random(i * 11 + index) * 0.3;
      const dist = 52 + random(i * 17 + index) * 102;
      const h = 18 + random(i * 23 + index) * 36;
      const speed = (index === 0 ? -0.007 : 0.0055) * (0.7 + random(i * 5) * 0.6);
      const cw = 13 + random(i * 19 + index) * 12, ch = 4.2 + random(i * 29 + index) * 3.8;

      for (let d = 0; d < dabsPerCluster; d++) {
        const a = random(i * 200 + d) * PI * 2;
        const r = Math.pow(random(i * 200 + d + 50), 0.58);
        const ox = Math.cos(a) * cw * r;
        const oy = (Math.sin(a) * ch * r) * (0.7 + 0.3 * Math.cos(ox * 0.15));
        const oz = (random(i * 200 + d + 90) - 0.5) * cw * 0.55;
        centers.set([ang, dist, h], ptr * 3);
        offsets.set([ox, oy, oz], ptr * 3);
        const topFactor = clamp((oy / Math.max(1, ch)) * 0.5 + 0.55, 0, 1);
        tmp.copy(cCool).lerp(cWarm, 0.42 + topFactor * 0.58);
        tmp.multiplyScalar(0.92 + random(ptr + 7) * 0.18);
        colors.set(tmp.toArray(), ptr * 3);
        meta.set([speed, 2.2 + random(ptr + 13) * 2.8, (random(ptr + 19) - 0.5) * 1.1, random(ptr + 29)], ptr * 4);
        ptr++;
      }
    }

    const base = new T.PlaneGeometry(1, 1), geo = new T.InstancedBufferGeometry();
    geo.index = base.index; geo.attributes.position = base.attributes.position; geo.attributes.uv = base.attributes.uv;
    geo.setAttribute('aCluster', new T.InstancedBufferAttribute(centers, 3));
    geo.setAttribute('aOffset', new T.InstancedBufferAttribute(offsets, 3));
    geo.setAttribute('aColor', new T.InstancedBufferAttribute(colors, 3));
    geo.setAttribute('aMeta', new T.InstancedBufferAttribute(meta, 4));
    geo.instanceCount = total;

    const mat = new T.ShaderMaterial({
      transparent: true, depthWrite: false, toneMapped: false, side: T.DoubleSide,
      uniforms: { uTime: { value: 0 }, uFlash: { value: 0 } },
      vertexShader: `
        attribute vec3 aCluster, aOffset, aColor;
        attribute vec4 aMeta;
        uniform float uTime;
        varying vec3 vColor; varying vec2 vUv; varying float vSeed;
        void main(){
          float ang = aCluster.x + uTime * aMeta.x;
          vec3 cPos = vec3(cos(ang) * aCluster.y, aCluster.z + sin(uTime * 0.25 + aCluster.x) * 0.7, sin(ang) * aCluster.y - 10.0);
          vec3 p = cPos + aOffset;
          float rotA = aMeta.z;
          mat2 r = mat2(cos(rotA), -sin(rotA), sin(rotA), cos(rotA));
          vec2 sz = r * (position.xy * vec2(aMeta.y * 1.45, aMeta.y * 0.85));
          vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          p += right * sz.x + up * sz.y;
          vColor = aColor; vUv = uv; vSeed = aMeta.w;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: `
        uniform float uFlash;
        varying vec3 vColor; varying vec2 vUv; varying float vSeed;
        void main(){
          vec2 d = (vUv - 0.5) * 2.0;
          float edge = 1.0 + 0.12 * sin(atan(d.y, d.x) * 5.0 + vSeed * 19.0);
          float r2 = dot(d, d);
          if(r2 > edge) discard;
          float alpha = smoothstep(edge, edge * 0.45, r2) * 0.82;
          vec3 col = vColor + vec3(0.14, 0.16, 0.22) * uFlash;
          gl_FragColor = vec4(col, alpha);
          #include <colorspace_fragment>
        }`
    });
    const clouds = new T.Mesh(geo, mat);
    clouds.name = 'volumetric-3d-clouds';
    clouds.frustumCulled = false;
    return clouds;
  }

  /* ===================== FULL 380x380 WORLD-SPACE SIGNAC POINTILLIST TERRAIN & WATER ===================== */
  function makeTerrain(index, uniforms, source) {
    const material = (water) => new T.ShaderMaterial({
      uniforms: {
        ...uniforms,
        uWater: { value: water ? 1 : 0 },
        uWaterColor: { value: new T.Color(index === 11 ? '#143d80' : index === 3 ? '#254e91' : '#348eb1') },
        uLandA: { value: source.landA },
        uLandB: { value: source.landB },
        uLandAccent: { value: source.landAccent },
        uHorizonColor: { value: source.horizonColor }
      },
      toneMapped: false, side: T.DoubleSide, vertexColors: true,
      vertexShader: `uniform float uTime,uWater,uTheme;uniform vec3 uPointer;uniform float uHover;varying vec3 vColor,vWorld,vNormal;varying float vWave;
        void main(){vec3 p=position;float t=uTime;float w=sin(p.x*.76+t*.64+sin(p.z*.32))*.042+sin(p.z*.91-t*.82)*.034;
          float d=length(p.xz-uPointer.xz);w+=sin(d*3.8-t*3.)*exp(-d*.32)*uHover*.055;
          if(uTheme==11.){float side=step(0.,p.x),a=atan(p.z+16.,p.x-mix(-24.,24.,side));w+=sin(a*7.+length(p.xz-vec2(mix(-24.,24.,side),-16.))*.7-t*mix(1.,-1.,side))*.045;}
          if(uWater>.5)p.y+=w;vWave=w;vColor=color;vWorld=p;vNormal=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
      fragmentShader: `
        uniform float uTime,uWater,uHover,uFlash,uFlashStr;
        uniform vec3 uPointer,uWaterColor,uHorizonColor,uFlashPos,uFlashDir,uLandA,uLandB,uLandAccent;
        uniform vec4 uPulse;
        varying vec3 vColor,vWorld,vNormal;varying float vWave;

        vec2 hash22(vec2 p){
          p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
          return fract(sin(p) * 43758.5453);
        }

        void paintDab(vec2 coord, vec3 baseCol, vec3 colA, vec3 colB, vec3 colC, inout vec3 outCol, float mixW, float seedOff, vec2 aspect){
          vec2 cell = floor(coord);
          vec2 f = fract(coord) - 0.5;
          vec2 rnd = hash22(cell + seedOff);
          vec2 d = f - (rnd - 0.5) * 0.42;
          float ang = (rnd.x - 0.5) * (aspect.y > 1.8 ? 0.25 : 1.35);
          float ca = cos(ang), sa = sin(ang);
          vec2 rd = mat2(ca, -sa, sa, ca) * d;
          float oval = length(rd * aspect);
          float mask = 1.0 - smoothstep(0.30, 0.48, oval);
          if(mask > 0.01){
            vec3 pal = rnd.y < 0.42 ? colA : (rnd.y < 0.80 ? colB : colC);
            vec3 dabCol = mix(baseCol, pal, 0.34 + 0.18 * rnd.x);
            dabCol *= 0.85 + 0.30 * rnd.y;
            outCol = mix(outCol, dabCol, mask * mixW);
          }
        }

        void main(){
          float camDist = length(cameraPosition - vWorld);
          float lambert = .76 + .24 * max(0., dot(normalize(vNormal), normalize(vec3(-.4, 1., .2))));
          vec3 baseCol = vColor * lambert;
          vec3 c = baseCol;
          float detailFade = smoothstep(105., 14., camDist);

          if(uWater > .5){
            baseCol = mix(baseCol, uWaterColor, .18);
            c = baseCol;
            vec2 wCoord = vWorld.xz * vec2(1.05, 2.65) + vec2(uTime * 0.22, -uTime * 0.35);
            paintDab(wCoord, baseCol, uWaterColor * 1.15, uHorizonColor * 1.05, vec3(0.88, 0.94, 1.0), c, 0.65 * detailFade, 3.1, vec2(0.85, 2.2));
            paintDab(wCoord * 1.45 + vec2(7.3, 4.1), baseCol, uWaterColor * 0.82, uHorizonColor, vec3(0.95, 0.96, 0.92), c, 0.48 * detailFade, 11.7, vec2(0.85, 2.3));
            float ripples = pow(max(0., sin(vWorld.z * 7.4 + sin(vWorld.x * 1.4 + uTime * .5) * 1.2 - uTime * 1.6)), 14.);
            c += vec3(.027, .041, .055) * ripples;
            float sparkle = pow(max(0., sin(vWorld.x * 1.7 + vWorld.z * .82 + vWave * 24.)), 22.);
            c += vec3(.11, .14, .20) * sparkle * (.45 + .55 * sin(uTime * .6 + vWorld.z * .1));
          } else {
            // 3 staggered world-space Signac pointillist oil-brushstroke layers across the entire 380x380 terrain!
            paintDab(vWorld.xz * 1.15, baseCol, uLandA, uLandB, uLandAccent, c, 0.72 * detailFade, 2.3, vec2(1.0, 1.65));
            paintDab(vWorld.xz * 2.15 + vec2(13.7, 5.9), baseCol, uLandB, uLandAccent, uLandA * 1.18, c, 0.64 * detailFade, 8.9, vec2(1.0, 1.55));
            paintDab(vWorld.xz * 3.35 + vec2(-6.4, 19.2), baseCol, uLandAccent, uLandA * 0.86, uLandB * 1.16, c, 0.48 * smoothstep(55., 8., camDist), 19.4, vec2(1.0, 1.65));
          }

          // Live 3D flashlight spot glow on terrain & water!
          vec3 toFrag = vWorld - uFlashPos;
          float fDist = length(toFrag);
          float spotCos = dot(normalize(toFrag), normalize(uFlashDir));
          float spot = smoothstep(.88, .975, spotCos) * exp(-fDist * .024) * uFlashStr;
          c += vec3(.15, .12, .07) * spot;

          float glow = exp(-length(vWorld - uPointer) * .50) * uHover;
          float age = uTime - uPulse.w;
          float ring = exp(-pow((length(vWorld.xz - uPulse.xz) - age * 5.5) * 2.4, 2.)) * exp(-max(0., age) * 1.2) * step(0., age);
          c += vec3(.10, .075, .025) * (glow + ring);
          c += vec3(.12, .14, .22) * uFlash;

          // Seamless atmospheric horizon mist matching skyDome's uHorizonColor!
          c = mix(c, uHorizonColor * 1.02, smoothstep(72., 195., camDist) * .78);
          gl_FragColor = vec4(c, 1.);
          #include <colorspace_fragment>
        }`
    });
    const objects = [];
    for (const water of [false, ...(wetScenes.includes(index) ? [true] : [])]) {
      const g = new T.PlaneGeometry(380, 380, 176, 176);
      g.rotateX(-PI / 2);
      g.translate(0, 0, -20);
      const p = g.attributes.position, colors = new Float32Array(p.count * 3), c = new T.Color();
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), z = p.getZ(i), y = water ? .045 : terrainHeight(index, x, z);
        p.setY(i, y);
        source.projectColor(x, y, z, c);
        colors.set(c.toArray(), i * 3);
      }
      g.setAttribute('color', new T.BufferAttribute(colors, 3));
      g.computeVertexNormals();
      const object = new T.Mesh(g, material(water));
      object.name = water ? 'three-dimensional-water' : 'sculpted-zodiac-terrain';
      object.frustumCulled = false;
      objects.push(object);
    }
    return objects;
  }

  /* ===================== 57,600 FRONT BRUSHES + 14,000 360° ARENA IMPASTO BRUSHES ===================== */
  function makeBrushes(index, uniforms, source) {
    const { data, rgb, kinds, camera } = source, nFront = data.cols * data.rows, nArena = 14000, n = nFront + nArena;
    const centers = new Float32Array(n * 3), normals = new Float32Array(n * 3), colors = new Float32Array(n * 3), meta = new Float32Array(n * 4), brush = new Float32Array(n * 4);
    const direction = new T.Vector3(), point = new T.Vector3(), forward = new T.Vector3(), tmpCol = new T.Color();
    camera.getWorldDirection(forward);
    const spacingY = 2 * Math.tan(24 * PI / 180) / data.rows, spacingX = spacingY * data.rows / data.cols * 16 / 9;
    let minDepth = Infinity, maxDepth = -Infinity;

    for (let i = 0; i < nFront; i++) {
      const seed = random(i + index * 200000);
      const u = ((i % data.cols) + .5 + (random(i + 45) - .5) * .85) / data.cols;
      const v = (Math.floor(i / data.cols) + .5 + (random(i + 56) - .5) * .85) / data.rows;
      let kind = kinds[i];
      direction.set(u * 2 - 1, 1 - v * 2, .5).unproject(camera).sub(camera.position).normalize();
      const hit = (kind > 1 || v > data.horizon) ? traceSurface(index, camera.position, direction) : null;
      if (hit) {
        point.copy(hit);
        kind = wetScenes.includes(index) && terrainHeight(index, point.x, point.z) < .04 ? 3 : (v > .8 ? 4 : 2);
        point.y += .055;
      } else {
        const distance = kind === 1 ? 56 + seed * 66 : 175 + seed * 10;
        point.copy(camera.position).addScaledVector(direction, distance);
        if (kind > 1) kind = 0;
      }
      const normal = new T.Vector3(0, 1, 0);
      if (hit && kind !== 3) {
        const e = .25;
        normal.set(terrainHeight(index, point.x - e, point.z) - terrainHeight(index, point.x + e, point.z), 2 * e, terrainHeight(index, point.x, point.z - e) - terrainHeight(index, point.x, point.z + e)).normalize();
      }
      normals.set(normal.toArray(), i * 3);
      const depth = point.clone().sub(camera.position).dot(forward);
      centers.set(point.toArray(), i * 3);
      minDepth = Math.min(minDepth, point.z); maxDepth = Math.max(maxDepth, point.z);
      for (let c = 0; c < 3; c++) colors[i * 3 + c] = Math.pow(rgb[i * 3 + c] / 255, 2.2);
      meta.set([u, v, kind, seed], i * 4);
      const maxSize = hit ? .24 : 3.;
      brush.set([kind === 3 ? (seed - .5) * .3 : (seed - .5) * 1.4, Math.min(maxSize, spacingX * depth * (1.52 + seed * .25)), Math.min(maxSize * .78, spacingY * depth * (1.42 + random(i + 9) * .3)), 0], i * 4);
    }

    // Append 14,000 3D impasto ground & water brushes across the foreground & 360° arena (zero extra draw calls!).
    for (let j = 0; j < nArena; j++) {
      const i = nFront + j;
      const seed = random(j * 5 + index * 31337 + 99);
      const x = (random(j * 7 + index * 17 + 1) - 0.5) * 116;
      const z = -24 + random(j * 7 + index * 17 + 2) * 86;
      const rawH = terrainHeight(index, x, z);
      const isWater = wetScenes.includes(index) && rawH < 0.04;
      const floating = j % 12 === 0;
      const y = (isWater ? 0.045 : rawH) + (floating ? 0.35 + random(j * 5 + 3) * 4.2 : 0.055);
      centers.set([x, y, z], i * 3);
      const normal = new T.Vector3(0, 1, 0);
      if (!isWater && !floating) {
        const e = 0.25;
        normal.set(terrainHeight(index, x - e, z) - terrainHeight(index, x + e, z), 2 * e, terrainHeight(index, x, z - e) - terrainHeight(index, x, z + e)).normalize();
      }
      normals.set(normal.toArray(), i * 3);
      source.projectColor(x, y, z, tmpCol);
      const pal = seed < 0.36 ? source.landA : (seed < 0.74 ? source.landB : source.landAccent);
      if (!isWater) tmpCol.lerp(pal, 0.26 + random(j * 3 + 5) * 0.22);
      if (floating) tmpCol.lerp(source.cloudWarm, 0.35);
      tmpCol.multiplyScalar(0.88 + random(j * 3 + 7) * 0.26);
      colors.set(tmpCol.toArray(), i * 3);
      // Negative UV (-1, -1) signals 360° arena brush (no front-frustum edge clipping!)
      meta.set([-1.0, -1.0, floating ? 1 : (isWater ? 3 : 2), seed], i * 4);
      const bw = floating ? (0.09 + seed * 0.08) : ((isWater ? 0.30 : 0.21) + seed * 0.14);
      const bh = floating ? (0.06 + random(j * 3 + 11) * 0.06) : ((isWater ? 0.14 : 0.16) + random(j * 3 + 11) * 0.10);
      brush.set([isWater ? (seed - 0.5) * 0.3 : (seed - 0.5) * 1.5, bw, bh, 0], i * 4);
    }

    const base = new T.PlaneGeometry(1, 1), g = new T.InstancedBufferGeometry();
    g.index = base.index; g.attributes.position = base.attributes.position; g.attributes.uv = base.attributes.uv;
    g.setAttribute('aCenter', new T.InstancedBufferAttribute(centers, 3));
    g.setAttribute('aNormal', new T.InstancedBufferAttribute(normals, 3));
    g.setAttribute('aColor', new T.InstancedBufferAttribute(colors, 3));
    g.setAttribute('aMeta', new T.InstancedBufferAttribute(meta, 4));
    g.setAttribute('aBrush', new T.InstancedBufferAttribute(brush, 4));
    g.instanceCount = n;
    const m = new T.ShaderMaterial({
      uniforms: { ...uniforms, uHorizonColor: { value: source.horizonColor } },
      vertexShader, fragmentShader, toneMapped: false, side: T.DoubleSide
    });
    const o = new T.Mesh(g, m);
    o.frustumCulled = false; o.name = 'independent-spatial-oil-brushes';
    o.userData = { brushCount: nFront, totalBrushCount: n, depthRange: [minDepth, maxDepth] };
    return o;
  }

  /* ===================== PAINTERLY TAPERED GRASS & DAINTY WILDFLOWERS ===================== */
  function makePlants(index, uniforms, source, cottage) {
    const group = new T.Group(); group.name = 'volumetric-foreground-plants';
    const sparse = [3, 4, 9].includes(index);
    const n = sparse ? 1600 : 8600;
    const g = new T.PlaneGeometry(.072, sparse ? .50 : .74, 1, 3); g.translate(0, sparse ? .25 : .37, 0);
    const mat = new T.ShaderMaterial({
      uniforms, side: T.DoubleSide, toneMapped: false, vertexColors: true,
      vertexShader: `uniform float uTime,uHover,uMotion;uniform vec3 uPointer;varying vec3 vColor;varying float vTip;
        void main(){
          vec3 p=position;vec3 root=instanceMatrix[3].xyz;
          float top=clamp(position.y/${sparse ? '.50' : '.74'},0.,1.);
          // Graceful tapered botanical blade tip + gentle natural arch!
          p.x*=mix(1.0,0.12,top);
          p.z+=top*top*0.14;
          float sway=sin(uTime*1.1+root.x*.29+root.z*.18)*.11;
          float push=exp(-length(root-uPointer)*.40)*uHover;
          p.x+=(sway+push*.5+uMotion*.05)*top*top;
          vec4 world=instanceMatrix*vec4(p,1.);vColor=instanceColor;vTip=top;
          gl_Position=projectionMatrix*modelViewMatrix*world;
        }`,
      fragmentShader: `varying vec3 vColor;varying float vTip;void main(){gl_FragColor=vec4(vColor*(.64+vTip*.48),1.);
        #include <colorspace_fragment>}`
    });
    const grass = new T.InstancedMesh(g, mat, n);
    const headGeometry = new T.IcosahedronGeometry(.056, 0), headMaterial = new T.MeshBasicMaterial({ vertexColors: false, toneMapped: false });
    const flowers = new T.InstancedMesh(headGeometry, headMaterial, sparse ? 240 : 2000);
    const dummy = new T.Object3D(), c = new T.Color();
    let count = 0, heads = 0;
    for (let i = 0; i < 28000 && count < n; i++) {
      const x = (random(i * 3 + 1200 + index * 50) - .5) * 136;
      const z = 56 - random(i * 3 + 1201) * 144;
      const h = terrainHeight(index, x, z);
      if (h < .12) continue;
      if (cottage && cottage.excludesPoint(x, z, 0.65)) continue;
      const height = .38 + random(i + 33) * .88;
      dummy.position.set(x, h + .01, z);
      dummy.rotation.set(0, random(i + 71) * PI, 0);
      dummy.scale.set(1, height, 1);
      dummy.updateMatrix();
      grass.setMatrixAt(count, dummy.matrix);
      source.projectColor(x, h, z, c);
      c.lerp(new T.Color(index === 6 ? '#bd8b45' : index === 4 ? '#d4a359' : index === 9 ? '#c8daf0' : '#7b9c49'), .34);
      grass.setColorAt(count, c);
      count++;
      if (heads < (sparse ? 240 : 2000) && i % 2 === 0) {
        dummy.position.y = h + height * (sparse ? .50 : .74);
        dummy.scale.setScalar(.62 + random(i + 90) * .85);
        dummy.updateMatrix();
        flowers.setMatrixAt(heads, dummy.matrix);
        c.set(index === 6 ? '#ed9f55' : index === 5 ? '#f4e9b0' : index === 9 ? '#e8f4ff' : index === 4 ? '#f5cf87' : heads % 3 ? '#f4d982' : '#f4b9a1');
        flowers.setColorAt(heads, c);
        heads++;
      }
    }
    grass.count = count; flowers.count = heads;
    grass.name = 'wind-responsive-grass'; flowers.name = 'separate-flower-heads';
    grass.frustumCulled = false; flowers.frustumCulled = false;
    group.add(grass, flowers);
    return group;
  }

  /* ===================== PAINTERLY 3D PERIMETER LANDMARKS ===================== */
  function makeDappledTexture(baseHex, altHex, seed) {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex; ctx.fillRect(0, 0, 128, 128);
    const colA = new T.Color(baseHex), colB = new T.Color(altHex), colHi = colA.clone().offsetHSL(0.04, 0.08, 0.14);
    const hexes = ['#' + colA.getHexString(), '#' + colB.getHexString(), '#' + colHi.getHexString()];
    for (let i = 0; i < 240; i++) {
      ctx.fillStyle = hexes[i % 3];
      ctx.globalAlpha = 0.55 + random(i + seed) * 0.35;
      ctx.beginPath();
      ctx.ellipse(random(i * 3 + seed) * 128, random(i * 3 + 1 + seed) * 128, 4 + random(i * 5) * 8, 2.5 + random(i * 7) * 5, random(i * 11) * PI, 0, PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    return tex;
  }

  function makeLandmarks(index, cfg, source, cottage) {
    const group = new T.Group();
    group.name = 'scene-3d-landmarks';
    const b = cfg.bounds;
    const leafTex = makeDappledTexture(cfg.treeColor, '#' + source.landAccent.getHexString(), index * 73 + 5);
    const rockTex = makeDappledTexture(cfg.rockColor, '#' + source.landB.getHexString(), index * 73 + 19);
    const trunkMat = new T.MeshStandardMaterial({ color: index === 9 ? '#544a46' : '#5e4736', roughness: 0.9 });
    const leafMat = new T.MeshStandardMaterial({ color: '#ffffff', map: leafTex, roughness: 0.80 });
    const leafAltMat = new T.MeshStandardMaterial({ color: new T.Color('#ffffff').lerp(source.landAccent, 0.18), map: leafTex, roughness: 0.78 });
    const rockMat = new T.MeshStandardMaterial({ color: '#ffffff', map: rockTex, roughness: 0.86, flatShading: true });
    const snowCapMat = new T.MeshStandardMaterial({ color: '#edf5ff', roughness: 0.75 });

    const trunkGeo = new T.CylinderGeometry(0.14, 0.24, 2.4, 8);
    const canopyGeo = new T.DodecahedronGeometry(1.32, 1);
    const pineGeo = new T.ConeGeometry(1.22, 3.0, 9);
    const rockGeo = new T.DodecahedronGeometry(0.85, 1);

    for (let i = 0; i < 34; i++) {
      const ang = (i / 34) * PI * 2 + random(i * 19 + index * 7) * 0.2;
      const radX = (b.maxX - b.minX) * 0.56 + 4.5 + random(i * 23 + index) * 20;
      const radZ = (b.maxZ - b.minZ) * 0.56 + 4.5 + random(i * 29 + index) * 20;
      const cx = (b.minX + b.maxX) * 0.5 + Math.cos(ang) * radX;
      const cz = (b.minZ + b.maxZ) * 0.5 + Math.sin(ang) * radZ;
      if (cz < b.minZ - 2 && Math.abs(cx) < 24) continue;
      const h = terrainHeight(index, cx, cz);
      if (wetScenes.includes(index) && h < 0.08) continue;
      if (cottage && cottage.excludesPoint(cx, cz, 2.4)) continue;

      const isRock = cfg.style === 'desert' || cfg.style === 'moonBay' || i % 3 === 0;
      if (isRock) {
        const rock = new T.Mesh(rockGeo, rockMat);
        const sx = 0.8 + random(i * 7) * 1.4, sy = 0.55 + random(i * 11) * 0.9, sz = 0.8 + random(i * 13) * 1.3;
        rock.scale.set(sx, sy, sz);
        rock.position.set(cx, h + sy * 0.32, cz);
        rock.rotation.set(random(i) * 0.4, random(i * 3) * PI, random(i * 5) * 0.4);
        group.add(rock);
      } else {
        const tree = new T.Group();
        const sc = 0.85 + random(i * 31 + index) * 0.95;
        tree.position.set(cx, h - 0.1, cz);
        tree.scale.setScalar(sc);
        const trunk = new T.Mesh(trunkGeo, trunkMat);
        trunk.position.y = 1.2;
        tree.add(trunk);
        if (cfg.style === 'snowCoast' || cfg.style === 'stormBay' || cfg.style === 'coastal') {
          const c1 = new T.Mesh(pineGeo, leafMat); c1.position.y = 2.9;
          const c2 = new T.Mesh(pineGeo, leafAltMat); c2.scale.set(0.76, 0.78, 0.76); c2.position.y = 4.1;
          const tuft = new T.Mesh(canopyGeo, leafAltMat); tuft.scale.set(0.72, 0.55, 0.72); tuft.position.set(0.32, 2.5, 0.2);
          tree.add(c1, c2, tuft);
          if (cfg.style === 'snowCoast') {
            const cap = new T.Mesh(new T.ConeGeometry(0.66, 1.25, 8), snowCapMat);
            cap.position.y = 4.85;
            tree.add(cap);
          }
        } else {
          const c1 = new T.Mesh(canopyGeo, leafMat); c1.position.set(0, 3.0, 0); c1.scale.set(1.18, 0.90, 1.15);
          const c2 = new T.Mesh(canopyGeo, leafAltMat); c2.position.set(0.68, 2.6, 0.35); c2.scale.set(0.78, 0.72, 0.75);
          const c3 = new T.Mesh(canopyGeo, leafAltMat); c3.position.set(-0.58, 2.75, -0.4); c3.scale.set(0.72, 0.68, 0.70);
          tree.add(c1, c2, c3);
        }
        group.add(tree);
      }
    }
    return group;
  }

  /* ===================== DIEGETIC SOFT BOUNDARY WIND-MIST VEIL ===================== */
  function makeBoundaryVeil(index, bounds, uniforms) {
    const group = new T.Group();
    group.name = 'boundary-wind-veil';
    const veilMat = new T.ShaderMaterial({
      transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, toneMapped: false,
      uniforms: {
        uTime: uniforms.uTime,
        uPlayerPos: uniforms.uPlayerPos,
        uTint: { value: new T.Color(definitions[index].color) }
      },
      vertexShader: 'varying vec2 vUv;varying vec3 vWorld;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader: `varying vec2 vUv;varying vec3 vWorld;uniform float uTime;uniform vec3 uPlayerPos,uTint;
        void main(){
          float dist=length(vWorld.xz-uPlayerPos.xz);
          float proximity=1.-smoothstep(1.2,5.8,dist);
          if(proximity<.01)discard;
          float hFade=smoothstep(0.,.22,vUv.y)*(1.-smoothstep(.45,1.,vUv.y));
          float shimmer=.55+.45*sin(vUv.x*42.+uTime*1.8)*cos(vUv.y*12.-uTime*.9);
          gl_FragColor=vec4(uTint*1.2+vec3(.2),proximity*hFade*shimmer*.32);
        }`
    });
    const w = bounds.maxX - bounds.minX, d = bounds.maxZ - bounds.minZ;
    const cx = (bounds.minX + bounds.maxX) * 0.5, cz = (bounds.minZ + bounds.maxZ) * 0.5;
    const h = 4.2;
    const walls = [
      [w, cx, bounds.minZ, 0],
      [w, cx, bounds.maxZ, PI],
      [d, bounds.minX, cz, PI / 2],
      [d, bounds.maxX, cz, -PI / 2]
    ];
    for (const [len, wx, wz, ry] of walls) {
      const m = new T.Mesh(new T.PlaneGeometry(len, h, 24, 1), veilMat);
      m.position.set(wx, surfaceHeight(index, wx, wz) + h * 0.45, wz);
      m.rotation.y = ry;
      group.add(m);
    }
    return group;
  }

  const particleModes = { rain: 0, storm: 1, snow: 2, petal: 3, pollen: 4, seed: 5, leaf: 6, sand: 7, spray: 8, up: 9, vortex: 10 };
  const weatherFragment = `uniform float uMode,uTime;uniform vec3 uTint;varying float vSeed,vAlpha,vSpin;varying vec2 vRainDirection;
    void main(){vec2 p=gl_PointCoord-.5;float a=0.;vec3 tint=uTint;
    if(uMode<1.5){if(uMode>.5)p=vec2(dot(p,vec2(vRainDirection.y,-vRainDirection.x)),dot(p,vRainDirection));a=exp(-pow(p.x*30.,2.))*smoothstep(.5,.18,abs(p.y));}
    else if(uMode==2.){float d=length(p);a=smoothstep(.5,.04,d);}
    else if(uMode==3.||uMode==6.){float c=cos(vSpin),s=sin(vSpin);p=mat2(c,-s,s,c)*p;p.x/=max(.22,abs(cos(vSpin*.7)));float angle=atan(p.y,p.x);float d=length(p);float r=uMode==6.?(.30+.12*cos(angle*5.)):.34;a=smoothstep(r,r-.045,d);tint*=.82+.18*vSeed;}
    else if(uMode==5.){vec2 q=p-vec2(0.,-.12);float d=length(q);float rays=pow(abs(cos(atan(q.y,q.x)*11.)),14.);a=smoothstep(.36,.1,d)*(.24+rays*.7);a+=exp(-pow((p.x-p.y*.25)*38.,2.))*step(-.02,p.y)*.7;}
    else{a=pow(max(0.,1.-length(p)*2.),2.);}
    if(a<.015)discard;gl_FragColor=vec4(tint,a*vAlpha);
    #include <colorspace_fragment>}`;

  function makeRings(scene, uniforms) {
    const n = 32, centers = new Float32Array(n * 3), phases = new Float32Array(n), amplitude = new Float32Array(n);
    for (let i = 0; i < n; i++) { centers.set([0, 0, -50], i * 3); phases[i] = -100; amplitude[i] = 0; }
    const plane = new T.PlaneGeometry(1, 1), geo = new T.InstancedBufferGeometry();
    geo.index = plane.index; geo.attributes.position = plane.attributes.position; geo.attributes.uv = plane.attributes.uv;
    geo.setAttribute('aCenter', new T.InstancedBufferAttribute(centers, 3));
    geo.setAttribute('aStart', new T.InstancedBufferAttribute(phases, 1));
    geo.setAttribute('aStrength', new T.InstancedBufferAttribute(amplitude, 1));
    geo.instanceCount = n;
    const mat = new T.ShaderMaterial({
      uniforms, transparent: true, depthWrite: false, toneMapped: false, blending: T.AdditiveBlending,
      vertexShader: `attribute vec3 aCenter;attribute float aStart,aStrength;uniform float uTime;varying vec2 vUv;varying float vAge,vStrength;
        void main(){float age=uTime-aStart;float size=age*2.8+.12;vec3 p=aCenter+vec3(position.x*size,0.,position.y*size);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);vUv=uv;vAge=age;vStrength=aStrength;}`,
      fragmentShader: `varying vec2 vUv;varying float vAge,vStrength;void main(){float d=length(vUv-.5)*2.;float ring=exp(-pow((d-.68)*32.,2.))*.65+exp(-pow((d-.9)*38.,2.))*.3;float fade=exp(-vAge*1.2)*smoothstep(0.,.15,vAge)*step(vAge,4.);gl_FragColor=vec4(.8,.92,1.,ring*fade*vStrength);}`
    });
    const object = new T.Mesh(geo, mat); object.frustumCulled = false; object.renderOrder = 4; scene.add(object);
    let cursor = 0;
    return {
      object,
      emit(x, y, z, time, strength = .6) {
        centers.set([x, y, z], cursor * 3); phases[cursor] = time; amplitude[cursor] = strength;
        for (const k of ['aCenter', 'aStart', 'aStrength']) geo.attributes[k].needsUpdate = true;
        cursor = (cursor + 1) % n;
      }
    };
  }

  function makeMist(scene, uniforms, index) {
    const layers = [];
    for (let i = 0; i < 3; i++) {
      const mat = new T.ShaderMaterial({
        uniforms: { uTime: uniforms.uTime, uIndex: { value: i }, uFade: { value: 1 }, uColor: { value: new T.Color(index === 7 ? '#a9a4d5' : '#e8e2d2') } },
        transparent: true, depthWrite: false, toneMapped: false,
        vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `varying vec2 vUv;uniform float uTime,uIndex,uFade;uniform vec3 uColor;void main(){float center=.49+sin(vUv.x*8.+uTime*.12+uIndex)*.15;float a=exp(-pow((vUv.y-center)*8.,2.))*(.5+.5*sin(vUv.x*9.-uTime*.15+uIndex));gl_FragColor=vec4(uColor,a*.032*uFade);}`
      });
      const fog = new T.Mesh(new T.PlaneGeometry(32, 3.0), mat);
      fog.position.set(0, index === 9 ? -2.4 : -1.5, -1 + i * .8); fog.renderOrder = 2; scene.add(fog); layers.push(fog);
    }
    return layers;
  }

  function makeDew(scene) {
    const group = new T.Group(); group.name = 'sliding-dewdrops'; scene.add(group);
    const mat = new T.MeshBasicMaterial({ color: '#e7faff', transparent: true, opacity: .66 });
    for (let i = 0; i < 9; i++) {
      const bead = new T.Mesh(new T.SphereGeometry(.035 + i * .002, 8, 6), mat);
      bead.position.set(-10.5 + i * .23, -4. + i * .24, 7 + i * .1); group.add(bead);
    }
    return group;
  }

  function makeLightning(scene, uniforms) {
    const group = new T.Group(); group.name = 'branching-lightning'; scene.add(group);
    const mat = new T.LineBasicMaterial({ color: '#e8eaff', transparent: true, opacity: 0 });
    const main = [new T.Vector3(7, 5, -2), new T.Vector3(6.5, 4, -1.8), new T.Vector3(7.3, 3.2, -1.7), new T.Vector3(6.6, 2, -1.5), new T.Vector3(7.1, .8, -1.3)];
    const paths = [main];
    group.add(new T.Line(new T.BufferGeometry().setFromPoints(main), mat));
    for (let i = 1; i < 4; i++) {
      const p = main[i], q = p.clone().add(new T.Vector3(1.3, -.4, 0)), r = q.clone().add(new T.Vector3(.8, -1.1, 0));
      group.add(new T.Line(new T.BufferGeometry().setFromPoints([p, q, r]), mat));
      paths.push([p, q, r]);
    }
    const positions = [], seeds = [];
    for (const path of paths) for (let i = 1; i < path.length; i++) for (let j = 0; j < 18; j++) {
      const n = seeds.length, p = path[i - 1].clone().lerp(path[i], j / 18);
      p.x += (random(n + 911) - .5) * .18; p.y += (random(n + 912) - .5) * .12; p.z += (random(n + 913) - .5) * .16;
      positions.push(...p.toArray()); seeds.push(random(n + 914));
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('aSeed', new T.Float32BufferAttribute(seeds, 1));
    const glow = { uTime: uniforms.uTime, uSpark: { value: 0 } };
    const material = new T.ShaderMaterial({
      uniforms: glow, transparent: true, depthWrite: false, toneMapped: false, blending: T.AdditiveBlending,
      vertexShader: `attribute float aSeed;uniform float uTime,uSpark;varying float vGlow;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=(2.5+aSeed*3.5)*(1.+uSpark*1.8)*clamp(130./-p.z,.6,1.8);vGlow=.12+.10*sin(uTime*.8+aSeed*30.)+uSpark*(.45+.55*pow(.5+.5*sin(uTime*8.+aSeed*60.),3.));}`,
      fragmentShader: `varying float vGlow;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;gl_FragColor=vec4(vec3(.76,.83,1.)*(1.+vGlow),pow(1.-r,1.4)*vGlow);}`
    });
    const particles = new T.Points(geometry, material);
    particles.name = 'touchable-lightning-particles'; particles.frustumCulled = false; group.add(particles);
    let hovered = false, lastTrigger = -100, activations = 0;
    const position = geometry.attributes.position, projected = new T.Vector3(), point = new T.Vector3(), closest = new T.Vector3();
    return {
      group, material: mat, glow, lastTrigger: () => lastTrigger,
      touch(ndc, camera, time) {
        group.updateMatrixWorld(true); let nearest = (36 / innerHeight) ** 2, found = false;
        for (let i = 0; i < position.count; i++) {
          point.fromBufferAttribute(position, i).applyMatrix4(group.matrixWorld); projected.copy(point).project(camera);
          if (projected.z < -1 || projected.z > 1) continue;
          const distance = ((projected.x - ndc.x) * camera.aspect) ** 2 + (projected.y - ndc.y) ** 2;
          if (distance < nearest) { nearest = distance; closest.copy(point); found = true; }
        }
        if (found) {
          const direction = closest.clone().sub(camera.position).normalize(), blocked = traceSurface(7, camera.position, direction);
          if (blocked && blocked.distanceTo(camera.position) < closest.distanceTo(camera.position) - 1) found = false;
        }
        const triggered = found && !hovered && time - lastTrigger > 2.8; hovered = found;
        if (triggered) { lastTrigger = time; activations++; }
        return found ? { surface: 'lightning', lightning: triggered, ripple: false, depth: closest.distanceTo(camera.position) } : null;
      },
      leave() { hovered = false; },
      stats(camera) {
        const targets = []; group.updateMatrixWorld(true);
        if (camera) for (let i = 9; i < position.count; i += 18) {
          projected.fromBufferAttribute(position, i).applyMatrix4(group.matrixWorld).project(camera);
          if (projected.z > -1 && projected.z < 1) targets.push([(projected.x * .5 + .5) * innerWidth, (-projected.y * .5 + .5) * innerHeight]);
        }
        return { particles: position.count, hovered, activations, sparkle: glow.uSpark.value, opacity: mat.opacity, targets };
      }
    };
  }

  function weatherParticles(index, uniforms) {
    const def = definitions[index], mode = particleModes[def.particle];
    const counts = [2800, 3200, 2400, 1150, 1450, 1150, 1100, 2100, 1550, 1850, 1800], n = counts[mode];
    const positions = new Float32Array(n * 3), seeds = new Float32Array(n), ground = new Float32Array(n);
    const nNear = Math.floor(n * 0.40), nMid = Math.floor(n * 0.75);
    for (let i = 0; i < n; i++) {
      let x, z, hSpan;
      if (i < nNear) {
        // 40% Foreground tier right in front of & around the first-person player!
        x = (random(i * 3 + 11) - .5) * 68;
        z = 42 - random(i * 3 + 57) * 40; // z in [2, 42]
        hSpan = 10.5;
      } else if (i < nMid) {
        // 35% Midground tier weaving through meadow, water & hills
        x = (random(i * 3 + 11) - .5) * 116;
        z = 12 - random(i * 3 + 57) * 60; // z in [-48, 12]
        hSpan = 18.0;
      } else {
        // 25% Deep background tier toward distant peaks & horizon
        x = (random(i * 3 + 11) - .5) * 164;
        z = -36 - random(i * 3 + 57) * 106; // z in [-142, -36]
        hSpan = 28.0;
      }
      const y = surfaceHeight(index, x, z);
      positions.set([x, y + 0.4 + random(i * 3 + 20) * hSpan, z], i * 3);
      seeds[i] = random(i + 77);
      ground[i] = y;
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(positions, 3));
    g.setAttribute('aSeed', new T.BufferAttribute(seeds, 1));
    g.setAttribute('aGround', new T.BufferAttribute(ground, 1));
    const u = { ...uniforms, uMode: { value: mode }, uTint: { value: new T.Color(mode === 3 ? '#ffc28d' : mode === 6 ? '#ffa466' : mode === 7 ? '#ffe1a1' : index === 11 ? '#c8b8f5' : '#f3efda') }, uPixel: { value: 1 } };
    const m = new T.ShaderMaterial({
      uniforms: u, transparent: true, depthWrite: false, toneMapped: false,
      blending: [0, 1, 2, 4, 5, 7, 8, 9, 10].includes(mode) ? T.AdditiveBlending : T.NormalBlending,
      vertexShader: `attribute float aSeed,aGround;uniform float uTime,uMode,uPixel,uHover,uMotion;uniform vec3 uPointer;uniform vec4 uPulse;varying float vSeed,vAlpha,vSpin;varying vec2 vRainDirection;
        void main(){float t=uTime,seed=aSeed;vec3 p=position;float speed=1.+seed*1.2;vAlpha=.58;float size=3.2;vRainDirection=vec2(0.,1.);
          if(uMode<1.5){float fall=mod(position.y-t*(5.+speed),28.);p.y=aGround+fall;p.x=position.x+(uMode>.5?fall*.30:sin(t*.2+seed*50.)*.15);size=10.+seed*9.;vAlpha=.32;}
          else if(uMode==2.){p.y=aGround+mod(position.y-t*(.7+seed),29.);p.x=position.x+sin(t*.2+seed*40.)*2.2;p.z+=cos(t*.22+seed*31.)*1.2;size=3.5+seed*8.5;vAlpha=.82;}
          else if(uMode==3.){p.x=mod(position.x+t*(1.+seed)+70.,140.)-70.;p.y=aGround+.6+fract(seed*13.)*8.5+sin(t*.6+seed*19.)*1.2;p.z+=sin(t*.35+seed*31.)*1.6;size=7.+seed*12.;vAlpha=.84;}
          else if(uMode==4.){p.x+=sin(t*.3+seed*44.)*1.6;p.y+=cos(t*.4+seed*33.)*.75;p.z+=sin(t*.26+seed*29.)*1.3;size=2.5+seed*3.8;vAlpha=.48;}
          else if(uMode==5.){p.x=mod(position.x+t*(.6+seed*.7)+70.,140.)-70.;p.y=aGround+1.2+sin(t*.3+seed*37.)*2.2+fract(seed*17.)*8.;p.z+=cos(t*.3+seed*23.)*1.5;size=9.+seed*13.;vAlpha=.82;}
          else if(uMode==6.){float f=fract(t*(.025+seed*.015)+seed),fall=min(f/.73,1.);p.y=aGround+10.-fall*9.8;if(f>.73)p.y+=sin(t*.8+seed*17.)*.04;p.x=position.x+sin(t*.6+seed*20.)*1.8;p.z+=cos(t*.45+seed*19.)*1.1;size=11.+seed*15.;vAlpha=.9*smoothstep(1.,.92,f);}
          else if(uMode==7.){p.x=mod(position.x+t*(1.8+seed*2.)+70.,140.)-70.;p.y=aGround+.25+fract(seed*11.)*2.2+sin(t*.9+seed*40.)*.35;p.z+=sin(t*.4+seed*29.)*1.0;size=2.4+seed*3.6;vAlpha=.46;}
          else if(uMode==8.){float f=fract(t*(.35+seed*.3)+seed);p.x=position.x*.85;p.y=aGround+.15+sin(f*3.14159)*(seed*2.2+.4);size=2.6+seed*4.5;vAlpha=(1.-f)*.68;}
          else if(uMode==9.){float f=fract(t*(.06+seed*.04)+seed);float isFg=step(0.0,position.z);p.y=aGround+.15+f*mix(30.,11.,isFg);p.x=mix(position.x*.40*(1.-f*.88),position.x,isFg)+sin(f*6.+seed*12.)*(1.-f*.5);p.z=mix(-14.+(position.z+14.)*.40,position.z+cos(f*4.+seed*19.)*1.2,isFg);size=3.2+seed*6.2;vAlpha=sin(f*3.14159)*.72;}
          else{float isFg=step(0.0,position.z);float side=step(.5,seed),a=t*mix(.12,-.12,side)+seed*60.,r=3.+fract(seed*11.)*16.;vec3 bayP=vec3(mix(-24.,24.,side)+cos(a)*r,.16+sin(a)*.08,-16.+sin(a)*r*1.5);vec3 fgP=vec3(position.x+sin(t*.35+seed*37.)*2.2,aGround+.5+fract(seed*13.)*7.5+cos(t*.45+seed*29.)*.8,position.z+cos(t*.32+seed*41.)*2.0);p=mix(bayP,fgP,isFg);size=3.4+fract(seed*13.)*7.0;vAlpha=.68;}
          vec3 away=p-uPointer;float push=exp(-dot(away,away)*.075)*uHover;p+=normalize(away+vec3(.001))*push*1.25;
          float age=uTime-uPulse.w,ring=exp(-pow((length(p-uPulse.xyz)-age*5.5)*1.2,2.))*exp(-max(0.,age));p.y+=ring*.8;p.x+=sin(seed*60.+t)*uMotion*.12;
          vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
          if(uMode>.5&&uMode<1.5){
            vec4 nextClip=projectionMatrix*(mv+modelViewMatrix*vec4(-.30,-1.,0.,0.));
            vec2 direction=nextClip.xy/nextClip.w-gl_Position.xy/gl_Position.w;
            direction.x*=projectionMatrix[1][1]/projectionMatrix[0][0];
            vRainDirection=normalize(vec2(direction.x,-direction.y));
          }
          gl_PointSize=clamp(size*23./max(1.8,-mv.z)*uPixel,1.2,44.);vAlpha*=smoothstep(.45,2.1,-mv.z);vSeed=seed;vSpin=t*(.4+seed)+seed*60.;}`,
      fragmentShader: weatherFragment
    });
    const points = new T.Points(g, m); points.frustumCulled = false; points.name = 'weather-' + def.particle; points.renderOrder = 3;
    return points;
  }

  /* ===================== MULTI-DEPTH PAINTERLY LUMINOUS AIR MOTES (FLASHLIGHT-RESPONSIVE) ===================== */
  function makeDepthMotes(index, source, uniforms) {
    const n = 1400, nFg = Math.floor(n * 0.45), nMid = Math.floor(n * 0.80);
    const positions = new Float32Array(n * 3), colors = new Float32Array(n * 3), seeds = new Float32Array(n);
    const palA = new T.Color(definitions[index].color);
    const palB = source.landAccent.clone().lerp(new T.Color('#fff5de'), 0.35);
    const palC = source.cloudWarm.clone().lerp(new T.Color('#ffffff'), 0.25);
    const tmp = new T.Color();

    for (let i = 0; i < n; i++) {
      let x, z, hMin, hMax;
      if (i < nFg) {
        x = (random(i * 5 + index * 31 + 1) - 0.5) * 58;
        z = 40 - random(i * 5 + index * 31 + 2) * 36; // Foreground [4, 40]
        hMin = 0.45; hMax = 7.6;
      } else if (i < nMid) {
        x = (random(i * 5 + index * 31 + 1) - 0.5) * 108;
        z = 14 - random(i * 5 + index * 31 + 2) * 60; // Midground [-46, 14]
        hMin = 0.8; hMax = 15.5;
      } else {
        x = (random(i * 5 + index * 31 + 1) - 0.5) * 152;
        z = -30 - random(i * 5 + index * 31 + 2) * 85; // Background [-115, -30]
        hMin = 2.0; hMax = 24.0;
      }
      const y = surfaceHeight(index, x, z) + hMin + random(i * 5 + index * 31 + 3) * (hMax - hMin);
      positions.set([x, y, z], i * 3);
      const s = random(i * 7 + index * 19 + 4);
      seeds[i] = s;
      tmp.copy(s < 0.38 ? palA : (s < 0.72 ? palB : palC));
      tmp.multiplyScalar(0.85 + random(i * 11 + 5) * 0.35);
      colors.set(tmp.toArray(), i * 3);
    }

    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(positions, 3));
    geo.setAttribute('aColor', new T.BufferAttribute(colors, 3));
    geo.setAttribute('aSeed', new T.BufferAttribute(seeds, 1));

    const mat = new T.ShaderMaterial({
      uniforms,
      transparent: true, depthWrite: false, toneMapped: false, blending: T.AdditiveBlending,
      vertexShader: `
        attribute vec3 aColor; attribute float aSeed;
        uniform float uTime, uHover, uFlashStr;
        uniform vec3 uPointer, uFlashPos, uFlashDir;
        uniform vec4 uPulse;
        varying vec3 vColor; varying float vAlpha;
        void main(){
          float t = uTime; float s = aSeed;
          vec3 p = position;
          p.x += sin(t * (0.28 + s * 0.35) + s * 47.0) * (0.9 + s * 1.4);
          p.y += cos(t * (0.24 + s * 0.32) + s * 31.0) * (0.55 + s * 0.85);
          p.z += sin(t * (0.22 + s * 0.28) + s * 61.0) * (0.9 + s * 1.3);

          vec3 away = p - uPointer;
          float push = exp(-dot(away, away) * 0.08) * uHover;
          p += normalize(away + vec3(0.001)) * push * 1.05;
          float age = uTime - uPulse.w;
          float ring = exp(-pow((length(p - uPulse.xyz) - age * 5.5) * 1.2, 2.0)) * exp(-max(0.0, age)) * step(0.0, age);
          p.y += ring * 0.9;

          // Flashlight beam scintillation when motes drift through the player's cone of light!
          vec3 toMote = p - uFlashPos;
          float fDist = length(toMote);
          float inBeam = smoothstep(0.88, 0.975, dot(normalize(toMote), normalize(uFlashDir))) * exp(-fDist * 0.032) * uFlashStr;

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float twinkle = 0.52 + 0.48 * sin(t * (0.9 + s * 1.8) + s * 83.0);
          float baseSize = (3.0 + s * 6.5) * (1.0 + inBeam * 0.55);
          gl_PointSize = clamp(baseSize * 20.0 / max(1.6, -mv.z), 1.5, 28.0);
          float nearFade = smoothstep(0.6, 2.6, -mv.z);
          float farFade = 1.0 - smoothstep(85.0, 145.0, -mv.z);
          vColor = mix(aColor, vec3(1.0, 0.95, 0.82), inBeam * 0.45);
          vAlpha = (0.30 + 0.36 * twinkle + inBeam * 0.45) * nearFade * farFade;
        }`,
      fragmentShader: `
        varying vec3 vColor; varying float vAlpha;
        void main(){
          float d = length(gl_PointCoord - 0.5) * 2.0;
          if(d > 1.0) discard;
          float core = pow(1.0 - d, 2.2);
          float halo = exp(-d * d * 2.8) * 0.52;
          gl_FragColor = vec4(vColor, (core + halo) * vAlpha);
          #include <colorspace_fragment>
        }`
    });
    const motes = new T.Points(geo, mat);
    motes.name = 'depth-luminous-motes';
    motes.frustumCulled = false;
    motes.renderOrder = 4;
    return motes;
  }

  function makeNightStars(index, source, uniforms, daylight) {
    const frontCount = [150, 45, 100, 190, 125, 100, 125, 22, 100, 110, 175, 320][index];
    const domeCount = Math.max(140, Math.round(frontCount * 1.4));
    const positions = [], seeds = [], tints = [], direction = new T.Vector3();

    for (let i = 0; i < frontCount * 8 && seeds.length < frontCount; i++) {
      const u = .035 + random(i + index * 1913) * .93, v = .025 + random(i + index * 1357 + 131) * Math.min(.55, definitions[index].horizon - .06);
      const k = Math.floor(v * source.data.rows) * source.data.cols + Math.floor(u * source.data.cols);
      if (source.kinds[k] !== 0) continue;
      direction.set(u * 2 - 1, 1 - v * 2, .5).unproject(source.camera).sub(source.camera.position).normalize();
      const p = source.camera.position.clone().addScaledVector(direction, 143 + random(i + 62) * 9);
      positions.push(...p.toArray()); seeds.push(random(i + 315));
      tints.push(...new T.Color(i % 5 === 0 ? '#ffd9aa' : i % 3 === 0 ? '#c7c0ff' : '#d5edff').toArray());
    }
    for (let i = 0; i < domeCount; i++) {
      const az = random(i * 7 + index * 541) * PI * 2;
      const elev = 0.14 + Math.pow(random(i * 7 + 3 + index * 541), 0.72) * 1.28;
      const r = 215 + random(i * 7 + 5) * 18;
      positions.push(Math.cos(az) * Math.cos(elev) * r, Math.sin(elev) * r, Math.sin(az) * Math.cos(elev) * r - 10);
      seeds.push(random(i + 911));
      tints.push(...new T.Color(i % 5 === 0 ? '#ffd9aa' : i % 3 === 0 ? '#c7c0ff' : '#d5edff').toArray());
    }

    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('aSeed', new T.Float32BufferAttribute(seeds, 1));
    geometry.setAttribute('aTint', new T.Float32BufferAttribute(tints, 3));
    const mask = daylight || { uDayCenter: { value: new T.Vector2(.5, .52) }, uDayViewport: { value: new T.Vector2(1, 1) }, uDayRadius: { value: .30 }, uDayStrength: { value: 0 } };
    const material = new T.ShaderMaterial({
      uniforms: { ...mask, uTime: uniforms.uTime },
      transparent: true, depthWrite: false, toneMapped: false, blending: T.AdditiveBlending,
      vertexShader: `attribute float aSeed;attribute vec3 aTint;uniform float uTime;varying float vTwinkle;varying vec3 vTint;
        void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=(1.4+aSeed*2.4)*clamp(145./max(10.,-mv.z),.7,1.65);vTwinkle=.55+.45*pow(.5+.5*sin(uTime*(.23+aSeed*.32)+aSeed*89.),2.);vTint=aTint;}`,
      fragmentShader: `varying float vTwinkle;varying vec3 vTint;${CloudOptics.daylightGLSL}
        void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float night=1.-cloudDayAmount(gl_FragCoord.xy/uDayViewport);float alpha=pow(1.-d,1.7)*vTwinkle*night*night;gl_FragColor=vec4(vTint*3.2,alpha);}`
    });
    const stars = new T.Points(geometry, material);
    stars.name = 'depth-occluded-night-stars'; stars.renderOrder = 2; stars.frustumCulled = false;
    return stars;
  }

  function create(index, options = {}) {
    if (!Number.isInteger(index) || index < 0 || index >= 12) throw new RangeError('Unknown zodiac');
    const def = definitions[index], cfg = sceneConfigs[index], source = sourceSpace(index);
    const scene = new T.Scene();
    const skyColor = source.sample(.5, .08);
    scene.background = skyColor;

    const spawnX = cfg.spawn[0], spawnZ = cfg.spawn[1];
    const spawnY = surfaceHeight(index, spawnX, spawnZ) + 1.95;

    const uniforms = {
      uTime: { value: 0 }, uTheme: { value: index }, uReveal: { value: 0 },
      uHover: { value: 0 }, uZoom: { value: 0 }, uMotion: { value: 0 },
      uMouse: { value: new T.Vector2(.5, .5) }, uPointer: { value: new T.Vector3(0, -100, 0) },
      uPulse: { value: new T.Vector4(0, -100, 0, -100) }, uSkyColor: { value: skyColor }, uFlash: { value: 0 },
      uPlayerPos: { value: new T.Vector3(spawnX, spawnY, spawnZ) },
      uFlashPos: { value: new T.Vector3(spawnX, spawnY, spawnZ) },
      uFlashDir: { value: new T.Vector3(0, 0, -1) },
      uFlashStr: { value: 1 }
    };

    const hemiLight = new T.HemisphereLight(skyColor.clone().lerp(new T.Color('#ffffff'), 0.45), source.landTint.clone().multiplyScalar(0.65), 1.50);
    const dirLight = new T.DirectionalLight('#fff2d6', 1.05);
    dirLight.position.set(cfg.sun[0] * 60, cfg.sun[1] * 60, cfg.sun[2] * 60);
    const spotLight = new T.SpotLight('#fff4d4', 2.8, 52, PI * 0.24, 0.72, 1.0);
    spotLight.position.set(spawnX, spawnY, spawnZ);
    spotLight.target.position.set(spawnX, spawnY - 0.5, spawnZ - 12);
    scene.add(hemiLight, dirLight, spotLight, spotLight.target);

    function isDry(x, z) {
      return !wetScenes.includes(index) || terrainHeight(index, x, z) >= 0.08;
    }

    function findDryPoint(nearX, nearZ) {
      const b = cfg.bounds;
      const cx = clamp(nearX, b.minX + 1.5, b.maxX - 1.5), cz = clamp(nearZ, b.minZ + 1.5, b.maxZ - 1.5);
      if (isDry(cx, cz)) return { x: cx, z: cz };
      for (let r = 1.5; r <= 20; r += 1.5) {
        for (let a = 0; a < 12; a++) {
          const tx = clamp(cx + Math.cos(a * PI / 6) * r, b.minX + 1.5, b.maxX - 1.5);
          const tz = clamp(cz + Math.sin(a * PI / 6) * r, b.minZ + 1.5, b.maxZ - 1.5);
          if (isDry(tx, tz)) return { x: tx, z: tz };
        }
      }
      return { x: spawnX, z: spawnZ };
    }

    const skyDome = makeSkyDome(index, source, uniforms); scene.add(skyDome);
    const clouds3D = make3DClouds(index, source); scene.add(clouds3D);
    const terrain = makeTerrain(index, uniforms, source); terrain.forEach(o => scene.add(o));
    const brushes = makeBrushes(index, uniforms, source); scene.add(brushes);
    const cottage = window.ZodiacCottages ? ZodiacCottages.create(index, {
      scene, bounds: cfg.bounds, spawn: cfg.spawn,
      sampleHeight: (x, z) => surfaceHeight(index, x, z),
      isDry, findDryPoint
    }) : null;
    const heroCumulus = cottage ? (() => {
      // Monumental Miyazaki-style towering cumulus cloud backdrop rising behind the zodiac townhouse!
      const cloudGroup = new T.Group();
      cloudGroup.name = 'hero-cumulus-backdrop';
      const dist = 54;
      const bx = cottage.position.x - Math.sin(cottage.rotY) * dist;
      const bz = cottage.position.z - Math.cos(cottage.rotY) * dist;
      cloudGroup.position.set(bx, 11.5, bz);
      cloudGroup.rotation.y = cottage.rotY;

      const puffGeo = new T.SphereGeometry(1, 16, 12);
      const puffMat = new T.ShaderMaterial({
        uniforms: {
          uTime: uniforms.uTime,
          uTop: { value: source.cloudWarm.clone().lerp(new T.Color('#fff9ed'), 0.55) },
          uShadow: { value: source.skyAccentB.clone().lerp(new T.Color('#8ea2c4'), 0.42) },
          uRim: { value: new T.Color('#fff4d8') }
        },
        transparent: true, depthWrite: false,
        vertexShader: `
          uniform float uTime;
          varying vec3 vNormalW, vViewDir;
          void main(){
            vec3 p = position;
            p.x += sin(uTime * 0.22 + position.y * 2.0) * 0.04;
            vec4 wp = modelMatrix * vec4(p, 1.0);
            vNormalW = normalize(mat3(modelMatrix) * normal);
            vViewDir = normalize(cameraPosition - wp.xyz);
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform vec3 uTop, uShadow, uRim;
          varying vec3 vNormalW, vViewDir;
          void main(){
            float up = smoothstep(-0.35, 0.72, vNormalW.y * 0.85 + vNormalW.x * 0.25);
            vec3 col = mix(uShadow, uTop, up);
            float rim = pow(max(0.0, 1.0 - abs(dot(normalize(vNormalW), normalize(vViewDir)))), 2.2);
            col += uRim * rim * 0.24 * up;
            float alpha = smoothstep(0.02, 0.55, abs(dot(normalize(vNormalW), normalize(vViewDir)))) * 0.90;
            gl_FragColor = vec4(col, alpha);
            #include <colorspace_fragment>
          }
        `
      });
      // Sculpted billowing towering cumulus silhouette (wide base, soaring central dome, side billows)
      const puffs = [
        [0, 14.5, 0, 11.5], [-4.5, 11.2, 1.2, 9.2], [5.2, 10.6, -0.8, 8.8],
        [0.8, 22.8, -1.0, 9.4], [-3.2, 18.8, 0.6, 8.4], [4.5, 18.0, 0.4, 7.8],
        [-10.5, 7.2, 1.5, 8.2], [11.2, 6.8, 1.0, 8.4], [-16.2, 3.8, 2.0, 6.8], [16.8, 3.4, 1.8, 6.5],
        [-7.2, 4.2, 2.2, 7.6], [7.8, 4.0, 2.0, 7.8], [0, 5.2, 2.4, 9.6],
        [-1.8, 28.2, -1.6, 6.8], [2.4, 26.5, -1.2, 6.2], [-6.8, 15.2, 0.8, 6.8], [7.6, 14.2, 0.6, 6.6],
        [-12.5, 10.5, 1.2, 5.8], [13.0, 9.8, 1.0, 5.6], [-20.5, 2.2, 2.4, 5.2], [21.0, 1.8, 2.2, 5.0],
        [-5.2, 8.5, 3.2, 6.2], [5.4, 8.2, 3.0, 6.0], [0.2, 11.5, 3.6, 7.2]
      ];
      puffs.forEach(([px, py, pz, r], idx) => {
        const m = new T.Mesh(puffGeo, puffMat);
        m.position.set(px, py, pz);
        m.scale.set(r * (1.0 + (idx % 3) * 0.08), r * 0.92, r * 0.78);
        m.renderOrder = 1;
        cloudGroup.add(m);
      });
      scene.add(cloudGroup);
      return cloudGroup;
    })() : null;
    const flora = window.ZodiacFlora ? ZodiacFlora.create(index, {
      uniforms, source, cfg, cottage, terrainHeight, surfaceHeight, wetScenes
    }) : null;
    const plants = flora ? flora.plantsGroup : makePlants(index, uniforms, source, cottage); scene.add(plants);
    const landmarks = flora ? flora.landmarksGroup : makeLandmarks(index, cfg, source, cottage); scene.add(landmarks);
    const boundaryVeil = makeBoundaryVeil(index, cfg.bounds, uniforms); scene.add(boundaryVeil);
    const weather = weatherParticles(index, uniforms); scene.add(weather);
    const rings = makeRings(scene, uniforms); let lastRing = 0;

    const mist = [1, 5, 7, 9].includes(index) ? makeMist(scene, uniforms, index) : [];
    mist.forEach((o, i) => { o.scale.set(5, 2, 1); o.position.set(0, 1.4, -35 - i * 32); });
    const dew = [1, 5].includes(index) ? makeDew(scene) : null;
    if (dew) dew.children.forEach((o, i) => { const x = -18 + i * .55, z = 10 - i * 2; o.userData.base = surfaceHeight(index, x, z) + .7; o.position.set(x, o.userData.base, z); });
    const lightning = index === 7 ? makeLightning(scene, uniforms) : null;
    if (lightning) { lightning.group.position.set(8, 13, -95); lightning.group.scale.setScalar(3); }
    let curtain = null;
    if (index === 8) {
      curtain = weatherParticles(7, uniforms); curtain.scale.set(.35, .6, .3); curtain.position.set(-38, 1, -85);
      curtain.material.uniforms.uTint.value.set('#d4ddff'); scene.add(curtain);
    }
    const nightStars = makeNightStars(index, source, uniforms, options.daylight); scene.add(nightStars);
    const depthMotes = makeDepthMotes(index, source, uniforms); scene.add(depthMotes);

    const isCreatureDry = (x, z) => isDry(x, z) && !(cottage && cottage.excludesPoint(x, z, 1.6));
    function findCreatureDryPoint(nearX, nearZ) {
      const b = cfg.bounds;
      const cx = clamp(nearX, b.minX + 1.5, b.maxX - 1.5), cz = clamp(nearZ, b.minZ + 1.5, b.maxZ - 1.5);
      if (isCreatureDry(cx, cz)) return { x: cx, z: cz };
      for (let r = 1.8; r <= 24; r += 1.8) {
        for (let a = 0; a < 12; a++) {
          const tx = clamp(cx + Math.cos(a * PI / 6) * r, b.minX + 1.5, b.maxX - 1.5);
          const tz = clamp(cz + Math.sin(a * PI / 6) * r, b.minZ + 1.5, b.maxZ - 1.5);
          if (isCreatureDry(tx, tz)) return { x: tx, z: tz };
        }
      }
      return { x: spawnX, z: spawnZ };
    }

    const creatures = window.ZodiacCreatures ? ZodiacCreatures.create(index, {
      scene, bounds: cfg.bounds, spawn: cfg.spawn,
      sampleHeight: (x, z) => surfaceHeight(index, x, z),
      isDry: isCreatureDry, findDryPoint: findCreatureDryPoint, onInteract: options.onCreatureEvent
    }) : null;

    const player = {
      pos: new T.Vector3(spawnX, spawnY, spawnZ),
      vel: new T.Vector3(),
      yaw: 0, pitch: clamp(source.pitch * 0.55, -0.25, 0.25),
      targetYaw: 0, targetPitch: clamp(source.pitch * 0.55, -0.25, 0.25),
      walkPhase: 0, walkSpeed: 0, lastStepSin: 0,
      atBoundary: false, lastBoundaryNotice: -10
    };

    const targetPointer = new T.Vector3(0, -100, 0);
    const touchUniform = new T.Vector2(.5, .5);
    const ray = new T.Raycaster(), flashRay = new T.Raycaster();
    const flashTarget = new T.Vector3(spawnX, spawnY - 0.5, spawnZ - 16);
    const playerForward = new T.Vector3(0, 0, -1);
    const euler = new T.Euler(0, 0, 0, 'YXZ'), rightVec = new T.Vector3();

    let pointerHits = 0, clicks = 0, liveCamera = null, flashStrength = 1;
    let interiorWarmth = 0, wasInsideCottage = false;
    const initialCamera = player.pos.clone();

    function groundHeightAt(x, z) {
      const baseH = surfaceHeight(index, x, z);
      if (!cottage) return baseH;
      const fh = cottage.getFloorHeight(x, z);
      return fh ? lerp(baseH, fh.y, fh.blend) : baseH;
    }

    function surfaceAt(point) {
      if (point.y > surfaceHeight(index, point.x, point.z) + .25) return 'air';
      if (wetScenes.includes(index) && terrainHeight(index, point.x, point.z) < .04) return 'water';
      return ['grass', 'grass', 'grass', 'sand', 'sand', 'grass', 'leaves', 'rain', 'grass', 'snow', 'grass', 'leaves'][index];
    }

    function pointAt(ndc, camera) {
      ray.setFromCamera(ndc, camera);
      return traceSurface(index, ray.ray.origin, ray.ray.direction) || ray.ray.at(55, new T.Vector3());
    }

    function updateMovement(input, dt, time) {
      const b = cfg.bounds;
      const forwardIn = clamp((input.forward || 0) + (input.wheelForward || 0), -1.5, 1.5);
      const rightIn = clamp(input.right || 0, -1, 1);

      if (input.turnYaw) player.targetYaw += input.turnYaw * 1.65 * dt;
      if (input.dragDX) player.targetYaw -= input.dragDX * 0.0046;
      if (input.dragDY) player.targetPitch = clamp(player.targetPitch - input.dragDY * 0.0038, -0.58, 0.78);

      player.yaw = damp(player.yaw, player.targetYaw, 14, dt);
      player.pitch = damp(player.pitch, player.targetPitch, 14, dt);

      const sinY = Math.sin(player.yaw), cosY = Math.cos(player.yaw);
      let dirX = -sinY * forwardIn + cosY * rightIn;
      let dirZ = -cosY * forwardIn - sinY * rightIn;
      const mag = Math.hypot(dirX, dirZ);
      if (mag > 1) { dirX /= mag; dirZ /= mag; }

      const maxSpeed = 8.4;
      player.vel.x = damp(player.vel.x, dirX * maxSpeed, 9, dt);
      player.vel.z = damp(player.vel.z, dirZ * maxSpeed, 9, dt);

      const nextX = player.pos.x + player.vel.x * dt;
      const nextZ = player.pos.z + player.vel.z * dt;
      let clampedX = clamp(nextX, b.minX, b.maxX);
      let clampedZ = clamp(nextZ, b.minZ, b.maxZ);
      const hitEdge = (Math.abs(nextX - clampedX) > 0.0005 || Math.abs(nextZ - clampedZ) > 0.0005);

      if (cottage) {
        const res = cottage.constrainPlayer(clampedX, clampedZ, player.pos.x, player.pos.z);
        clampedX = clamp(res.x, b.minX, b.maxX);
        clampedZ = clamp(res.z, b.minZ, b.maxZ);
      }

      player.pos.x = clampedX;
      player.pos.z = clampedZ;
      player.atBoundary = hitEdge || clampedX <= b.minX + 0.15 || clampedX >= b.maxX - 0.15 || clampedZ <= b.minZ + 0.15 || clampedZ >= b.maxZ - 0.15;

      const insideNow = cottage ? cottage.isInside(player.pos.x, player.pos.z) : 0;
      interiorWarmth = damp(interiorWarmth, insideNow, 5.5, dt);
      if (cottage && insideNow > 0.65 && !wasInsideCottage) {
        wasInsideCottage = true;
        options.onEnterCottage?.(cottage.style);
      } else if (insideNow < 0.20) {
        wasInsideCottage = false;
      }

      if (hitEdge && time - player.lastBoundaryNotice > 4.5) {
        player.lastBoundaryNotice = time;
        options.onBoundaryHit?.();
      }

      const speed = Math.hypot(player.vel.x, player.vel.z);
      player.walkSpeed = clamp(speed / maxSpeed, 0, 1);
      if (player.walkSpeed > 0.06) {
        player.walkPhase += dt * (5.2 + player.walkSpeed * 4.2);
        const sNow = Math.sin(player.walkPhase);
        if (player.lastStepSin <= 0 && sNow > 0) {
          const groundHere = interiorWarmth > 0.45 ? 'wood' : surfaceAt(new T.Vector3(player.pos.x, surfaceHeight(index, player.pos.x, player.pos.z), player.pos.z));
          options.onStep?.(groundHere);
          if (groundHere === 'water') rings.emit(player.pos.x, 0.10, player.pos.z, time, 0.45);
        }
        player.lastStepSin = sNow;
      }

      const bob = options.reducedMotion ? 0 : Math.sin(player.walkPhase) * 0.055 * player.walkSpeed;
      const targetEyeY = groundHeightAt(player.pos.x, player.pos.z) + 1.95 + bob;
      player.pos.y = damp(player.pos.y, targetEyeY, 12, dt);

      uniforms.uPlayerPos.value.copy(player.pos);
      uniforms.uMotion.value = damp(uniforms.uMotion.value, player.walkSpeed * (forwardIn >= 0 ? 1 : -1), 5, dt);
      uniforms.uZoom.value = clamp((b.maxZ - player.pos.z) / Math.max(1, b.maxZ - b.minZ), 0, 1);
    }

    function setCamera(camera, pointerSmooth, dt) {
      liveCamera = camera;
      camera.fov = camera.aspect < 0.9 ? 64 : 56;
      camera.near = 0.08;
      camera.far = 420;
      camera.position.copy(player.pos);
      const gazeYaw = player.yaw - (pointerSmooth ? pointerSmooth.x * 0.055 : 0);
      const gazePitch = clamp(player.pitch + (pointerSmooth ? pointerSmooth.y * 0.032 : 0), -0.60, 0.80);
      euler.set(gazePitch, gazeYaw, 0, 'YXZ');
      camera.quaternion.setFromEuler(euler);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      camera.getWorldDirection(playerForward);
      skyDome.position.set(player.pos.x, -8, player.pos.z);
    }

    function aimFlashlight(camera, centerUV, strength) {
      flashStrength = strength;
      const ndc = new T.Vector2((centerUV ? centerUV.x : 0.5) * 2 - 1, (centerUV ? centerUV.y : 0.52) * 2 - 1);
      flashRay.setFromCamera(ndc, camera);
      const hit = traceSurface(index, flashRay.ray.origin, flashRay.ray.direction);
      if (hit) flashTarget.copy(hit);
      else flashRay.ray.at(38, flashTarget);

      rightVec.set(1, 0, 0).applyQuaternion(camera.quaternion);
      spotLight.position.copy(camera.position).addScaledVector(rightVec, 0.42).add(new T.Vector3(0, -0.32, 0));
      spotLight.target.position.copy(flashTarget);
      spotLight.target.updateMatrixWorld();
      spotLight.intensity = 2.8 * strength;

      uniforms.uFlashPos.value.copy(spotLight.position);
      uniforms.uFlashDir.value.copy(flashTarget).sub(spotLight.position).normalize();
      uniforms.uFlashStr.value = strength;
    }

    return {
      scene, index, definition: def, brushes, weather, uniforms, rings, bounds: cfg.bounds,
      updateMovement, setCamera, aimFlashlight,
      setPlayerPose(x, z, yaw = 0, pitch = 0) {
        const b = cfg.bounds;
        player.pos.x = clamp(x, b.minX, b.maxX);
        player.pos.z = clamp(z, b.minZ, b.maxZ);
        player.pos.y = groundHeightAt(player.pos.x, player.pos.z) + 1.95;
        player.yaw = player.targetYaw = yaw;
        player.pitch = player.targetPitch = clamp(pitch, -0.58, 0.78);
        interiorWarmth = cottage ? cottage.isInside(player.pos.x, player.pos.z) : 0;
        uniforms.uPlayerPos.value.copy(player.pos);
      },
      enterCottageInterior() {
        if (!cottage) return;
        const c = Math.cos(cottage.rotY), s = Math.sin(cottage.rotY);
        const wx = cottage.position.x + 0.0 * c + 2.35 * s;
        const wz = cottage.position.z - 0.0 * s + 2.35 * c;
        player.pos.x = wx;
        player.pos.z = wz;
        player.pos.y = groundHeightAt(wx, wz) + 1.95;
        player.yaw = player.targetYaw = cottage.rotY;
        player.pitch = player.targetPitch = -0.05;
        interiorWarmth = 1;
        wasInsideCottage = true;
        uniforms.uPlayerPos.value.copy(player.pos);
      },
      lookAtCottageExterior() {
        if (!cottage) return;
        const c = Math.cos(cottage.rotY), s = Math.sin(cottage.rotY);
        const wx = clamp(cottage.position.x + 1.6 * c + 14.5 * s, cfg.bounds.minX + 1, cfg.bounds.maxX - 1);
        const wz = clamp(cottage.position.z - 1.6 * s + 14.5 * c, cfg.bounds.minZ + 1, cfg.bounds.maxZ - 1);
        player.pos.x = wx;
        player.pos.z = wz;
        player.pos.y = groundHeightAt(wx, wz) + 1.95;
        const yaw = Math.atan2(wx - cottage.position.x, wz - cottage.position.z);
        player.yaw = player.targetYaw = yaw;
        player.pitch = player.targetPitch = 0.13;
        interiorWarmth = 0;
        uniforms.uPlayerPos.value.copy(player.pos);
      },
      getInteriorWarmth() { return interiorWarmth; },
      getWalkState() { return { phase: player.walkPhase, speed: player.walkSpeed }; },
      getRadarState() {
        return {
          bounds: cfg.bounds,
          player: { x: player.pos.x, z: player.pos.z, yaw: player.yaw, atBoundary: player.atBoundary },
          creatures: creatures ? creatures.getRadarEntries() : [],
          cottage: cottage ? cottage.getRadarInfo() : null
        };
      },
      getCreaturePrompt(ndc, camera) {
        if (!creatures) return null;
        ray.setFromCamera(ndc, camera);
        return creatures.getPromptTarget(ray, camera, player.pos);
      },
      interactCreature(id, time) {
        return creatures ? creatures.interactByIndex(id, time) : null;
      },
      getSpeciesSummary() {
        return creatures ? creatures.getSpeciesSummary() : [];
      },
      pointer(ndc, camera, time, active) {
        const strike = lightning?.touch(ndc, camera, time);
        if (strike) { targetPointer.set(0, -100, 0); return strike; }
        touchUniform.set(ndc.x * .5 + .5, .5 - ndc.y * .5);
        targetPointer.copy(pointAt(ndc, camera));
        pointerHits++;
        const ripple = active && time - lastRing > .13 && targetPointer.y < surfaceHeight(index, targetPointer.x, targetPointer.z) + .2;
        if (ripple) { rings.emit(targetPointer.x, targetPointer.y + .10, targetPointer.z, time, .65); lastRing = time; }
        return { surface: surfaceAt(targetPointer), ripple, depth: targetPointer.distanceTo(camera.position) };
      },
      click(ndc, camera, time) {
        ray.setFromCamera(ndc, camera);
        if (creatures) {
          const hitCreature = creatures.click(ray, time);
          if (hitCreature) { clicks++; return { surface: 'creature', creature: hitCreature, depth: hitCreature.depth }; }
        }
        const point = pointAt(ndc, camera);
        uniforms.uPulse.value.set(point.x, point.y, point.z, time);
        targetPointer.copy(point); clicks++;
        rings.emit(point.x, point.y + .14, point.z, time, 1.0);
        rings.emit(point.x, point.y + .16, point.z, time - .20, .55);
        return { surface: surfaceAt(point), depth: point.distanceTo(camera.position) };
      },
      leave() { lightning?.leave(); },
      update(time, dt, hover, reveal, viewport) {
        uniforms.uTime.value = time;
        uniforms.uReveal.value = damp(uniforms.uReveal.value, reveal, 4, dt);
        uniforms.uMouse.value.lerp(touchUniform, Math.min(1, dt * 5));
        uniforms.uPointer.value.lerp(targetPointer, Math.min(1, dt * 6));
        uniforms.uHover.value = damp(uniforms.uHover.value, hover ? 1 : 0, 3, dt);
        weather.material.uniforms.uPixel.value = Math.min(1.6, viewport / 900);
        clouds3D.material.uniforms.uTime.value = time;
        clouds3D.material.uniforms.uFlash.value = uniforms.uFlash.value;

        if (cottage) cottage.update(time, dt);
        if (flora) flora.update(time, dt);
        if (heroCumulus) heroCumulus.position.y = 11.5 + Math.sin(time * 0.16 + index) * 0.45;
        if (creatures) creatures.update(dt, time, player.pos, playerForward, flashTarget, flashStrength);

        if (index === 5) mist.forEach((m, i) => { m.material.uniforms.uFade.value = .38 + .42 * (.5 + .5 * Math.cos(time * .10 + i * .4)); m.position.x = Math.sin(time * .06 + i) * 2; });
        if (curtain) { curtain.position.z = -85 - (Math.sin(time * .10) * .5 + .5) * 9; curtain.position.x = -38 - Math.sin(time * .08) * 2; }
        if (dew) dew.children.forEach((b, i) => { const p = (time * .10 + i / 9) % 1; b.position.y = b.userData.base - p * .5; b.material.opacity = .7 * (1 - p); });
        if (lightning) {
          const phase = time % 9.7, automatic = options.reducedMotion ? 0 : (phase > 3.0 && phase < 3.13 ? 1 : phase > 3.35 && phase < 3.47 ? .65 : 0);
          const age = time - lightning.lastTrigger(), spark = age >= 0 ? Math.exp(-age * 2.8) : 0;
          lightning.glow.uSpark.value = damp(lightning.glow.uSpark.value, spark, 18, dt);
          const flash = Math.max(automatic, spark * (options.reducedMotion ? .22 : .85));
          lightning.material.opacity = flash; uniforms.uFlash.value = damp(uniforms.uFlash.value, flash * .42, 12, dt);
        }
        if (wetScenes.includes(index) && time - lastRing > (index === 7 ? .10 : index === 1 ? .22 : .50)) {
          const n = Math.floor(time * 10);
          const x = index === 6 ? (n % 2 ? -23 : 23) : index === 11 ? (n % 2 ? -24 : 24) + (random(n) - .5) * 18 : (random(n) - .5) * 44;
          const z = -70 + random(n + 3) * 91;
          if (terrainHeight(index, x, z) < .04) rings.emit(x, .13, z, time, index === 7 ? .32 : .42);
          lastRing = time;
        }
      },
      dispose() {
        cottage?.dispose();
        creatures?.dispose();
        flora?.dispose();
        source.skyFieldTex?.dispose();
        scene.traverse(o => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) {
            const list = Array.isArray(o.material) ? o.material : [o.material];
            list.forEach(m => { if (m.map) m.map.dispose(); m.dispose(); });
          }
        });
      },
      stats() {
        return {
          index, title: def.title, brushCount: brushes.userData.brushCount, totalBrushCount: brushes.userData.totalBrushCount,
          depthRange: brushes.userData.depthRange, depthLayers: 5,
          terrainVertices: terrain[0].geometry.attributes.position.count,
          water: terrain.some(o => o.name === 'three-dimensional-water'),
          plantInstances: plants.children.reduce((sum, o) => sum + (o.count || 0), 0),
          flora: flora ? flora.stats() : null,
          nightStars: nightStars.geometry.attributes.position.count,
          effects: def.effects.slice(), time: uniforms.uTime.value, hover: uniforms.uHover.value,
          weatherParticles: weather.geometry.attributes.position.count,
          travel: uniforms.uZoom.value,
          player: { x: Number(player.pos.x.toFixed(2)), y: Number(player.pos.y.toFixed(2)), z: Number(player.pos.z.toFixed(2)), yaw: Number(player.yaw.toFixed(3)), pitch: Number(player.pitch.toFixed(3)), atBoundary: player.atBoundary },
          bounds: cfg.bounds,
          cottage: cottage ? cottage.stats() : null,
          creatures: creatures ? creatures.stats() : [],
          camera: player.pos.toArray(), initialCamera: initialCamera.toArray(),
          pointerHits, clicks, pulseTime: uniforms.uPulse.value.w, motion: uniforms.uMotion.value,
          lightning: lightning?.stats(liveCamera) || null
        };
      }
    };
  }

  return { definitions, sceneConfigs, create };
})();
