/* Twelve-zodiac seasonal botanical flora, wildflowers, aquatic lilies & painterly seasonal landmark trees. */
window.ZodiacFlora = (() => {
  'use strict';
  const T = THREE, PI = Math.PI, TAU = PI * 2;
  const clamp = T.MathUtils.clamp, lerp = T.MathUtils.lerp;

  function rnd(seed) {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  function patchField(x, z, freq, seed) {
    return 0.5
      + 0.30 * Math.sin(x * freq + seed * 3.1 + Math.cos(z * freq * 0.85 - seed * 1.7))
      + 0.20 * Math.cos(z * freq * 1.15 - x * freq * 0.65 + seed * 5.7);
  }

  /* ===================== 12 ZODIAC SEASONAL BOTANICAL PROFILES ===================== */
  const FLORA_SPECS = [
    { // 0: Aries · 仲春 · 春风双岬
      season: '仲春 · Early-Mid Spring',
      species: ['珊瑚虞美人', '春海雏菊', '山樱花树'],
      wind: [-1.15, 0.35], nightGlow: 0.04,
      grassStyle: 'meadow', grassCount: 4200, grassHeight: 0.68, grassColors: ['#5b944c', '#7eb55e', '#9ec772'],
      layers: [
        { type: 'cupPetal', count: 560, petals: 5, cupOpen: 0.52, stemH: 0.66, scale: [0.85, 1.38], patchFreq: 0.085, thresh: 0.43,
          petalsCol: ['#f0785e', '#f5a67c', '#ffdcc4', '#e8685a'], leafCol: ['#4f8746', '#6da358'], centerCol: ['#362018', '#4a2b1d'], zone: 'dry', garden: true },
        { type: 'daisyRay', count: 440, petals: 9, petalLen: 0.16, petalW: 0.055, stemH: 0.48, scale: [0.78, 1.25], patchFreq: 0.10, thresh: 0.46,
          petalsCol: ['#fff9ee', '#ffe2d6', '#fff0d8'], leafCol: ['#588f4c', '#76ab5c'], centerCol: ['#f2c244', '#e8a832'], zone: 'dry', garden: true }
      ],
      treeStyle: 'cherryCoastal', canopyCols: ['#f5bcc2', '#fce4e2', '#efa0ab'], altCanopyCols: ['#4b7e4a', '#6ea360'], trunkCol: '#594238'
    },
    { // 1: Taurus · 暮春 · 雨月青谷
      season: '暮春 · Late Spring',
      species: ['雨谷蓝紫鸢尾', '暮春铃兰', '垂柳与野蔷薇'],
      wind: [0.45, 0.25], nightGlow: 0.10,
      grassStyle: 'ferny', grassCount: 4400, grassHeight: 0.72, grassColors: ['#3f7858', '#5c9670', '#7ab085'],
      layers: [
        { type: 'irisCrown', count: 460, stemH: 0.86, scale: [0.88, 1.35], patchFreq: 0.09, thresh: 0.42,
          petalsCol: ['#7782d8', '#9ea6f0', '#646cb8', '#8d82d6'], leafCol: ['#3b7054', '#508a66'], centerCol: ['#f4ce5e', '#ffe48f'], zone: 'shorePref', garden: true },
        { type: 'noddingBell', count: 420, bells: 4, stemH: 0.56, scale: [0.85, 1.30], patchFreq: 0.105, thresh: 0.45,
          petalsCol: ['#f4faee', '#e3f4e6', '#ffffff'], leafCol: ['#3c7552', '#528f66'], centerCol: ['#d8f0c8', '#f6f2cc'], zone: 'dry', garden: true },
        { type: 'cupPetal', count: 220, petals: 5, cupOpen: 0.62, stemH: 0.54, scale: [0.80, 1.18], patchFreq: 0.08, thresh: 0.50,
          petalsCol: ['#e8a6b4', '#f4ccd4', '#d98fa0'], leafCol: ['#3f7254', '#548b66'], centerCol: ['#f2ce66'], zone: 'dry', garden: false }
      ],
      treeStyle: 'weepingWillow', canopyCols: ['#427a5b', '#6ea67b', '#8bc092'], altCanopyCols: ['#538a68', '#d9a4b2'], trunkCol: '#544336'
    },
    { // 2: Gemini · 初夏 · 双丘云间
      season: '初夏 · Early Summer',
      species: ['风波薰衣草', '洋甘菊雏菊', '初夏白桦林'],
      wind: [0.85, -0.45], nightGlow: 0.04,
      grassStyle: 'meadow', grassCount: 4600, grassHeight: 0.68, grassColors: ['#75a34d', '#98bf62', '#bad47d'],
      layers: [
        { type: 'tallSpike', count: 620, tiers: 5, stemH: 0.82, scale: [0.85, 1.35], patchFreq: 0.075, thresh: 0.42,
          petalsCol: ['#927ed6', '#b7a6f0', '#7e6bc2', '#a896e8'], leafCol: ['#5c8c58', '#78a66c'], centerCol: ['#d8ccff', '#e8d8ff'], zone: 'dry', garden: true },
        { type: 'daisyRay', count: 520, petals: 10, petalLen: 0.16, petalW: 0.048, stemH: 0.56, scale: [0.82, 1.28], patchFreq: 0.095, thresh: 0.44,
          petalsCol: ['#fdfbf2', '#f6f8e6', '#ffffff'], leafCol: ['#699c4e', '#86b562'], centerCol: ['#f4c642', '#e8ab2e'], zone: 'dry', garden: true }
      ],
      treeStyle: 'birchLinden', canopyCols: ['#79a64c', '#b4d176', '#92bd5e'], altCanopyCols: ['#8bb85e', '#d2e296'], trunkCol: '#d6d0c4'
    },
    { // 3: Cancer · 仲夏 · 月弯潮汐
      season: '仲夏 · Midsummer',
      species: ['海岸蓝粉绣球', '月夜浮水睡莲', '海滨松与沙草'],
      wind: [-0.55, 0.50], nightGlow: 0.22,
      grassStyle: 'coastal', grassCount: 1850, grassHeight: 0.56, grassColors: ['#63867e', '#85a694', '#a8bca2'],
      layers: [
        { type: 'hydrangeaShrub', count: 210, scale: [0.80, 1.35], patchFreq: 0.085, thresh: 0.40,
          petalsCol: ['#8bb2ec', '#c6a6e2', '#f0bcd2', '#a2c6f2'], leafCol: ['#3f6e5c', '#558770'], centerCol: ['#eef4ff', '#ffe8f0'], zone: 'dry', garden: true },
        { type: 'waterLily', count: 56, scale: [0.95, 1.48], patchFreq: 0.12, thresh: 0.36,
          petalsCol: ['#f7edf6', '#f4c6da', '#dceaff'], leafCol: ['#366958', '#4a806b'], centerCol: ['#f7d668', '#ffe896'], zone: 'water', garden: false }
      ],
      treeStyle: 'coastalPine', canopyCols: ['#3f6676', '#5a8594', '#799fae'], altCanopyCols: ['#8bb2ec', '#4a746c'], trunkCol: '#5c4d42'
    },
    { // 4: Leo · 盛夏 · 日晕旷野
      season: '盛夏 · High Summer',
      species: ['向阳向日葵', '炽金万寿菊', '平顶金合欢树'],
      wind: [0.95, 0.25], nightGlow: 0.05,
      grassStyle: 'desert', grassCount: 1650, grassHeight: 0.54, grassColors: ['#b58f44', '#cfa958', '#e3c06e'],
      layers: [
        { type: 'sunflower', count: 240, scale: [0.82, 1.34], patchFreq: 0.08, thresh: 0.46,
          petalsCol: ['#f5bc36', '#ffd964', '#eb9f2a'], leafCol: ['#628238', '#7c9c46'], centerCol: ['#4a2a14', '#5e371a'], zone: 'oasis', garden: true },
        { type: 'rosetteBloom', count: 260, layers: 2, scale: [0.72, 1.15], patchFreq: 0.095, thresh: 0.48,
          petalsCol: ['#f08d30', '#f7c146', '#e6782a'], leafCol: ['#6d8740', '#869c4c'], centerCol: ['#5c3214', '#ffe078'], zone: 'oasis', garden: true }
      ],
      treeStyle: 'acaciaDesert', canopyCols: ['#9ea346', '#c9b458', '#83913c'], altCanopyCols: ['#b89b44', '#dec46c'], trunkCol: '#694e36'
    },
    { // 5: Virgo · 处暑初秋 · 蒲风麦原
      season: '处暑初秋 · Late Summer',
      species: ['金黄麦穗浪', '飞絮蒲公英', '天蓝矢车菊'],
      wind: [1.05, 0.30], nightGlow: 0.06,
      grassStyle: 'wheat', grassCount: 3800, grassHeight: 0.78, grassColors: ['#bfa044', '#d8bc5c', '#ebd47c'],
      layers: [
        { type: 'wheatEar', count: 880, scale: [0.85, 1.32], patchFreq: 0.065, thresh: 0.34,
          petalsCol: ['#d8b654', '#ecd27a', '#c8a044'], leafCol: ['#9ea34c', '#b8b658'], centerCol: ['#f5e398', '#e5c868'], zone: 'dry', garden: false },
        { type: 'dandelionPuff', count: 380, scale: [0.85, 1.36], patchFreq: 0.09, thresh: 0.44,
          petalsCol: ['#fffdf4', '#f7edd0', '#fffaf0'], leafCol: ['#6b8f48', '#84a658'], centerCol: ['#6b5638', '#f2cd4c'], zone: 'dry', garden: true },
        { type: 'daisyRay', count: 360, petals: 9, petalLen: 0.15, petalW: 0.048, stemH: 0.62, scale: [0.82, 1.24], patchFreq: 0.095, thresh: 0.47,
          petalsCol: ['#5b89df', '#89b3f5', '#4b73c4', '#f4ce4c'], leafCol: ['#6c8f4a', '#8aa65c'], centerCol: ['#2b467a', '#f7e088'], zone: 'dry', garden: true }
      ],
      treeStyle: 'cypressOrchard', canopyCols: ['#5b7c42', '#9fb056', '#79944c'], altCanopyCols: ['#b5bd62', '#6a8748'], trunkCol: '#5e4a38'
    },
    { // 6: Libra · 仲秋 · 秋分双湖
      season: '仲秋 · Mid-Autumn',
      species: ['秋日波斯菊', '双湖金芦苇', '分层红枫树'],
      wind: [-0.65, 0.35], nightGlow: 0.06,
      grassStyle: 'meadow', grassCount: 3800, grassHeight: 0.66, grassColors: ['#ab763c', '#c9944e', '#dfb068'],
      layers: [
        { type: 'daisyRay', count: 560, petals: 8, petalLen: 0.18, petalW: 0.072, stemH: 0.74, scale: [0.85, 1.34], patchFreq: 0.085, thresh: 0.42,
          petalsCol: ['#e87b70', '#f4b2a0', '#fff0e0', '#dc6272'], leafCol: ['#6e8544', '#8f944a'], centerCol: ['#f5c542', '#e8a22e'], zone: 'dry', garden: true },
        { type: 'reedPlume', count: 320, scale: [0.88, 1.38], patchFreq: 0.09, thresh: 0.38,
          petalsCol: ['#e2c488', '#f2dfc0', '#d6b072'], leafCol: ['#8f7b44', '#a88d4e'], centerCol: ['#f7ebd4'], zone: 'shore', garden: false },
        { type: 'rosetteBloom', count: 220, layers: 2, scale: [0.75, 1.15], patchFreq: 0.10, thresh: 0.50,
          petalsCol: ['#e88d3c', '#f2b84e', '#d66838'], leafCol: ['#7a7d42', '#948646'], centerCol: ['#ffd86e'], zone: 'dry', garden: true }
      ],
      treeStyle: 'autumnMaple', canopyCols: ['#c84426', '#e87d3a', '#f0b850'], altCanopyCols: ['#d95c2e', '#f4c762'], trunkCol: '#5c4234'
    },
    { // 7: Scorpio · 深秋 · 雷雨回湾
      season: '深秋 · Late Autumn',
      species: ['绒梅大丽花', '深秋紫苑', '雷湾风苇与暗柏'],
      wind: [1.35, -0.55], nightGlow: 0.20,
      grassStyle: 'meadow', grassCount: 3400, grassHeight: 0.68, grassColors: ['#4a5462', '#64627d', '#7c7094'],
      layers: [
        { type: 'rosetteBloom', count: 380, layers: 2, scale: [0.85, 1.35], patchFreq: 0.085, thresh: 0.43,
          petalsCol: ['#994a88', '#c86aa8', '#793b7b', '#e4a6d4'], leafCol: ['#3c4a52', '#52586b'], centerCol: ['#f2c268', '#ffdca0'], zone: 'dry', garden: true },
        { type: 'daisyRay', count: 400, petals: 11, petalLen: 0.15, petalW: 0.042, stemH: 0.62, scale: [0.82, 1.26], patchFreq: 0.095, thresh: 0.45,
          petalsCol: ['#8e7ed8', '#bfb3f5', '#a58ce6'], leafCol: ['#424e5a', '#595d70'], centerCol: ['#f0c966'], zone: 'dry', garden: true },
        { type: 'reedPlume', count: 260, scale: [0.85, 1.35], patchFreq: 0.09, thresh: 0.40,
          petalsCol: ['#b8a8cf', '#d6cae6', '#9a8eb8'], leafCol: ['#464f5e', '#5d5f73'], centerCol: ['#e8e0f5'], zone: 'shore', garden: false }
      ],
      treeStyle: 'stormCypress', canopyCols: ['#463d62', '#6b5a8c', '#544a72'], altCanopyCols: ['#3c485c', '#856ba3'], trunkCol: '#3f3842'
    },
    { // 8: Sagittarius · 初冬 · 逐风箭谷
      season: '初冬 · Early Winter',
      species: ['金粉芒草箭穗', '高地石楠花', '高地落叶松'],
      wind: [1.30, 0.45], nightGlow: 0.06,
      grassStyle: 'meadow', grassCount: 4000, grassHeight: 0.70, grassColors: ['#79904e', '#a8aa62', '#cfbf78'],
      layers: [
        { type: 'reedPlume', count: 440, scale: [0.85, 1.38], patchFreq: 0.075, thresh: 0.40,
          petalsCol: ['#e8c688', '#e6a89c', '#f5e4be'], leafCol: ['#7a8a4c', '#999c58'], centerCol: ['#fff2d8'], zone: 'dry', garden: false },
        { type: 'tallSpike', count: 520, tiers: 5, stemH: 0.72, scale: [0.82, 1.30], patchFreq: 0.09, thresh: 0.43,
          petalsCol: ['#d47e78', '#c886b2', '#e4ae68', '#de9688'], leafCol: ['#5d7846', '#768c52'], centerCol: ['#f7dcc4'], zone: 'dry', garden: true }
      ],
      treeStyle: 'highlandLarch', canopyCols: ['#c69248', '#7d924c', '#dfa858'], altCanopyCols: ['#a88246', '#e8be6c'], trunkCol: '#5e4938'
    },
    { // 9: Capricorn · 隆冬 · 雪峰入海
      season: '隆冬 · Mid-Winter',
      species: ['冬红山茶与圣诞玫瑰', '冬青红果灌丛', '覆雪云杉与寒梅'],
      wind: [-0.75, 0.40], nightGlow: 0.14,
      grassStyle: 'snow', grassCount: 1500, grassHeight: 0.46, grassColors: ['#8ca2b8', '#b8cde0', '#e2eef9'],
      layers: [
        { type: 'rosetteBloom', count: 240, layers: 2, scale: [0.82, 1.28], patchFreq: 0.09, thresh: 0.44,
          petalsCol: ['#d84c62', '#f098a6', '#f4f8ff', '#c93e56'], leafCol: ['#2e5948', '#3e6e58'], centerCol: ['#f5ce58', '#ffe48a'], zone: 'dry', garden: true },
        { type: 'hollyCluster', count: 210, scale: [0.85, 1.32], patchFreq: 0.095, thresh: 0.46,
          petalsCol: ['#e8f2fc', '#d5e6f5'], leafCol: ['#295444', '#386854'], centerCol: ['#d93442', '#ee4a54'], zone: 'dry', garden: true }
      ],
      treeStyle: 'snowFirPlum', canopyCols: ['#4b6b7d', '#628496', '#edf5ff'], altCanopyCols: ['#df6276', '#f7eef0'], trunkCol: '#4c413d'
    },
    { // 10: Aquarius · 晚冬早春 · 天河悬雨
      season: '晚冬早春 · Late Winter',
      species: ['天河雪滴花', '冰蓝勿忘我', '冰白玉兰与银桦'],
      wind: [0.55, -0.35], nightGlow: 0.14,
      grassStyle: 'meadow', grassCount: 3600, grassHeight: 0.62, grassColors: ['#589984', '#7ebd9f', '#a6dec9'],
      layers: [
        { type: 'noddingBell', count: 480, bells: 4, stemH: 0.54, scale: [0.85, 1.34], patchFreq: 0.09, thresh: 0.43,
          petalsCol: ['#f4fdff', '#daf6f2', '#ffffff'], leafCol: ['#4c8c78', '#68ab94'], centerCol: ['#7ad4b6', '#aef0d8'], zone: 'shorePref', garden: true },
        { type: 'daisyRay', count: 480, petals: 6, petalLen: 0.14, petalW: 0.062, stemH: 0.50, scale: [0.80, 1.24], patchFreq: 0.10, thresh: 0.44,
          petalsCol: ['#6cc4e8', '#a4e4fa', '#e8faff', '#82d2f0'], leafCol: ['#4f917c', '#6eb098'], centerCol: ['#f7df7a', '#ffffff'], zone: 'dry', garden: true },
        { type: 'cupPetal', count: 200, petals: 6, cupOpen: 0.58, stemH: 0.58, scale: [0.82, 1.20], patchFreq: 0.085, thresh: 0.50,
          petalsCol: ['#f7fcff', '#e4f7f5'], leafCol: ['#4b8a76'], centerCol: ['#f2ce58', '#f0a642'], zone: 'shorePref', garden: false }
      ],
      treeStyle: 'aquaMagnolia', canopyCols: ['#daf2f2', '#f6fdff', '#a8dede'], altCanopyCols: ['#5b9c8e', '#7ec0b2'], trunkCol: '#c4ccc9'
    },
    { // 11: Pisces · 早春 · 星河双湾
      season: '早春 · Early Spring',
      species: ['星夜紫罗兰与番红花', '双湾星夜睡莲', '垂蔓紫藤花树'],
      wind: [-0.45, -0.40], nightGlow: 0.25,
      grassStyle: 'meadow', grassCount: 3200, grassHeight: 0.62, grassColors: ['#4a6884', '#6784a6', '#86a2c7'],
      layers: [
        { type: 'cupPetal', count: 520, petals: 6, cupOpen: 0.44, stemH: 0.54, scale: [0.84, 1.32], patchFreq: 0.085, thresh: 0.42,
          petalsCol: ['#b49af0', '#dfa6dc', '#9ac0f7', '#cbb4f8'], leafCol: ['#3f6076', '#567a90'], centerCol: ['#f7d87a', '#ffebb0'], zone: 'dry', garden: true },
        { type: 'waterLily', count: 60, scale: [0.95, 1.48], patchFreq: 0.11, thresh: 0.35,
          petalsCol: ['#e6dcff', '#f5c6ea', '#c7e0ff'], leafCol: ['#34546b', '#496e86'], centerCol: ['#ffe48a', '#fff2be'], zone: 'water', garden: false }
      ],
      treeStyle: 'wisteriaStar', canopyCols: ['#b29ae6', '#dcd0fa', '#9280cc'], altCanopyCols: ['#4c5d88', '#d9a6dc'], trunkCol: '#52495e'
    }
  ];

  /* ===================== PROCEDURAL 3D BOTANICAL GEOMETRY BUILDERS ===================== */
  function mergeParts(parts) {
    let totalVerts = 0;
    for (const p of parts) totalVerts += p.pos.length / 3;
    const pos = new Float32Array(totalVerts * 3);
    const norm = new Float32Array(totalVerts * 3);
    const aPart = new Float32Array(totalVerts);
    const aFlex = new Float32Array(totalVerts);
    const aGrad = new Float32Array(totalVerts);
    let offset = 0;
    for (const p of parts) {
      const n = p.pos.length / 3;
      pos.set(p.pos, offset * 3);
      norm.set(p.norm, offset * 3);
      aPart.set(p.part, offset);
      aFlex.set(p.flex, offset);
      aGrad.set(p.grad, offset);
      offset += n;
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new T.BufferAttribute(norm, 3));
    geo.setAttribute('aPart', new T.BufferAttribute(aPart, 1));
    geo.setAttribute('aFlex', new T.BufferAttribute(aFlex, 1));
    geo.setAttribute('aGrad', new T.BufferAttribute(aGrad, 1));
    return geo;
  }

  function appendTri(buf, ax, ay, az, bx, by, bz, cx, cy, cz, part, fa, fb, fc, ga, gb, gc) {
    const ux = bx - ax, uy = by - ay, uz = bz - az;
    const vx = cx - ax, vy = cy - ay, vz = cz - az;
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const nl = Math.hypot(nx, ny, nz) || 1;
    nx /= nl; ny /= nl; nz /= nl;
    buf.pos.push(ax, ay, az, bx, by, bz, cx, cy, cz);
    buf.norm.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
    buf.part.push(part, part, part);
    buf.flex.push(fa, fb, fc);
    buf.grad.push(ga, gb, gc);
  }

  function makeBuf() { return { pos: [], norm: [], part: [], flex: [], grad: [] }; }

  // Curved tapered botanical blade/leaf strip from base (bx,by,bz) oriented at yaw & lean
  function addBlade(buf, bx, by, bz, len, width, lean, arch, yaw, part, baseFlex, tipFlex) {
    const segs = 3, cy = Math.cos(yaw), sy = Math.sin(yaw);
    const ptsL = [], ptsR = [], fs = [], gs = [];
    for (let s = 0; s <= segs; s++) {
      const t = s / segs;
      const w = width * (t < 0.35 ? lerp(0.55, 1.0, t / 0.35) : lerp(1.0, 0.06, (t - 0.35) / 0.65));
      const r = lean * t + arch * t * t;
      const y = by + len * t * (1.0 - 0.18 * t * lean);
      const px = bx + sy * r, pz = bz + cy * r;
      const rx = cy * w * 0.5, rz = -sy * w * 0.5;
      ptsL.push([px - rx, y, pz - rz]);
      ptsR.push([px + rx, y, pz + rz]);
      fs.push(lerp(baseFlex, tipFlex, t));
      gs.push(t);
    }
    for (let s = 0; s < segs; s++) {
      const a = ptsL[s], b = ptsR[s], c = ptsR[s + 1], d = ptsL[s + 1];
      appendTri(buf, a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], part, fs[s], fs[s], fs[s + 1], gs[s], gs[s], gs[s + 1]);
      appendTri(buf, a[0], a[1], a[2], c[0], c[1], c[2], d[0], d[1], d[2], part, fs[s], fs[s + 1], fs[s + 1], gs[s], gs[s + 1], gs[s + 1]);
    }
  }

  // Slender curved 3-sided stem from (0,0,0) to (tipX, stemH, tipZ)
  function addStem(buf, stemH, leanX, leanZ, radius = 0.015) {
    const segs = 3;
    const rings = [];
    for (let s = 0; s <= segs; s++) {
      const t = s / segs;
      const cx = leanX * t * t, cy = stemH * t, cz = leanZ * t * t;
      const r = radius * lerp(1.15, 0.65, t);
      const ring = [];
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * TAU;
        ring.push([cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r]);
      }
      rings.push({ pts: ring, t });
    }
    for (let s = 0; s < segs; s++) {
      const r0 = rings[s], r1 = rings[s + 1];
      for (let k = 0; k < 3; k++) {
        const kn = (k + 1) % 3;
        const a = r0.pts[k], b = r0.pts[kn], c = r1.pts[kn], d = r1.pts[k];
        appendTri(buf, a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], 0, r0.t, r0.t, r1.t, r0.t * 0.85, r0.t * 0.85, r1.t * 0.85);
        appendTri(buf, a[0], a[1], a[2], c[0], c[1], c[2], d[0], d[1], d[2], 0, r0.t, r1.t, r1.t, r0.t * 0.85, r1.t * 0.85, r1.t * 0.85);
      }
    }
    return [leanX, stemH, leanZ];
  }

  // Sculpted 3D petal diamond/spoon radiating from head center (hx,hy,hz)
  function addPetal(buf, hx, hy, hz, yaw, pitch, len, width, cupLift, part, flex) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const dirX = sy * cp, dirY = sp, dirZ = cy * cp;
    const rightX = cy, rightZ = -sy;
    const upX = -sy * sp, upY = cp, upZ = -cy * sp;

    const p0 = [hx, hy, hz];
    const mLen = len * 0.52, hw = width * 0.5, cup = width * 0.16;
    const pL = [hx + dirX * mLen - rightX * hw + upX * cup, hy + dirY * mLen + upY * cup, hz + dirZ * mLen - rightZ * hw + upZ * cup];
    const pR = [hx + dirX * mLen + rightX * hw + upX * cup, hy + dirY * mLen + upY * cup, hz + dirZ * mLen + rightZ * hw + upZ * cup];
    const pT = [hx + dirX * len + upX * cupLift, hy + dirY * len + upY * cupLift, hz + dirZ * len + upZ * cupLift];

    appendTri(buf, p0[0], p0[1], p0[2], pL[0], pL[1], pL[2], pT[0], pT[1], pT[2], part, flex, flex, flex, 0.1, 0.65, 1.0);
    appendTri(buf, p0[0], p0[1], p0[2], pT[0], pT[1], pT[2], pR[0], pR[1], pR[2], part, flex, flex, flex, 0.1, 1.0, 0.65);
  }

  // Tiny faceted dome/berry/stamen crown at (cx,cy,cz)
  function addDome(buf, cx, cy, cz, rx, ry, rz, part, flex, segs = 6) {
    const top = [cx, cy + ry, cz];
    const bot = [cx, cy - ry * 0.45, cz];
    for (let k = 0; k < segs; k++) {
      const a0 = (k / segs) * TAU, a1 = ((k + 1) / segs) * TAU;
      const p0 = [cx + Math.cos(a0) * rx, cy, cz + Math.sin(a0) * rz];
      const p1 = [cx + Math.cos(a1) * rx, cy, cz + Math.sin(a1) * rz];
      appendTri(buf, p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], top[0], top[1], top[2], part, flex, flex, flex, 0.5, 0.5, 1.0);
      appendTri(buf, p1[0], p1[1], p1[2], p0[0], p0[1], p0[2], bot[0], bot[1], bot[2], part, flex, flex, flex, 0.4, 0.4, 0.1);
    }
  }

  function buildGrassTuftGeo(style, height) {
    const buf = makeBuf();
    const blades = style === 'ferny' ? 5 : style === 'desert' || style === 'snow' ? 3 : 4;
    for (let i = 0; i < blades; i++) {
      const yaw = (i / blades) * TAU + (i % 2) * 0.35;
      const w = style === 'ferny' ? 0.095 : style === 'wheat' ? 0.058 : style === 'snow' ? 0.085 : 0.072;
      const len = height * (0.76 + (i % 3) * 0.14);
      const lean = style === 'desert' ? 0.28 : style === 'ferny' ? 0.34 : 0.18;
      const arch = style === 'wheat' ? 0.24 : 0.16;
      addBlade(buf, Math.cos(yaw) * 0.04, 0, Math.sin(yaw) * 0.04, len, w, lean, arch, yaw, 0, 0.0, 1.0);
    }
    return mergeParts([buf]);
  }

  function buildCupPetalGeo(petals = 5, cupOpen = 0.5, stemH = 0.62) {
    const buf = makeBuf();
    const [hx, hy, hz] = addStem(buf, stemH, 0.06, 0.03, 0.014);
    for (let l = 0; l < 3; l++) {
      addBlade(buf, 0, 0.01, 0, stemH * 0.45, 0.072, 0.24, 0.14, l * 2.1 + 0.4, 0, 0, 0.42);
    }
    const pitch = lerp(0.85, 0.22, cupOpen);
    for (let k = 0; k < petals; k++) {
      const yaw = (k / petals) * TAU;
      addPetal(buf, hx, hy, hz, yaw, pitch, 0.17, 0.14, 0.045, k % 2 === 0 ? 1 : 2, 1.0);
    }
    addDome(buf, hx, hy + 0.03, hz, 0.048, 0.042, 0.048, 3, 1.0, 5);
    return mergeParts([buf]);
  }

  function buildDaisyRayGeo(petals = 9, petalLen = 0.16, petalW = 0.055, stemH = 0.58) {
    const buf = makeBuf();
    const [hx, hy, hz] = addStem(buf, stemH, 0.07, -0.02, 0.013);
    for (let l = 0; l < 3; l++) {
      addBlade(buf, 0, 0.01, 0, stemH * 0.42, 0.06, 0.22, 0.12, l * 2.15 + 0.2, 0, 0, 0.40);
    }
    for (let k = 0; k < petals; k++) {
      const yaw = (k / petals) * TAU;
      addPetal(buf, hx, hy, hz, yaw, 0.12 + (k % 2) * 0.06, petalLen, petalW, -0.025, k % 3 === 0 ? 2 : 1, 1.0);
    }
    addDome(buf, hx, hy + 0.018, hz, 0.052, 0.038, 0.052, 3, 1.0, 6);
    return mergeParts([buf]);
  }

  function buildTallSpikeGeo(tiers = 5, stemH = 0.80) {
    const buf = makeBuf();
    const [hx, hy, hz] = addStem(buf, stemH, 0.05, 0.02, 0.014);
    for (let l = 0; l < 4; l++) {
      addBlade(buf, 0, 0.01, 0, stemH * 0.36, 0.045, 0.22, 0.10, l * 1.57 + 0.3, 0, 0, 0.35);
    }
    for (let t = 0; t < tiers; t++) {
      const frac = 0.46 + (t / (tiers - 1)) * 0.52;
      const sx = 0.05 * frac * frac, sy = stemH * frac, sz = 0.02 * frac * frac;
      const floretSz = lerp(0.085, 0.045, t / (tiers - 1));
      const count = t === tiers - 1 ? 3 : 4;
      for (let k = 0; k < count; k++) {
        const yaw = (k / count) * TAU + t * 0.78;
        addPetal(buf, sx, sy, sz, yaw, 0.42, floretSz, floretSz * 0.82, 0.02, t >= tiers - 2 ? 2 : 1, frac);
      }
    }
    addDome(buf, hx, hy + 0.03, hz, 0.028, 0.045, 0.028, 2, 1.0, 4);
    return mergeParts([buf]);
  }

  function buildIrisCrownGeo(stemH = 0.86) {
    const buf = makeBuf();
    const [hx, hy, hz] = addStem(buf, stemH, 0.04, 0.02, 0.018);
    // Iconic upright sword-shaped iris leaves
    for (let l = 0; l < 3; l++) {
      addBlade(buf, Math.cos(l * 2.1) * 0.03, 0, Math.sin(l * 2.1) * 0.03, stemH * 0.74, 0.082, 0.14, 0.08, l * 2.1, 0, 0, 0.65);
    }
    // 3 drooping outer falls + golden beards
    for (let k = 0; k < 3; k++) {
      const yaw = (k / 3) * TAU;
      addPetal(buf, hx, hy, hz, yaw, -0.28, 0.22, 0.13, -0.06, 1, 1.0);
      addDome(buf, hx + Math.sin(yaw) * 0.06, hy + 0.01, hz + Math.cos(yaw) * 0.06, 0.026, 0.016, 0.026, 3, 1.0, 4);
    }
    // 3 upright arched inner standards
    for (let k = 0; k < 3; k++) {
      const yaw = (k / 3) * TAU + PI / 3;
      addPetal(buf, hx, hy + 0.01, hz, yaw, 1.05, 0.19, 0.11, -0.04, 2, 1.0);
    }
    return mergeParts([buf]);
  }

  function buildNoddingBellGeo(bells = 4, stemH = 0.56) {
    const buf = makeBuf();
    // 2 broad curving lily-of-the-valley / snowdrop leaves
    addBlade(buf, -0.03, 0, 0, stemH * 0.82, 0.12, 0.22, 0.16, 0.3, 0, 0, 0.60);
    addBlade(buf, 0.03, 0, 0, stemH * 0.74, 0.11, 0.24, 0.18, 3.3, 0, 0, 0.55);
    addStem(buf, stemH, 0.18, 0.04, 0.012);
    for (let i = 0; i < bells; i++) {
      const frac = 0.52 + (i / (bells - 1)) * 0.46;
      const bx = 0.18 * frac * frac + 0.03, by = stemH * frac - 0.03, bz = 0.04 * frac * frac + (i % 2 ? 0.03 : -0.03);
      addDome(buf, bx, by, bz, 0.044, 0.052, 0.044, i % 2 === 0 ? 1 : 2, frac, 5);
      addDome(buf, bx, by - 0.036, bz, 0.024, 0.018, 0.024, 3, frac, 4);
    }
    return mergeParts([buf]);
  }

  function buildHydrangeaShrubGeo() {
    const buf = makeBuf();
    // Broad leafy garden mound
    for (let l = 0; l < 8; l++) {
      const yaw = (l / 8) * TAU;
      addBlade(buf, Math.cos(yaw) * 0.12, 0.02, Math.sin(yaw) * 0.12, 0.48, 0.20, 0.34, 0.22, yaw, 0, 0.05, 0.50);
    }
    // 3 domed panicle flower heads composed of overlapping florets
    const heads = [[0, 0.58, 0, 0.22], [-0.24, 0.46, 0.14, 0.17], [0.22, 0.48, -0.12, 0.18]];
    for (const [cx, cy, cz, r] of heads) {
      addDome(buf, cx, cy, cz, r * 0.82, r * 0.68, r * 0.82, 1, 0.75, 7);
      for (let f = 0; f < 9; f++) {
        const phi = 0.25 + (f / 9) * 1.15;
        const theta = f * 2.39996;
        const fx = cx + Math.sin(phi) * Math.cos(theta) * r;
        const fy = cy + Math.cos(phi) * r * 0.82;
        const fz = cz + Math.sin(phi) * Math.sin(theta) * r;
        addDome(buf, fx, fy, fz, 0.068, 0.046, 0.068, f % 2 === 0 ? 1 : 2, 0.88, 5);
      }
    }
    return mergeParts([buf]);
  }

  function buildSunflowerGeo() {
    const buf = makeBuf();
    const stemH = 1.18;
    const [hx, hy, hz] = addStem(buf, stemH, 0.06, 0.04, 0.028);
    // Broad sunflower heart leaves along stalk
    addBlade(buf, 0, 0.34, 0, 0.34, 0.20, 0.30, 0.20, 0.6, 0, 0.22, 0.52);
    addBlade(buf, 0, 0.58, 0, 0.30, 0.18, 0.28, 0.18, 3.7, 0, 0.40, 0.68);
    // Slightly tilted sun-facing flower head (+Z tilt)
    const tilt = 0.42;
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    // Dark seed disk
    for (let k = 0; k < 8; k++) {
      const a0 = (k / 8) * TAU, a1 = ((k + 1) / 8) * TAU;
      const r = 0.14;
      const x0 = Math.cos(a0) * r, y0 = Math.sin(a0) * r;
      const x1 = Math.cos(a1) * r, y1 = Math.sin(a1) * r;
      appendTri(buf,
        hx, hy + 0.02, hz + 0.03,
        hx + x0, hy + y0 * ct, hz + y0 * st,
        hx + x1, hy + y1 * ct, hz + y1 * st,
        3, 1.0, 1.0, 1.0, 0.9, 0.4, 0.4);
    }
    // 14 fiery golden ray petals around the tilted disk
    for (let k = 0; k < 14; k++) {
      const a = (k / 14) * TAU;
      const ca = Math.cos(a), sa = Math.sin(a);
      const rIn = 0.11, rMid = 0.22, rOut = 0.31, hw = 0.042;
      const px0 = hx + ca * rIn, py0 = hy + sa * rIn * ct, pz0 = hz + sa * rIn * st;
      const rx = -sa * hw, ry = ca * hw * ct, rz = ca * hw * st;
      const pL = [hx + ca * rMid - rx, hy + sa * rMid * ct - ry, hz + sa * rMid * st - rz + 0.015];
      const pR = [hx + ca * rMid + rx, hy + sa * rMid * ct + ry, hz + sa * rMid * st + rz + 0.015];
      const pT = [hx + ca * rOut, hy + sa * rOut * ct, hz + sa * rOut * st - 0.02];
      const part = k % 2 === 0 ? 1 : 2;
      appendTri(buf, px0, py0, pz0, pL[0], pL[1], pL[2], pT[0], pT[1], pT[2], part, 1.0, 1.0, 1.0, 0.15, 0.7, 1.0);
      appendTri(buf, px0, py0, pz0, pT[0], pT[1], pT[2], pR[0], pR[1], pR[2], part, 1.0, 1.0, 1.0, 0.15, 1.0, 0.7);
    }
    return mergeParts([buf]);
  }

  function buildDandelionPuffGeo() {
    const buf = makeBuf();
    const stemH = 0.64;
    const [hx, hy, hz] = addStem(buf, stemH, 0.05, -0.02, 0.012);
    for (let l = 0; l < 4; l++) {
      addBlade(buf, 0, 0.01, 0, 0.24, 0.068, 0.26, 0.14, l * 1.57 + 0.4, 0, 0, 0.30);
    }
    addDome(buf, hx, hy, hz, 0.036, 0.036, 0.036, 3, 1.0, 5);
    // Airy starburst gossamer puffball
    const rays = 12;
    for (let k = 0; k < rays; k++) {
      const phi = Math.acos(1 - 2 * (k + 0.5) / rays);
      const theta = k * 2.39996;
      const yaw = theta, pitch = PI * 0.5 - phi;
      addPetal(buf, hx, hy, hz, yaw, pitch, 0.145, 0.065, 0.01, k % 2 === 0 ? 2 : 1, 1.0);
    }
    return mergeParts([buf]);
  }

  function buildWheatEarGeo() {
    const buf = makeBuf();
    const stemH = 0.94;
    addStem(buf, stemH * 0.72, 0.12, 0.04, 0.013);
    addBlade(buf, 0, 0.05, 0, 0.52, 0.052, 0.22, 0.18, 0.4, 0, 0.05, 0.55);
    addBlade(buf, 0, 0.18, 0, 0.46, 0.048, 0.24, 0.20, 3.6, 0, 0.15, 0.62);
    // Nodding golden grain ear (5 overlapping plump husk pairs + awns)
    for (let k = 0; k < 5; k++) {
      const f = k / 4;
      const ex = 0.12 + f * 0.13, ey = stemH * 0.72 + f * 0.24 - f * f * 0.06, ez = 0.04 + f * 0.04;
      addDome(buf, ex, ey, ez, 0.042 * (1 - f * 0.25), 0.052, 0.036 * (1 - f * 0.25), k % 2 ? 2 : 1, 0.75 + f * 0.25, 5);
    }
    // Delicate golden beard awns at ear tip
    addBlade(buf, 0.24, stemH * 0.89, 0.08, 0.16, 0.025, 0.16, 0.08, 0.9, 2, 0.95, 1.0);
    return mergeParts([buf]);
  }

  function buildRosetteBloomGeo(layers = 2) {
    const buf = makeBuf();
    const stemH = 0.52;
    const [hx, hy, hz] = addStem(buf, stemH, 0.04, 0.02, 0.018);
    // Glossy foliage rosette
    for (let l = 0; l < 5; l++) {
      addBlade(buf, 0, 0.02, 0, 0.36, 0.125, 0.30, 0.18, (l / 5) * TAU, 0, 0.04, 0.45);
    }
    // Outer ring (9 petals)
    for (let k = 0; k < 9; k++) {
      addPetal(buf, hx, hy, hz, (k / 9) * TAU, 0.22, 0.18, 0.115, 0.035, 1, 0.95);
    }
    // Inner cupped ring (7 petals)
    if (layers >= 2) {
      for (let k = 0; k < 7; k++) {
        addPetal(buf, hx, hy + 0.025, hz, (k / 7) * TAU + 0.32, 0.62, 0.135, 0.095, 0.04, 2, 1.0);
      }
    }
    addDome(buf, hx, hy + 0.045, hz, 0.048, 0.038, 0.048, 3, 1.0, 5);
    return mergeParts([buf]);
  }

  function buildHollyClusterGeo() {
    const buf = makeBuf();
    for (let l = 0; l < 7; l++) {
      const yaw = (l / 7) * TAU;
      addBlade(buf, Math.cos(yaw) * 0.06, 0.02, Math.sin(yaw) * 0.06, 0.42, 0.16, 0.32, 0.16, yaw, 0, 0.04, 0.42);
    }
    // Snow-dusted leaf tips + vibrant crimson winter holly berries
    const berries = [[0, 0.34, 0], [0.09, 0.30, 0.06], [-0.08, 0.31, 0.05], [0.03, 0.29, -0.09], [-0.06, 0.28, -0.07]];
    for (const [bx, by, bz] of berries) {
      addDome(buf, bx, by, bz, 0.042, 0.042, 0.042, 3, 0.62, 5);
    }
    addDome(buf, 0.12, 0.24, -0.04, 0.08, 0.03, 0.08, 1, 0.48, 5);
    return mergeParts([buf]);
  }

  function buildWaterLilyGeo() {
    const buf = makeBuf();
    // Notched circular floating lily pad (y = 0.01)
    const segs = 10, padR = 0.34;
    for (let k = 0; k < segs - 1; k++) {
      const a0 = 0.22 + (k / segs) * TAU;
      const a1 = 0.22 + ((k + 1) / segs) * TAU;
      appendTri(buf,
        0, 0.012, 0,
        Math.cos(a0) * padR, 0.01, Math.sin(a0) * padR,
        Math.cos(a1) * padR, 0.01, Math.sin(a1) * padR,
        0, 0.15, 0.25, 0.25, 0.25, 0.85, 0.85);
    }
    // Outer cupped lotus petals (8)
    for (let k = 0; k < 8; k++) {
      addPetal(buf, 0, 0.03, 0, (k / 8) * TAU, 0.36, 0.18, 0.095, 0.05, 1, 0.45);
    }
    // Inner luminous petals (6)
    for (let k = 0; k < 6; k++) {
      addPetal(buf, 0, 0.045, 0, (k / 6) * TAU + 0.26, 0.78, 0.135, 0.078, 0.045, 2, 0.55);
    }
    addDome(buf, 0, 0.075, 0, 0.045, 0.036, 0.045, 3, 0.55, 5);
    return mergeParts([buf]);
  }

  function buildReedPlumeGeo() {
    const buf = makeBuf();
    const stemH = 1.24;
    addStem(buf, stemH * 0.72, 0.14, 0.04, 0.015);
    for (let l = 0; l < 3; l++) {
      addBlade(buf, 0, 0.02, 0, 0.68, 0.055, 0.26, 0.22, l * 2.1 + 0.3, 0, 0.04, 0.55);
    }
    // Feathery multi-tuft sunlit plume
    for (let k = 0; k < 6; k++) {
      const f = k / 5;
      const px = 0.14 + f * 0.16, py = stemH * 0.72 + f * 0.36 - f * f * 0.08, pz = 0.04 + f * 0.05;
      const yaw = k * 1.45;
      addBlade(buf, px, py, pz, 0.22 * (1 - f * 0.3), 0.095 * (1 - f * 0.32), 0.18, 0.10, yaw, k % 2 === 0 ? 1 : 2, 0.78 + f * 0.22, 1.0);
    }
    return mergeParts([buf]);
  }

  function makeLayerGeometry(layer) {
    switch (layer.type) {
      case 'cupPetal': return buildCupPetalGeo(layer.petals || 5, layer.cupOpen ?? 0.5, layer.stemH || 0.60);
      case 'daisyRay': return buildDaisyRayGeo(layer.petals || 9, layer.petalLen || 0.16, layer.petalW || 0.055, layer.stemH || 0.58);
      case 'tallSpike': return buildTallSpikeGeo(layer.tiers || 5, layer.stemH || 0.80);
      case 'irisCrown': return buildIrisCrownGeo(layer.stemH || 0.86);
      case 'noddingBell': return buildNoddingBellGeo(layer.bells || 4, layer.stemH || 0.56);
      case 'hydrangeaShrub': return buildHydrangeaShrubGeo();
      case 'sunflower': return buildSunflowerGeo();
      case 'dandelionPuff': return buildDandelionPuffGeo();
      case 'wheatEar': return buildWheatEarGeo();
      case 'rosetteBloom': return buildRosetteBloomGeo(layer.layers || 2);
      case 'hollyCluster': return buildHollyClusterGeo();
      case 'waterLily': return buildWaterLilyGeo();
      case 'reedPlume': return buildReedPlumeGeo();
      default: return buildCupPetalGeo(5, 0.5, 0.6);
    }
  }

  /* ===================== UNIFIED SIGNAC POINTILLIST BOTANICAL SHADER ===================== */
  function makeFloraMaterial(uniforms, source, cfg, spec, isWater = false) {
    const sunDir = new T.Vector3(cfg.sun[0], cfg.sun[1], cfg.sun[2]).normalize();
    return new T.ShaderMaterial({
      uniforms: {
        ...uniforms,
        uHorizonColor: { value: source.horizonColor },
        uSunDir: { value: sunDir },
        uWindVec: { value: new T.Vector2(spec.wind[0], spec.wind[1]) },
        uIsWater: { value: isWater ? 1.0 : 0.0 },
        uNightGlow: { value: spec.nightGlow || 0.06 }
      },
      side: T.DoubleSide,
      toneMapped: false,
      vertexShader: `
        attribute float aPart, aFlex, aGrad;
        attribute vec3 aPetalCol, aLeafCol, aCenterCol;
        attribute vec4 aSeed;
        uniform float uTime, uTheme, uHover, uMotion, uIsWater;
        uniform vec3 uPointer;
        uniform vec4 uPulse;
        uniform vec2 uWindVec;
        varying vec3 vWorld, vNormalW, vPetalCol, vLeafCol, vCenterCol;
        varying float vPart, vGrad, vSeed, vLight;

        void main(){
          vec3 p = position;
          vec3 root = instanceMatrix[3].xyz;
          float t = uTime;
          float phase = aSeed.x * 6.283185;
          float windAmp = aSeed.y;

          if (uIsWater > 0.5) {
            // Exact wave equation matching worlds.js makeTerrain so water lilies stay glued to ripples!
            float w = sin(root.x * .76 + t * .64 + sin(root.z * .32)) * .042 + sin(root.z * .91 - t * .82) * .034;
            float dPtr = length(root.xz - uPointer.xz);
            w += sin(dPtr * 3.8 - t * 3.0) * exp(-dPtr * .32) * uHover * .055;
            if (uTheme > 10.5) {
              float side = step(0.0, root.x);
              float ang = atan(root.z + 16.0, root.x - mix(-24.0, 24.0, side));
              w += sin(ang * 7.0 + length(root.xz - vec2(mix(-24.0, 24.0, side), -16.0)) * .7 - t * mix(1.0, -1.0, side)) * .045;
            }
            p.y += w;
            p.x += sin(t * 0.75 + phase) * 0.025 * aFlex;
          } else {
            float gust = sin(dot(root.xz, uWindVec * 0.24) - t * (1.25 + length(uWindVec) * 0.55) + phase);
            float flutter = cos(t * 2.5 + root.x * 0.7 - root.z * 0.55 + phase) * 0.24;
            float bend = (gust + flutter) * 0.115 * windAmp * aFlex * aFlex;
            p.x += uWindVec.x * bend + sin(phase + t * 0.9) * uMotion * 0.04 * aFlex;
            p.z += uWindVec.y * bend;
            p.y -= min(0.18, abs(bend) * 0.28) * aFlex;
          }

          vec4 worldPos = instanceMatrix * vec4(p, 1.0);

          // Pointer brush parting & click pulse wave
          vec3 away = worldPos.xyz - uPointer;
          float push = exp(-dot(away, away) * 0.14) * uHover * aFlex;
          worldPos.xz += normalize(away.xz + vec2(0.0001)) * push * 0.28;
          float age = t - uPulse.w;
          float pulse = exp(-pow((length(worldPos.xz - uPulse.xz) - age * 5.5) * 1.4, 2.0)) * exp(-max(0.0, age) * 1.2) * step(0.0, age);
          worldPos.y += pulse * 0.26 * aFlex;

          vWorld = worldPos.xyz;
          vNormalW = normalize(mat3(instanceMatrix) * normal);
          vPetalCol = aPetalCol;
          vLeafCol = aLeafCol;
          vCenterCol = aCenterCol;
          vPart = aPart;
          vGrad = aGrad;
          vSeed = aSeed.x;
          vLight = push + pulse * 0.85;
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform float uTime, uHover, uFlash, uFlashStr, uNightGlow;
        uniform vec3 uPointer, uHorizonColor, uSunDir, uFlashPos, uFlashDir;
        uniform vec4 uPulse;
        varying vec3 vWorld, vNormalW, vPetalCol, vLeafCol, vCenterCol;
        varying float vPart, vGrad, vSeed, vLight;

        void main(){
          float camDist = length(cameraPosition - vWorld);
          vec3 n = normalize(gl_FrontFacing ? vNormalW : -vNormalW);
          float sunDot = dot(n, normalize(uSunDir)) * 0.5 + 0.5;
          float hemi = mix(0.80, 1.12, smoothstep(-0.4, 0.9, n.y));
          float shading = mix(0.76, 1.08, sunDot) * hemi;

          vec3 baseCol;
          if (vPart < 0.5) {
            // Darker soil-grounded root AO smoothly lifting into sunlit foliage tip
            baseCol = vLeafCol * mix(0.62, 1.12, vGrad);
          } else if (vPart < 1.5) {
            baseCol = vPetalCol * mix(0.86, 1.12, vGrad);
          } else if (vPart < 2.5) {
            baseCol = mix(vPetalCol, vec3(0.98, 0.96, 0.92), 0.30) * mix(0.90, 1.14, vGrad);
          } else {
            baseCol = vCenterCol * mix(0.84, 1.14, vGrad);
          }

          // Subtle Signac painterly oil-dab micro-variation
          float dab = 0.94 + 0.09 * sin(vWorld.x * 14.0 + vSeed * 43.0) * cos(vWorld.z * 14.0 - vWorld.y * 22.0);
          vec3 col = baseCol * shading * dab;

          // Gentle backlit petal translucency & moonlit flower shimmer
          if (vPart > 0.5) {
            col += vPetalCol * (0.06 + uNightGlow * 0.16) * vGrad;
          }

          // Live 3D flashlight spot glow matching worlds.js makeTerrain
          vec3 toFrag = vWorld - uFlashPos;
          float fDist = length(toFrag);
          float spotCos = dot(normalize(toFrag), normalize(uFlashDir));
          float spot = smoothstep(0.86, 0.975, spotCos) * exp(-fDist * 0.024) * uFlashStr;
          vec3 spotBoost = vPart > 0.5 ? (vPetalCol * 0.24 + vec3(0.14, 0.11, 0.06)) : vec3(0.12, 0.10, 0.06);
          col += spotBoost * spot;

          // Pointer hover warmth, click ring & lightning flash
          col += vec3(0.10, 0.075, 0.025) * vLight;
          col += vec3(0.14, 0.16, 0.24) * uFlash;

          // Exact horizon atmospheric mist fusion matching worlds.js makeTerrain
          col = mix(col, uHorizonColor * 1.02, smoothstep(68.0, 185.0, camDist) * 0.76);
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
        }
      `
    });
  }

  /* ===================== ORGANIC INSTANCED LAYER BUILDER ===================== */
  function buildInstancedLayer(index, geo, mat, maxCount, samplerFn) {
    const mesh = new T.InstancedMesh(geo, mat, maxCount);
    const petalCols = new Float32Array(maxCount * 3);
    const leafCols = new Float32Array(maxCount * 3);
    const centerCols = new Float32Array(maxCount * 3);
    const seeds = new Float32Array(maxCount * 4);
    const count = samplerFn(mesh, petalCols, leafCols, centerCols, seeds, maxCount);

    geo.setAttribute('aPetalCol', new T.InstancedBufferAttribute(petalCols, 3));
    geo.setAttribute('aLeafCol', new T.InstancedBufferAttribute(leafCols, 3));
    geo.setAttribute('aCenterCol', new T.InstancedBufferAttribute(centerCols, 3));
    geo.setAttribute('aSeed', new T.InstancedBufferAttribute(seeds, 4));
    mesh.count = count;
    mesh.frustumCulled = false;
    return mesh;
  }

  /* ===================== PAINTERLY SEASONAL LANDMARK TREES & SHRUBS ===================== */
  function makePainterlyCanopyTex(colorsHex, accentHex, seed, withBlossoms = false) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = colorsHex[0]; ctx.fillRect(0, 0, 256, 256);
    const cols = colorsHex.map(h => new T.Color(h));
    if (accentHex) cols.push(new T.Color(accentHex));
    const hexes = cols.map(co => '#' + co.getHexString());

    for (let i = 0; i < 420; i++) {
      ctx.fillStyle = hexes[i % hexes.length];
      ctx.globalAlpha = 0.55 + rnd(i + seed) * 0.38;
      ctx.beginPath();
      ctx.ellipse(
        rnd(i * 3 + seed) * 256, rnd(i * 3 + 1 + seed) * 256,
        6 + rnd(i * 5) * 14, 3.5 + rnd(i * 7) * 8,
        rnd(i * 11) * PI, 0, TAU
      );
      ctx.fill();
    }
    if (withBlossoms) {
      for (let i = 0; i < 90; i++) {
        ctx.fillStyle = i % 2 ? '#fff8f2' : hexes[0];
        ctx.globalAlpha = 0.72 + rnd(i * 13 + seed) * 0.25;
        ctx.beginPath();
        ctx.arc(rnd(i * 17 + seed) * 256, rnd(i * 19 + seed) * 256, 2.5 + rnd(i * 23) * 4.5, 0, TAU);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    return tex;
  }

  function makeBirchBarkTex(seed) {
    const c = document.createElement('canvas'); c.width = 128; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ddd7ca'; ctx.fillRect(0, 0, 128, 256);
    for (let i = 0; i < 45; i++) {
      ctx.fillStyle = i % 3 ? '#595248' : '#8c8376';
      ctx.globalAlpha = 0.45 + rnd(i + seed) * 0.35;
      ctx.fillRect(rnd(i * 7 + seed) * 110, rnd(i * 11 + seed) * 250, 10 + rnd(i * 13) * 26, 2 + rnd(i * 5) * 3.5);
    }
    ctx.globalAlpha = 1;
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    return tex;
  }

  function buildSeasonalLandmarks(index, cfg, source, cottage, terrainHeight, wetScenes, disposables) {
    const spec = FLORA_SPECS[index];
    const group = new T.Group();
    group.name = 'seasonal-3d-landmarks';
    const b = cfg.bounds;
    const swayTrees = [];

    const mainTex = makePainterlyCanopyTex(spec.canopyCols, '#' + source.landAccent.getHexString(), index * 73 + 5,
      ['cherryCoastal', 'snowFirPlum', 'aquaMagnolia', 'wisteriaStar'].includes(spec.treeStyle));
    const altTex = makePainterlyCanopyTex(spec.altCanopyCols, '#' + source.landB.getHexString(), index * 73 + 29,
      spec.treeStyle === 'snowFirPlum');
    const rockTex = makePainterlyCanopyTex([cfg.rockColor, '#' + source.landB.getHexString(), '#' + source.landA.getHexString()], null, index * 73 + 47, false);
    disposables.push(mainTex, altTex, rockTex);

    let trunkMat;
    if (spec.treeStyle === 'birchLinden' || spec.treeStyle === 'aquaMagnolia') {
      const birchTex = makeBirchBarkTex(index * 19 + 3);
      disposables.push(birchTex);
      trunkMat = new T.MeshStandardMaterial({ color: '#ffffff', map: birchTex, roughness: 0.88 });
    } else {
      trunkMat = new T.MeshStandardMaterial({ color: spec.trunkCol, roughness: 0.90 });
    }
    const leafMat = new T.MeshStandardMaterial({ color: '#ffffff', map: mainTex, roughness: 0.78 });
    const leafAltMat = new T.MeshStandardMaterial({ color: '#ffffff', map: altTex, roughness: 0.80 });
    const rockMat = new T.MeshStandardMaterial({ color: '#ffffff', map: rockTex, roughness: 0.86, flatShading: true });
    const snowCapMat = new T.MeshStandardMaterial({ color: '#edf5ff', roughness: 0.72 });
    const blossomMat = new T.MeshStandardMaterial({
      color: spec.treeStyle === 'snowFirPlum' ? '#e66e80' : spec.treeStyle === 'wisteriaStar' ? '#c8b2f8' : '#fce4e4',
      roughness: 0.68
    });
    disposables.push(trunkMat, leafMat, leafAltMat, rockMat, snowCapMat, blossomMat);

    const trunkGeo = new T.CylinderGeometry(0.13, 0.25, 2.5, 8);
    const branchGeo = new T.CylinderGeometry(0.06, 0.12, 1.5, 6);
    const canopyGeo = new T.DodecahedronGeometry(1.30, 1);
    const pineGeo = new T.ConeGeometry(1.25, 2.9, 9);
    const cypressGeo = new T.ConeGeometry(0.75, 4.6, 8);
    const rockGeo = new T.DodecahedronGeometry(0.85, 1);
    const drapeGeo = new T.ConeGeometry(0.32, 1.85, 6);
    disposables.push(trunkGeo, branchGeo, canopyGeo, pineGeo, cypressGeo, rockGeo, drapeGeo);

    for (let i = 0; i < 36; i++) {
      const ang = (i / 36) * TAU + rnd(i * 19 + index * 7) * 0.18;
      const radX = (b.maxX - b.minX) * 0.56 + 4.5 + rnd(i * 23 + index) * 20;
      const radZ = (b.maxZ - b.minZ) * 0.56 + 4.5 + rnd(i * 29 + index) * 20;
      const cx = (b.minX + b.maxX) * 0.5 + Math.cos(ang) * radX;
      const cz = (b.minZ + b.maxZ) * 0.5 + Math.sin(ang) * radZ;
      if (cz < b.minZ - 2 && Math.abs(cx) < 24) continue;
      const h = terrainHeight(index, cx, cz);
      if (wetScenes.includes(index) && h < 0.12) continue;
      if (cottage && cottage.excludesPoint(cx, cz, 2.8)) continue;

      const isRock = (cfg.style === 'desert' && i % 2 === 0) || (cfg.style === 'moonBay' && i % 3 !== 0) || i % 4 === 0;
      if (isRock) {
        const rock = new T.Mesh(rockGeo, rockMat);
        const sx = 0.8 + rnd(i * 7) * 1.4, sy = 0.55 + rnd(i * 11) * 0.85, sz = 0.8 + rnd(i * 13) * 1.3;
        rock.scale.set(sx, sy, sz);
        rock.position.set(cx, h + sy * 0.30, cz);
        rock.rotation.set(rnd(i) * 0.4, rnd(i * 3) * PI, rnd(i * 5) * 0.4);
        group.add(rock);
        continue;
      }

      const tree = new T.Group();
      const sc = 0.88 + rnd(i * 31 + index) * 0.92;
      tree.position.set(cx, h - 0.12, cz);
      tree.rotation.y = rnd(i * 17 + index) * TAU;
      tree.scale.setScalar(sc);

      const trunk = new T.Mesh(trunkGeo, trunkMat);
      trunk.position.y = 1.25;
      tree.add(trunk);

      const crown = new T.Group();
      crown.userData.phase = rnd(i * 41 + index) * TAU;

      switch (spec.treeStyle) {
        case 'cherryCoastal': {
          if (i % 3 === 0) {
            const p1 = new T.Mesh(pineGeo, leafAltMat); p1.position.y = 2.8;
            const p2 = new T.Mesh(pineGeo, leafAltMat); p2.scale.set(0.75, 0.78, 0.75); p2.position.y = 4.0;
            crown.add(p1, p2);
          } else {
            // Spreading spring cherry blossom boughs
            const b1 = new T.Mesh(branchGeo, trunkMat); b1.position.set(0.45, 2.35, 0.15); b1.rotation.z = -0.58;
            const b2 = new T.Mesh(branchGeo, trunkMat); b2.position.set(-0.48, 2.25, -0.18); b2.rotation.z = 0.62;
            const c1 = new T.Mesh(canopyGeo, leafMat); c1.position.set(0, 3.35, 0); c1.scale.set(1.45, 0.78, 1.35);
            const c2 = new T.Mesh(canopyGeo, leafMat); c2.position.set(0.95, 2.95, 0.35); c2.scale.set(0.95, 0.64, 0.90);
            const c3 = new T.Mesh(canopyGeo, leafMat); c3.position.set(-0.92, 2.85, -0.32); c3.scale.set(0.92, 0.62, 0.88);
            crown.add(b1, b2, c1, c2, c3);
          }
          break;
        }
        case 'weepingWillow': {
          const c1 = new T.Mesh(canopyGeo, leafMat); c1.position.set(0, 3.15, 0); c1.scale.set(1.38, 0.95, 1.35);
          crown.add(c1);
          for (let k = 0; k < 6; k++) {
            const a = (k / 6) * TAU;
            const d = new T.Mesh(drapeGeo, k % 2 ? leafMat : leafAltMat);
            d.rotation.x = PI;
            d.position.set(Math.cos(a) * 1.05, 1.95, Math.sin(a) * 1.05);
            d.scale.set(0.85, 1.15, 0.85);
            crown.add(d);
          }
          break;
        }
        case 'birchLinden': {
          trunk.scale.set(0.75, 1.15, 0.75);
          const c1 = new T.Mesh(canopyGeo, leafMat); c1.position.set(0, 3.35, 0); c1.scale.set(1.12, 1.18, 1.08);
          const c2 = new T.Mesh(canopyGeo, leafAltMat); c2.position.set(0.62, 2.85, 0.30); c2.scale.set(0.76, 0.82, 0.76);
          const c3 = new T.Mesh(canopyGeo, leafMat); c3.position.set(-0.55, 3.0, -0.35); c3.scale.set(0.72, 0.78, 0.72);
          crown.add(c1, c2, c3);
          break;
        }
        case 'coastalPine': {
          const p1 = new T.Mesh(pineGeo, leafMat); p1.position.y = 2.85; p1.scale.set(1.15, 0.92, 1.15);
          const p2 = new T.Mesh(pineGeo, leafMat); p2.position.y = 4.05; p2.scale.set(0.82, 0.78, 0.82);
          const tuft = new T.Mesh(canopyGeo, leafAltMat); tuft.position.set(0.45, 2.4, 0.25); tuft.scale.set(0.82, 0.52, 0.82);
          crown.add(p1, p2, tuft);
          break;
        }
        case 'acaciaDesert': {
          const b1 = new T.Mesh(branchGeo, trunkMat); b1.position.set(0.55, 2.35, 0.12); b1.rotation.z = -0.68;
          const b2 = new T.Mesh(branchGeo, trunkMat); b2.position.set(-0.52, 2.25, -0.15); b2.rotation.z = 0.65;
          // Wide flat sunlit acacia umbrella crown
          const c1 = new T.Mesh(canopyGeo, leafMat); c1.position.set(0, 3.15, 0); c1.scale.set(1.95, 0.48, 1.65);
          const c2 = new T.Mesh(canopyGeo, leafAltMat); c2.position.set(0.85, 2.95, 0.25); c2.scale.set(1.15, 0.38, 1.05);
          crown.add(b1, b2, c1, c2);
          break;
        }
        case 'cypressOrchard': {
          if (i % 2 === 0) {
            const cy = new T.Mesh(cypressGeo, leafMat); cy.position.y = 3.25;
            crown.add(cy);
          } else {
            const c1 = new T.Mesh(canopyGeo, leafAltMat); c1.position.set(0, 3.05, 0); c1.scale.set(1.22, 0.92, 1.18);
            const c2 = new T.Mesh(canopyGeo, leafMat); c2.position.set(0.65, 2.68, 0.25); c2.scale.set(0.75, 0.68, 0.75);
            crown.add(c1, c2);
          }
          break;
        }
        case 'autumnMaple': {
          const b1 = new T.Mesh(branchGeo, trunkMat); b1.position.set(0.42, 2.30, 0.10); b1.rotation.z = -0.55;
          const b2 = new T.Mesh(branchGeo, trunkMat); b2.position.set(-0.42, 2.20, -0.12); b2.rotation.z = 0.55;
          // Layered Japanese maple foliage tiers
          const t1 = new T.Mesh(canopyGeo, leafMat); t1.position.set(0, 3.45, 0); t1.scale.set(1.48, 0.52, 1.38);
          const t2 = new T.Mesh(canopyGeo, leafAltMat); t2.position.set(0.88, 2.85, 0.35); t2.scale.set(1.05, 0.44, 0.95);
          const t3 = new T.Mesh(canopyGeo, leafMat); t3.position.set(-0.82, 2.65, -0.32); t3.scale.set(0.98, 0.42, 0.92);
          crown.add(b1, b2, t1, t2, t3);
          break;
        }
        case 'stormCypress': {
          tree.rotation.z = -0.10;
          const cy1 = new T.Mesh(cypressGeo, leafMat); cy1.position.y = 3.2; cy1.scale.set(1.1, 1.05, 1.1);
          const c2 = new T.Mesh(canopyGeo, leafAltMat); c2.position.set(-0.55, 2.6, 0.25); c2.scale.set(0.85, 0.68, 0.82);
          crown.add(cy1, c2);
          break;
        }
        case 'highlandLarch': {
          tree.rotation.z = -0.07;
          const p1 = new T.Mesh(pineGeo, leafMat); p1.position.y = 2.9; p1.scale.set(1.12, 1.02, 1.12);
          const p2 = new T.Mesh(pineGeo, leafAltMat); p2.position.y = 4.15; p2.scale.set(0.76, 0.82, 0.76);
          crown.add(p1, p2);
          break;
        }
        case 'snowFirPlum': {
          if (i % 3 === 1) {
            // Gnarled winter plum blossom tree (寒梅)
            const b1 = new T.Mesh(branchGeo, trunkMat); b1.position.set(0.48, 2.25, 0.14); b1.rotation.z = -0.72;
            const b2 = new T.Mesh(branchGeo, trunkMat); b2.position.set(-0.46, 2.40, -0.16); b2.rotation.z = 0.68;
            const c1 = new T.Mesh(canopyGeo, leafAltMat); c1.position.set(0.75, 2.95, 0.25); c1.scale.set(0.88, 0.56, 0.85);
            const c2 = new T.Mesh(canopyGeo, blossomMat); c2.position.set(-0.68, 3.15, -0.22); c2.scale.set(0.82, 0.54, 0.80);
            const c3 = new T.Mesh(canopyGeo, leafAltMat); c3.position.set(0.05, 3.55, 0.05); c3.scale.set(0.78, 0.52, 0.76);
            crown.add(b1, b2, c1, c2, c3);
          } else {
            // Snow-draped alpine spruce fir
            const p1 = new T.Mesh(pineGeo, leafMat); p1.position.y = 2.85;
            const p2 = new T.Mesh(pineGeo, leafMat); p2.position.y = 4.05; p2.scale.set(0.76, 0.78, 0.76);
            const cap = new T.Mesh(new T.ConeGeometry(0.68, 1.25, 8), snowCapMat); cap.position.y = 4.82;
            disposables.push(cap.geometry);
            crown.add(p1, p2, cap);
          }
          break;
        }
        case 'aquaMagnolia': {
          trunk.scale.set(0.8, 1.05, 0.8);
          const c1 = new T.Mesh(canopyGeo, leafMat); c1.position.set(0, 3.25, 0); c1.scale.set(1.26, 0.88, 1.22);
          const c2 = new T.Mesh(canopyGeo, leafAltMat); c2.position.set(0.72, 2.75, 0.30); c2.scale.set(0.82, 0.68, 0.80);
          const c3 = new T.Mesh(canopyGeo, leafMat); c3.position.set(-0.66, 2.90, -0.28); c3.scale.set(0.78, 0.66, 0.76);
          crown.add(c1, c2, c3);
          break;
        }
        default: { // wisteriaStar (Pisces)
          const c1 = new T.Mesh(canopyGeo, leafAltMat); c1.position.set(0, 3.25, 0); c1.scale.set(1.36, 0.78, 1.32);
          crown.add(c1);
          // Cascading lavender wisteria blossom racemes
          for (let k = 0; k < 7; k++) {
            const a = (k / 7) * TAU;
            const r = 0.75 + (k % 2) * 0.32;
            const raceme = new T.Mesh(drapeGeo, k % 2 ? leafMat : blossomMat);
            raceme.rotation.x = PI;
            raceme.position.set(Math.cos(a) * r, 2.15 - (k % 2) * 0.2, Math.sin(a) * r);
            raceme.scale.set(0.72, 0.95 + (k % 3) * 0.18, 0.72);
            crown.add(raceme);
          }
          break;
        }
      }

      tree.add(crown);
      swayTrees.push(crown);
      group.add(tree);
    }

    return { group, swayTrees };
  }

  /* ===================== MAIN ENTRY: CREATE SEASONAL FLORA FOR ZODIAC WORLD ===================== */
  function create(index, { uniforms, source, cfg, cottage, terrainHeight, surfaceHeight, wetScenes }) {
    const spec = FLORA_SPECS[index] || FLORA_SPECS[0];
    const plantsGroup = new T.Group();
    plantsGroup.name = 'volumetric-seasonal-flora';
    const disposables = [];

    const landMat = makeFloraMaterial(uniforms, source, cfg, spec, false);
    const waterMat = makeFloraMaterial(uniforms, source, cfg, spec, true);
    disposables.push(landMat, waterMat);

    const dummy = new T.Object3D();
    const upVec = new T.Vector3(0, 1, 0), surfNorm = new T.Vector3(), blendUp = new T.Vector3();
    const quatSlope = new T.Quaternion(), quatYaw = new T.Quaternion();
    const tmpCol = new T.Color(), baseCol = new T.Color(), projCol = new T.Color();
    const spawnX = cfg.spawn[0], spawnZ = cfg.spawn[1];
    const isWetWorld = wetScenes.includes(index);

    function sampleNormal(x, z, out) {
      const e = 0.35;
      const hx0 = terrainHeight(index, x - e, z), hx1 = terrainHeight(index, x + e, z);
      const hz0 = terrainHeight(index, x, z - e), hz1 = terrainHeight(index, x, z + e);
      return out.set(hx0 - hx1, 2 * e, hz0 - hz1).normalize();
    }

    function orientOnTerrain(x, h, z, yaw, scaleX, scaleY, scaleZ, slopeTilt = 0.32) {
      sampleNormal(x, z, surfNorm);
      blendUp.copy(upVec).lerp(surfNorm, slopeTilt).normalize();
      quatSlope.setFromUnitVectors(upVec, blendUp);
      quatYaw.setFromAxisAngle(upVec, yaw);
      dummy.position.set(x, h - 0.03, z);
      dummy.quaternion.copy(quatSlope).multiply(quatYaw);
      dummy.scale.set(scaleX, scaleY, scaleZ);
      dummy.updateMatrix();
      return surfNorm.y;
    }

    // 1. Seasonal Ground Cover & Tapered Botanical Grass Tufts
    const grassGeo = buildGrassTuftGeo(spec.grassStyle, spec.grassHeight);
    disposables.push(grassGeo);
    const grassColors = spec.grassColors.map(h => new T.Color(h));

    const grassMesh = buildInstancedLayer(index, grassGeo, landMat, spec.grassCount, (mesh, pCols, lCols, cCols, seeds, maxN) => {
      let count = 0;
      const maxAttempts = maxN * 4;
      for (let i = 0; i < maxAttempts && count < maxN; i++) {
        // 55% concentrated in playable foreground & midground; 45% across wider meadow
        const near = i % 10 < 6;
        const x = near ? (rnd(i * 3 + 1200 + index * 50) - 0.5) * 66 : (rnd(i * 3 + 1200 + index * 50) - 0.5) * 136;
        const z = near ? 44 - rnd(i * 3 + 1201 + index * 13) * 68 : 56 - rnd(i * 3 + 1201 + index * 13) * 144;
        const h = terrainHeight(index, x, z);
        if (isWetWorld && h < 0.14) continue;
        if (!isWetWorld && spec.grassStyle === 'desert' && h > 3.6 && rnd(i + 77) > 0.25) continue;
        if (cottage && cottage.excludesPoint(x, z, 0.45)) continue;
        const ny = sampleNormal(x, z, surfNorm).y;
        if (ny < 0.76) continue;

        const sc = 0.62 + rnd(i + 33) * 0.85;
        orientOnTerrain(x, h, z, rnd(i + 71) * TAU, sc, sc * (0.85 + rnd(i + 41) * 0.45), sc, 0.35);
        mesh.setMatrixAt(count, dummy.matrix);

        source.projectColor(x, h, z, projCol);
        baseCol.copy(grassColors[count % grassColors.length]);
        baseCol.lerp(projCol, 0.48); // Seamless Signac ground color integration
        lCols.set(baseCol.toArray(), count * 3);
        pCols.set(baseCol.toArray(), count * 3);
        cCols.set(baseCol.toArray(), count * 3);
        seeds.set([rnd(i + 19), 0.75 + rnd(i + 23) * 0.55, 0.0, 0.0], count * 4);
        count++;
      }
      return count;
    });
    grassMesh.name = 'seasonal-ground-tufts';
    plantsGroup.add(grassMesh);

    // 2. Seasonal 3D Flower Species & Aquatic Water Lilies
    const layerStats = [];
    for (let li = 0; li < spec.layers.length; li++) {
      const layer = spec.layers[li];
      const geo = makeLayerGeometry(layer);
      disposables.push(geo);

      const pPalette = layer.petalsCol.map(h => new T.Color(h));
      const lPalette = layer.leafCol.map(h => new T.Color(h));
      const cPalette = layer.centerCol.map(h => new T.Color(h));
      const isWater = layer.zone === 'water';
      const mat = isWater ? waterMat : landMat;
      const gardenBonus = (layer.garden && cottage) ? 44 : 0;
      const totalCap = layer.count + gardenBonus;

      const mesh = buildInstancedLayer(index, geo, mat, totalCap, (instMesh, pCols, lCols, cCols, seeds, maxN) => {
        let count = 0;

        // Helper to commit one flower instance
        const pushFlower = (x, h, z, seedBase, scaleBoost = 1.0) => {
          const sc = lerp(layer.scale[0], layer.scale[1], rnd(seedBase + 31)) * scaleBoost;
          const yaw = rnd(seedBase + 53) * TAU;
          if (isWater) {
            dummy.position.set(x, 0.055, z);
            dummy.rotation.set(0, yaw, 0);
            dummy.scale.set(sc, sc, sc);
            dummy.updateMatrix();
          } else {
            orientOnTerrain(x, h, z, yaw, sc, sc * (0.90 + rnd(seedBase + 61) * 0.24), sc, 0.28);
          }
          instMesh.setMatrixAt(count, dummy.matrix);

          source.projectColor(x, isWater ? 0.05 : h, z, projCol);
          // Blend petal 15% with painting's local Signac color so it feels natively painted into the light!
          tmpCol.copy(pPalette[Math.floor(rnd(seedBase + 11) * pPalette.length)]);
          tmpCol.lerp(projCol, isWater ? 0.10 : 0.16);
          pCols.set(tmpCol.toArray(), count * 3);

          // Blend stem/leaf 44% with terrain so roots merge seamlessly with soil & grass!
          baseCol.copy(lPalette[Math.floor(rnd(seedBase + 17) * lPalette.length)]);
          baseCol.lerp(projCol, isWater ? 0.22 : 0.44);
          lCols.set(baseCol.toArray(), count * 3);

          tmpCol.copy(cPalette[Math.floor(rnd(seedBase + 23) * cPalette.length)]);
          cCols.set(tmpCol.toArray(), count * 3);

          seeds.set([rnd(seedBase + 29), 0.72 + rnd(seedBase + 37) * 0.56, 0.0, 0.0], count * 4);
          count++;
        };

        // 2a. Curated Cottage Perimeter Garden Border (nests cottage into seasonal blooms!)
        if (gardenBonus > 0 && cottage) {
          const cx = cottage.position.x, cz = cottage.position.z;
          const cosR = Math.cos(cottage.rotY), sinR = Math.sin(cottage.rotY);
          for (let g = 0; g < gardenBonus * 6 && count < gardenBonus; g++) {
            const ang = rnd(g * 7 + index * 101 + li * 37) * TAU;
            const rad = 4.2 + rnd(g * 11 + index * 71 + li * 19) * 4.4;
            const wx = cx + Math.cos(ang) * rad;
            const wz = cz + Math.sin(ang) * rad;
            if (cottage.excludesPoint(wx, wz, 0.35)) continue;
            if (!cottage.excludesPoint(wx, wz, 3.8)) continue;
            // Keep open doorway front walkway clear
            const dx = wx - cx, dz = wz - cz;
            const lx = dx * cosR - dz * sinR;
            const lz = dx * sinR + dz * cosR;
            if (lz > 1.8 && Math.abs(lx) < 2.0) continue;
            const h = terrainHeight(index, wx, wz);
            if (isWetWorld && h < 0.14) continue;
            if (sampleNormal(wx, wz, surfNorm).y < 0.78) continue;
            pushFlower(wx, h, wz, g * 13 + li * 997 + index * 409, 1.04);
          }
        }

        // 2b. Organic Multi-Octave Ecological Meadow / Shoreline / Aquatic Distribution
        const maxAttempts = layer.count * 12;
        for (let i = 0; i < maxAttempts && count < maxN; i++) {
          const sBase = i * 5 + li * 10007 + index * 3137;
          let x, z;
          if (isWater) {
            x = (rnd(sBase + 1) - 0.5) * 68;
            z = 22 - rnd(sBase + 2) * 64; // Shallow bay foreground & midground [-42, 22]
          } else {
            const inPlay = i % 10 < 7;
            x = inPlay ? (rnd(sBase + 1) - 0.5) * 56 : (rnd(sBase + 1) - 0.5) * 118;
            z = inPlay ? 40 - rnd(sBase + 2) * 62 : 52 - rnd(sBase + 2) * 128;
          }

          const h = terrainHeight(index, x, z);

          if (isWater) {
            if (h > -0.10 || h < -2.3) continue;
          } else {
            if (isWetWorld && h < 0.14) continue;
            if (layer.zone === 'shore' && (h < 0.10 || h > 1.35)) continue;
            if (layer.zone === 'shorePref' && h > 1.6 && rnd(sBase + 3) > 0.38) continue;
            if (layer.zone === 'oasis' && h > 3.3 && rnd(sBase + 3) > 0.16) continue;
            if (cottage && cottage.excludesPoint(x, z, 0.50)) continue;
            if (Math.hypot(x - spawnX, z - spawnZ) < 1.55) continue;
            if (sampleNormal(x, z, surfNorm).y < 0.78) continue;
          }

          // Natural organic drifting meadow patches (with sparse solo blooms outside patches)
          const pf = patchField(x, z, layer.patchFreq, index * 3.7 + li * 1.9);
          if (pf < layer.thresh && rnd(sBase + 4) > 0.12) continue;

          pushFlower(x, h, z, sBase, 1.0);
        }
        return count;
      });

      mesh.name = 'seasonal-flora-' + layer.type + '-' + li;
      plantsGroup.add(mesh);
      layerStats.push({ type: layer.type, count: mesh.count });
    }

    // 3. Seasonal Landmark Trees & Flowering Shrubs
    const { group: landmarksGroup, swayTrees } = buildSeasonalLandmarks(
      index, cfg, source, cottage, terrainHeight, wetScenes, disposables
    );

    const windMag = Math.hypot(spec.wind[0], spec.wind[1]);

    return {
      plantsGroup,
      landmarksGroup,
      update(time) {
        const amp = 0.014 + windMag * 0.012;
        for (let i = 0; i < swayTrees.length; i++) {
          const c = swayTrees[i];
          const ph = c.userData.phase;
          c.rotation.z = Math.sin(time * 0.95 + ph) * amp;
          c.rotation.x = Math.cos(time * 0.72 + ph * 1.3) * amp * 0.65;
        }
      },
      stats() {
        return {
          season: spec.season,
          species: spec.species.slice(),
          treeStyle: spec.treeStyle,
          grassCount: grassMesh.count,
          layers: layerStats.slice(),
          totalInstances: grassMesh.count + layerStats.reduce((s, l) => s + l.count, 0)
        };
      },
      dispose() {
        disposables.forEach(d => d?.dispose?.());
      }
    };
  }

  return { FLORA_SPECS, create };
})();
