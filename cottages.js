/* Twelve distinct pastel coastal/Japanese multi-story zodiac cottages with walk-in cozy 1F rooms (bookshelf, bed, sofa, flowing curtains, dreamy lighting, and zodiac centerpiece). */
window.ZodiacCottages = (() => {
  'use strict';
  const T = THREE, PI = Math.PI;
  const clamp = T.MathUtils.clamp;

  function rnd(seed) {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  /* ===================== 12 DISTINCT ZODIAC ARCHITECTURAL THEMES ===================== */
  const STYLES = [
    {
      name: '珊瑚风铃屋', glyph: '♈', archStyle: 'seaside3F', signLabel: '珊瑚风铃',
      W: 6.6, stories: 3,
      wall: '#ee8e9c', wallAlt: '#f7c2ca', trim: '#6bcbb9', awning: '#6fd0be', awningAlt: '#e89d8b',
      roof: '#5db8aa', roofAlt: '#4b9c90', wood: '#b98252', floor: '#c99362',
      quilt: '#f3a68e', quiltAlt: '#fce4d6', sofa: '#f7e5cf', cushion: '#e9896e',
      curtain: '#fff1e4', curtainGlow: '#ffd7b0', rug: '#f0c4a2', lightColor: '#ffcf8a', shaftColor: '#ffe2b0',
      preferSide: 1, whisper: '推开白羊座的三层珊瑚风铃屋，海风与暖光迎面而来'
    },
    {
      name: '苔绿烘焙坊', glyph: '♉', archStyle: 'greenhouse2F', signLabel: '苔绿烘焙',
      W: 7.4, stories: 2,
      wall: '#9bb895', wallAlt: '#dce5d5', trim: '#f5e2ba', awning: '#d8886e', awningAlt: '#f4dfb6',
      roof: '#c4745a', roofAlt: '#a55b44', wood: '#8f6b4a', floor: '#a87d56',
      quilt: '#9ec0a1', quiltAlt: '#e4efe0', sofa: '#e8e3d1', cushion: '#7fa886',
      curtain: '#eef7ee', curtainGlow: '#d2f0d4', rug: '#b9cfb2', lightColor: '#ffd494', shaftColor: '#e4f2cf',
      preferSide: -1, whisper: '走进金牛座的苔绿烘焙坊，花房玻璃外细雨轻敲屋檐'
    },
    {
      name: '云朵双子书屋', glyph: '♊', archStyle: 'twinTower', signLabel: '双子书屋',
      W: 7.0, stories: 3,
      wall: '#89b7e2', wallAlt: '#f4dc8e', trim: '#62b5b8', awning: '#f5dc8c', awningAlt: '#77b7db',
      roof: '#5d8eb8', roofAlt: '#497399', wood: '#c8a678', floor: '#d6b485',
      quilt: '#b3cde8', quiltAlt: '#f7f1d5', sofa: '#dce8f4', cushion: '#f0cf7b',
      curtain: '#f7fbff', curtainGlow: '#ffeec2', rug: '#d2e2ef', lightColor: '#ffe0a3', shaftColor: '#fff1c8',
      preferSide: 1, whisper: '踏入双子座的云朵双子书屋，双塔阁楼间飘来纸墨清香'
    },
    {
      name: '贝壳潮汐茶屋', glyph: '♋', archStyle: 'coastalPorthole', signLabel: '贝壳茶屋',
      W: 6.8, stories: 2,
      wall: '#98b2d9', wallAlt: '#e7edf7', trim: '#f2b8c6', awning: '#f2b8c6', awningAlt: '#fbf3f6',
      roof: '#627eab', roofAlt: '#4c658f', wood: '#a79582', floor: '#bda994',
      quilt: '#b8cbe8', quiltAlt: '#f2eef8', sofa: '#e5e3f2', cushion: '#f0a8ba',
      curtain: '#f4f6ff', curtainGlow: '#d7e4ff', rug: '#cbd4e8', lightColor: '#ffdfb0', shaftColor: '#d9e6ff',
      preferSide: -1, whisper: '走进巨蟹座的贝壳潮汐茶屋，舷窗外海浪轻拍着月光'
    },
    {
      name: '向阳剧场屋', glyph: '♌', archStyle: 'marqueeVilla', signLabel: '向阳剧场',
      W: 6.6, stories: 3,
      wall: '#f2b866', wallAlt: '#fce4b8', trim: '#489aa3', awning: '#e06e58', awningAlt: '#f7d07a',
      roof: '#3f858d', roofAlt: '#2e6970', wood: '#b87d42', floor: '#c98e52',
      quilt: '#f4c56a', quiltAlt: '#fef0cc', sofa: '#f7e5c3', cushion: '#e69848',
      curtain: '#fff5dc', curtainGlow: '#ffd88a', rug: '#f0cc8b', lightColor: '#ffd17a', shaftColor: '#ffe39e',
      preferSide: 1, whisper: '步入狮子座的向阳剧场屋，金色阳台下满室都是暖阳气息'
    },
    {
      name: '麦穗标本画室', glyph: '♍', archStyle: 'dormerAtelier', signLabel: '麦穗画室',
      W: 7.0, stories: 2,
      wall: '#f3ebd8', wallAlt: '#e6dcbd', trim: '#7e9c72', awning: '#88a87b', awningAlt: '#f2e8cf',
      roof: '#7c8c5b', roofAlt: '#617044', wood: '#bfa275', floor: '#cca97a',
      quilt: '#e3d59c', quiltAlt: '#faf6e3', sofa: '#ede8d5', cushion: '#a9b578',
      curtain: '#fcf9ee', curtainGlow: '#f5e8ba', rug: '#dcd3ad', lightColor: '#ffd996', shaftColor: '#f7ebc2',
      preferSide: -1, whisper: '走进处女座的麦穗标本画室，老虎窗下草木标本静静舒展'
    },
    {
      name: '红枫对称咖啡馆', glyph: '♎', archStyle: 'symCafe', signLabel: '红枫咖啡',
      W: 7.2, stories: 2,
      wall: '#e39688', wallAlt: '#f8e6de', trim: '#fbf2e6', awning: '#c45b43', awningAlt: '#fbf2e6',
      roof: '#b8543d', roofAlt: '#943c28', wood: '#9e6246', floor: '#b37556',
      quilt: '#e89d88', quiltAlt: '#fce6dc', sofa: '#f2dcd4', cushion: '#d9785e',
      curtain: '#fff0e6', curtainGlow: '#ffc9a6', rug: '#e6b8a2', lightColor: '#ffca85', shaftColor: '#ffd9ad',
      preferSide: 1, whisper: '来到天秤座的红枫对称咖啡馆，双阳台与留声机正酝酿秋日暖意'
    },
    {
      name: '紫绒占星塔屋', glyph: '♏', archStyle: 'starTurret', signLabel: '紫绒占星',
      W: 6.8, stories: 3,
      wall: '#9a7eb8', wallAlt: '#d4c4e6', trim: '#dfb872', awning: '#5d4a7a', awningAlt: '#8c72b0',
      roof: '#4d3b69', roofAlt: '#382852', wood: '#7d6157', floor: '#947468',
      quilt: '#b99ad6', quiltAlt: '#ede2f7', sofa: '#e2d6ed', cushion: '#9b77bd',
      curtain: '#f5eeff', curtainGlow: '#e2c9ff', rug: '#cbb8de', lightColor: '#ffd099', shaftColor: '#e8d4ff',
      preferSide: -1, whisper: '躲进天蝎座的紫绒占星塔屋，尖顶观星塔把雷雨温柔挡在窗外'
    },
    {
      name: '逐风驿站木屋', glyph: '♐', archStyle: 'watchdeckLodge', signLabel: '逐风驿站',
      W: 7.0, stories: 2,
      wall: '#68b4b0', wallAlt: '#d8efed', trim: '#e38b5c', awning: '#e38b5c', awningAlt: '#f0c46c',
      roof: '#4b8a87', roofAlt: '#366b68', wood: '#b88856', floor: '#c79867',
      quilt: '#e8b67b', quiltAlt: '#faf0dc', sofa: '#e4efe9', cushion: '#de8e62',
      curtain: '#fff6e8', curtainGlow: '#ffe0b3', rug: '#d8ccb0', lightColor: '#ffd791', shaftColor: '#ffebb8',
      preferSide: 1, whisper: '走进射手座的逐风驿站木屋，屋顶观景台与彩旗正随长风轻扬'
    },
    {
      name: '雪顶钟楼山屋', glyph: '♑', archStyle: 'snowChalet', signLabel: '雪顶山屋',
      W: 6.8, stories: 2,
      wall: '#87a1bc', wallAlt: '#f5eee4', trim: '#f5eee4', awning: '#c96963', awningAlt: '#f5eee4',
      roof: '#52687d', roofAlt: '#3e5163', wood: '#8c694f', floor: '#a68062',
      quilt: '#d98a7c', quiltAlt: '#f7eee9', sofa: '#ebe3da', cushion: '#c97165',
      curtain: '#fcf8f2', curtainGlow: '#ffd8a8', rug: '#d6c4b6', lightColor: '#ffc67a', shaftColor: '#ffe0b5',
      preferSide: -1, whisper: '推开摩羯座的雪顶钟楼山屋，炉火噼啪作响，屋外飞雪静谧'
    },
    {
      name: '天青玻璃花房', glyph: '♒', archStyle: 'glassConservatory', signLabel: '天青花房',
      W: 6.8, stories: 3,
      wall: '#7bc8cf', wallAlt: '#e6f7f7', trim: '#f8fcfc', awning: '#f4e18c', awningAlt: '#7bc8cf',
      roof: '#5caab3', roofAlt: '#448c94', wood: '#b59d79', floor: '#c7b08d',
      quilt: '#9fd4d4', quiltAlt: '#eaf7f7', sofa: '#e2f2f2', cushion: '#7ebfbf',
      curtain: '#f0fcfc', curtainGlow: '#ccf2f0', rug: '#bfe0de', lightColor: '#ffe0a6', shaftColor: '#d9f5f2',
      preferSide: 1, whisper: '踏入水瓶座的天青玻璃花房，顶层玻璃穹顶盛满星光与绿意'
    },
    {
      name: '星纱梦境阁', glyph: '♓', archStyle: 'scallopPavilion', signLabel: '星纱梦阁',
      W: 6.6, stories: 2,
      wall: '#d9a5d9', wallAlt: '#f5e8f8', trim: '#8fa6e3', awning: '#9adbd5', awningAlt: '#f2c2e4',
      roof: '#7567a8', roofAlt: '#5c4e8f', wood: '#a38d8c', floor: '#b8a09d',
      quilt: '#c9b4e8', quiltAlt: '#f5eefc', sofa: '#ebe0f5', cushion: '#e0a6c8',
      curtain: '#faf2ff', curtainGlow: '#f2d4ff', rug: '#d8c5eb', lightColor: '#ffd6ab', shaftColor: '#f2dcff',
      preferSide: -1, whisper: '穿过双鱼座的月洞门步入星纱梦境阁，微光如海潮轻轻流淌'
    }
  ];

  /* ===================== PROCEDURAL COASTAL PASTEL TEXTURES ===================== */
  function makeClapboardTex(hex, seed) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = hex; ctx.fillRect(0, 0, 256, 256);
    const base = new T.Color(hex);
    const boards = 10, bh = 256 / boards;
    for (let i = 0; i < boards; i++) {
      const y = i * bh;
      const shade = base.clone().offsetHSL((rnd(i + seed) - 0.5) * 0.015, (rnd(i * 3 + seed) - 0.5) * 0.06, (rnd(i * 5 + seed) - 0.5) * 0.06);
      ctx.fillStyle = '#' + shade.getHexString();
      ctx.fillRect(0, y, 256, bh);
      // Subtle sun-bleached coastal paint variation
      for (let b = 0; b < 14; b++) {
        ctx.fillStyle = b % 2 ? 'rgba(255,250,242,0.11)' : 'rgba(65,35,30,0.07)';
        ctx.fillRect(rnd(i * 19 + b * 7 + seed) * 240, y + 2 + rnd(b * 3 + i) * (bh - 5), 14 + rnd(b * 11 + i) * 38, 3);
      }
      // Crisp horizontal clapboard shadow & top highlight
      ctx.fillStyle = 'rgba(40,22,25,0.22)';
      ctx.fillRect(0, y + bh - 2.2, 256, 2.2);
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.fillRect(0, y, 256, 1.4);
    }
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(2, 1.6);
    return tex;
  }

  function makeAwningTex(primaryHex, altHex, seed) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 128;
    const ctx = c.getContext('2d');
    const stripes = 12, sw = 256 / stripes;
    for (let i = 0; i < stripes; i++) {
      const x = i * sw;
      // Occasional weathered/accent panel rhythm like the reference awning
      const useAlt = (i % 4 === 2) || (i === stripes - 3);
      ctx.fillStyle = useAlt ? altHex : primaryHex;
      ctx.fillRect(x, 0, sw, 128);
      // Ribbed corrugated shadow & highlight
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(x + 1, 0, 3, 128);
      ctx.fillStyle = 'rgba(30,25,25,0.20)';
      ctx.fillRect(x + sw - 2.5, 0, 2.5, 128);
    }
    // Soft sun-bleached edge fade
    const grad = ctx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, 'rgba(255,255,255,0.12)');
    grad.addColorStop(1, 'rgba(40,30,30,0.14)');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 256, 128);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    return tex;
  }

  function makePlasterTex(hex, seed) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = hex; ctx.fillRect(0, 0, 256, 256);
    const col = new T.Color(hex);
    const warm = '#' + col.clone().offsetHSL(0.01, 0.04, -0.04).getHexString();
    const light = '#' + col.clone().offsetHSL(-0.01, -0.02, 0.03).getHexString();
    for (let i = 0; i < 320; i++) {
      ctx.fillStyle = i % 2 ? warm : light;
      ctx.globalAlpha = 0.20 + rnd(i + seed) * 0.22;
      ctx.beginPath();
      ctx.ellipse(rnd(i * 3 + seed) * 256, rnd(i * 3 + 1 + seed) * 256, 6 + rnd(i * 5) * 18, 4 + rnd(i * 7) * 11, rnd(i * 11) * PI, 0, PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(2, 1.5);
    return tex;
  }

  function makeWoodTex(hex, seed, planks = 6) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = hex; ctx.fillRect(0, 0, 256, 256);
    const base = new T.Color(hex);
    const ph = 256 / planks;
    for (let p = 0; p < planks; p++) {
      const y = p * ph;
      const shade = base.clone().offsetHSL(0, (rnd(p + seed) - 0.5) * 0.05, (rnd(p * 3 + seed) - 0.5) * 0.07);
      ctx.fillStyle = '#' + shade.getHexString();
      ctx.fillRect(0, y, 256, ph);
      ctx.strokeStyle = '#' + base.clone().multiplyScalar(0.72).getHexString();
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
      ctx.lineWidth = 1;
      for (let g = 0; g < 6; g++) {
        ctx.strokeStyle = g % 2 ? 'rgba(255,245,230,0.12)' : 'rgba(60,35,15,0.12)';
        const gy = y + 3 + (g / 6) * (ph - 6);
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(85, gy + (rnd(g + p + seed) - 0.5) * 4, 170, gy + (rnd(g * 2 + p + seed) - 0.5) * 4, 256, gy);
        ctx.stroke();
      }
    }
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(2, 2);
    return tex;
  }

  function makeRoofTex(hex, altHex, seed, snowy = false) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = hex; ctx.fillRect(0, 0, 256, 256);
    const rows = 8, cols = 8, rw = 256 / cols, rh = 256 / rows;
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * rw * 0.5;
      for (let col = -1; col <= cols; col++) {
        const x = col * rw + offset, y = r * rh;
        const mix = rnd(r * 13 + col * 7 + seed);
        ctx.fillStyle = mix > 0.52 ? hex : altHex;
        ctx.beginPath();
        ctx.roundRect(x + 1, y + 1, rw - 2, rh - 1, [2, 2, 10, 10]);
        ctx.fill();
        ctx.strokeStyle = 'rgba(30,20,15,0.22)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        if (snowy && rnd(r * 5 + col * 11 + seed) > 0.22) {
          ctx.fillStyle = 'rgba(245,250,255,0.82)';
          ctx.beginPath();
          ctx.ellipse(x + rw * 0.5, y + rh * 0.35, rw * 0.44, rh * 0.30, 0, 0, PI * 2);
          ctx.fill();
        }
      }
    }
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(3, 2.5);
    return tex;
  }

  function makeQuiltTex(hex, altHex) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = hex; ctx.fillRect(0, 0, 256, 256);
    const step = 32;
    ctx.fillStyle = altHex;
    ctx.globalAlpha = 0.50;
    for (let y = 0; y < 256; y += step) {
      for (let x = 0; x < 256; x += step) {
        if (((x / step) + (y / step)) % 2 === 0) ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
      }
    }
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
    for (let i = 0; i <= 256; i += step) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(256, i); ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.globalAlpha = 0.55; ctx.fillStyle = '#fff9ec';
    for (let i = 0; i < 16; i++) {
      ctx.beginPath(); ctx.arc((i % 4) * 64 + 32, Math.floor(i / 4) * 64 + 32, 3.2, 0, PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(2, 2);
    return tex;
  }

  function makeRugTex(hex, accentHex, seed) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = hex; ctx.fillRect(0, 0, 256, 256);
    const rings = [122, 106, 92, 76, 60, 44, 28, 14];
    const palette = [hex, '#fbf3e6', accentHex, '#f2dec2'];
    rings.forEach((r, idx) => {
      ctx.beginPath(); ctx.arc(128, 128, r, 0, PI * 2);
      ctx.fillStyle = palette[(idx + seed) % palette.length]; ctx.fill();
      ctx.strokeStyle = 'rgba(110,80,55,0.22)'; ctx.lineWidth = 2.5; ctx.setLineDash([5, 4]); ctx.stroke();
    });
    ctx.setLineDash([]);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }

  function makePlaqueTex(glyph, title, bgHex, borderHex) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 144;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bgHex; ctx.fillRect(0, 0, 512, 144);
    ctx.strokeStyle = borderHex; ctx.lineWidth = 8; ctx.strokeRect(10, 10, 492, 124);
    ctx.strokeStyle = 'rgba(255,250,240,0.65)'; ctx.lineWidth = 2; ctx.strokeRect(20, 20, 472, 104);
    ctx.fillStyle = '#fff9ee';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'bold 46px "Noto Serif SC", "Microsoft YaHei", serif';
    ctx.fillText(glyph + '  ' + title, 256, 74);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }

  function makeVerticalSignTex(glyph, label, bgHex, borderHex, textHex) {
    const c = document.createElement('canvas'); c.width = 128; c.height = 384;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bgHex; ctx.fillRect(0, 0, 128, 384);
    ctx.strokeStyle = borderHex; ctx.lineWidth = 8; ctx.strokeRect(8, 8, 112, 368);
    ctx.fillStyle = textHex;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'bold 42px "Noto Serif SC", "Microsoft YaHei", serif';
    ctx.fillText(glyph, 64, 58);
    ctx.font = 'bold 40px "Noto Serif SC", "Microsoft YaHei", serif';
    const chars = Array.from(label);
    chars.forEach((ch, idx) => {
      ctx.fillText(ch, 64, 126 + idx * 62);
    });
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }

  function makeWindowInteriorTex(style, seed) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    // Warm golden indoor lamp gradient
    const g = ctx.createRadialGradient(128, 96, 18, 128, 138, 170);
    g.addColorStop(0, '#fffdf2');
    g.addColorStop(0.45, style.lightColor);
    g.addColorStop(1, '#c98856');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);

    // Subtle indoor silhouette: tiny glowing pendant shade & distant bookshelf / potted plant
    ctx.fillStyle = 'rgba(130,82,58,0.22)';
    ctx.fillRect(126, 0, 4, 48);
    ctx.beginPath(); ctx.arc(128, 56, 22, PI, 0); ctx.fill();
    ctx.fillStyle = 'rgba(110,72,56,0.26)';
    ctx.fillRect(16, 178, 56, 78);
    ctx.fillRect(184, 192, 54, 64);
    // Tiny windowsill plant silhouette
    ctx.fillStyle = 'rgba(92,120,82,0.42)';
    ctx.beginPath(); ctx.arc(128, 224, 18, 0, PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(160,92,68,0.48)';
    ctx.fillRect(114, 234, 28, 22);

    // Softly tied-back translucent sheer curtains framing left & right edges
    ctx.fillStyle = 'rgba(255,248,238,0.68)';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(86, 0); ctx.quadraticCurveTo(32, 125, 68, 256); ctx.lineTo(0, 256); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(256, 0); ctx.lineTo(170, 0); ctx.quadraticCurveTo(224, 125, 188, 256); ctx.lineTo(256, 256); ctx.closePath(); ctx.fill();

    // Subtle glass sky-reflection diagonal streak
    ctx.fillStyle = 'rgba(220,245,255,0.16)';
    ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(82, 0); ctx.lineTo(190, 256); ctx.lineTo(148, 256); ctx.closePath(); ctx.fill();
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }

  function makeSunPatchTex(colorHex) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);
    const col = new T.Color(colorHex);
    const rgb = `${Math.round(col.r * 255)},${Math.round(col.g * 255)},${Math.round(col.b * 255)}`;
    // Four soft feathered sunlit window panes
    const panes = [[26, 26, 94, 94], [136, 26, 94, 94], [26, 136, 94, 94], [136, 136, 94, 94]];
    panes.forEach(([x, y, w, h]) => {
      const g = ctx.createRadialGradient(x + w * 0.5, y + h * 0.5, 8, x + w * 0.5, y + h * 0.5, 68);
      g.addColorStop(0, `rgba(${rgb},0.85)`);
      g.addColorStop(0.65, `rgba(${rgb},0.35)`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(x - 10, y - 10, w + 20, h + 20);
    });
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }

  function makeWallArtTex(style, variant) {
    const c = document.createElement('canvas'); c.width = 192; c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, style.trim);
    g.addColorStop(0.55, style.wallAlt);
    g.addColorStop(1, style.quiltAlt);
    ctx.fillStyle = g; ctx.fillRect(0, 0, 192, 256);
    if (variant === 0) {
      // Dreamy pastel crescent moon + cumulus clouds + stars
      ctx.fillStyle = '#fff9e6';
      ctx.beginPath(); ctx.arc(96, 86, 32, 0, PI * 2); ctx.fill();
      ctx.fillStyle = style.trim;
      ctx.beginPath(); ctx.arc(108, 78, 28, 0, PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,252,245,0.85)';
      [62, 94, 128].forEach((cx, i) => { ctx.beginPath(); ctx.arc(cx, 178 - (i === 1 ? 14 : 0), 32 - i * 2, 0, PI * 2); ctx.fill(); });
      ctx.fillStyle = '#fff8dc';
      ctx.font = 'bold 28px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText(style.glyph, 96, 232);
    } else {
      // Botanical vase & pastel flowers
      ctx.fillStyle = style.cushion;
      ctx.beginPath(); ctx.ellipse(96, 192, 30, 38, 0, 0, PI * 2); ctx.fill();
      ctx.strokeStyle = '#5c8a58'; ctx.lineWidth = 5;
      [[96, 154, 72, 92], [96, 154, 96, 76], [96, 154, 122, 96]].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      });
      [[72, 86, style.wall], [96, 70, '#ffe394'], [122, 90, style.quilt]].forEach(([bx, by, col]) => {
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(bx, by, 16, 0, PI * 2); ctx.fill();
      });
    }
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }

  function makeRackTex(seed) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#b58458'; ctx.fillRect(0, 0, 256, 256);
    const cols = ['#f08d9b', '#6bcbb9', '#f5dc8c', '#89b7e2', '#e8a47c', '#c9a6e0', '#9ec0a1', '#fff4df'];
    for (let row = 0; row < 3; row++) {
      const y = 16 + row * 80;
      ctx.fillStyle = '#7d5634'; ctx.fillRect(10, y + 60, 236, 10);
      for (let col = 0; col < 5; col++) {
        ctx.fillStyle = cols[(row * 5 + col + seed) % cols.length];
        ctx.fillRect(18 + col * 45, y + 6, 36, 52);
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.fillRect(23 + col * 45, y + 14, 26, 16);
      }
    }
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }

  function makeGlowSpriteTex(hex) {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const col = new T.Color(hex);
    const rgb = `${Math.round(col.r * 255)},${Math.round(col.g * 255)},${Math.round(col.b * 255)}`;
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, `rgba(255,252,235,0.92)`);
    g.addColorStop(0.35, `rgba(${rgb},0.48)`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }

  /* ===================== FLOWING TRANSLUCENT PLEATED CURTAINS ===================== */
  function makeCurtainMaterial(curtainHex, glowHex) {
    return new T.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new T.Color(curtainHex) },
        uGlow: { value: new T.Color(glowHex) }
      },
      transparent: true, depthWrite: false, side: T.DoubleSide,
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        varying float vFold;
        void main() {
          vUv = uv;
          vec3 p = position;
          float down = 1.0 - uv.y;
          float pleat = sin(uv.x * 22.0) * 0.055 + sin(uv.x * 44.0 + 1.1) * 0.016;
          float breeze = sin(uTime * 1.45 + p.x * 2.2 + uv.y * 2.8) * 0.065 * down * down;
          float flutter = cos(uTime * 2.3 + uv.x * 8.0 + uv.y * 5.0) * 0.018 * down;
          p.z += pleat + breeze + flutter;
          p.x += sin(uTime * 1.1 + uv.y * 3.1) * 0.025 * down;
          vFold = 0.5 + 0.5 * sin(uv.x * 22.0);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor, uGlow;
        varying vec2 vUv;
        varying float vFold;
        void main() {
          float weave = 0.96 + 0.04 * sin(vUv.x * 160.0) * sin(vUv.y * 160.0);
          float laceHem = smoothstep(0.0, 0.08, vUv.y);
          float hemPattern = 0.85 + 0.15 * sin(vUv.x * 90.0);
          vec3 col = mix(uColor * 0.88, uGlow * 1.15, 0.35 + 0.42 * vFold) * weave;
          float backlit = smoothstep(0.15, 0.95, 1.0 - abs(vUv.x - 0.5) * 1.4) * (0.35 + 0.45 * vFold);
          col += uGlow * backlit * 0.32;
          float alpha = mix(0.66, 0.88, vFold) * mix(hemPattern, 1.0, laceHem);
          gl_FragColor = vec4(col, alpha);
          #include <colorspace_fragment>
        }
      `
    });
  }

  function buildCurtainPanelGeometry(sideSign) {
    const geo = new T.PlaneGeometry(0.92, 2.04, 14, 20);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i), y = pos.getY(i);
      const u = (x + 0.46) / 0.92;
      const v = (y + 1.02) / 2.04;
      const waist = Math.exp(-Math.pow((v - 0.40) / 0.22, 2));
      const innerEdge = sideSign < 0 ? u : (1 - u);
      const pull = waist * 0.44 * Math.pow(Math.max(0, innerEdge), 0.78);
      x += sideSign * pull;
      x += (u - 0.5) * Math.pow(Math.max(0, 1 - v), 2.2) * 0.12;
      pos.setXYZ(i, x, y, 0);
    }
    geo.computeVertexNormals();
    return geo;
  }

  function makeLightShaftMaterial(hex) {
    return new T.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uColor: { value: new T.Color(hex) } },
      transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide,
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader: `
        uniform float uTime; uniform vec3 uColor; varying vec2 vUv;
        void main(){
          float edgeX = sin(vUv.x * 3.14159);
          float along = smoothstep(0.0, 0.14, vUv.y) * pow(max(0.0, 1.0 - vUv.y), 1.45);
          float rays = 0.72 + 0.28 * sin(vUv.x * 18.0 + uTime * 0.35) * cos(vUv.x * 9.0 - uTime * 0.22);
          float breath = 0.88 + 0.12 * sin(uTime * 0.75);
          float alpha = pow(max(0.0, edgeX), 1.3) * along * rays * breath * 0.15;
          gl_FragColor = vec4(uColor * 1.15, alpha);
        }
      `
    });
  }

  /* ===================== ARCHITECTURAL & FACADE HELPERS ===================== */
  function addWindowWithCurtains(parent, { w, h, pos, rotY, trimMat, brassMat, curtainMat, glassMat, style, disposables }) {
    const winGroup = new T.Group();
    winGroup.position.copy(pos);
    winGroup.rotation.y = rotY;
    const ft = 0.11, fd = 0.30;
    const topBar = new T.Mesh(new T.BoxGeometry(w + 0.22, ft, fd), trimMat);
    topBar.position.y = h * 0.5 + ft * 0.45;
    const sill = new T.Mesh(new T.BoxGeometry(w + 0.36, 0.10, fd + 0.18), trimMat);
    sill.position.set(0, -h * 0.5 - 0.04, 0.04);
    const leftBar = new T.Mesh(new T.BoxGeometry(ft, h, fd), trimMat);
    leftBar.position.x = -w * 0.5 - ft * 0.4;
    const rightBar = leftBar.clone(); rightBar.position.x = w * 0.5 + ft * 0.4;
    const mV = new T.Mesh(new T.BoxGeometry(0.045, h, 0.06), trimMat);
    const mH = new T.Mesh(new T.BoxGeometry(w, 0.045, 0.06), trimMat);
    mH.position.y = h * 0.12;
    const glass = new T.Mesh(new T.PlaneGeometry(w, h), glassMat);
    winGroup.add(topBar, sill, leftBar, rightBar, mV, mH, glass);

    // Potted mini succulent on inner windowsill
    const potMat = new T.MeshStandardMaterial({ color: style.cushion, roughness: 0.72 });
    const leafMat = new T.MeshStandardMaterial({ color: '#6ca368', roughness: 0.78 });
    disposables.push(potMat, leafMat);
    const pot = new T.Mesh(new T.CylinderGeometry(0.08, 0.06, 0.12, 10), potMat);
    pot.position.set(-w * 0.28, -h * 0.5 + 0.07, 0.12);
    const plant = new T.Mesh(new T.DodecahedronGeometry(0.085, 0), leafMat);
    plant.position.set(-w * 0.28, -h * 0.5 + 0.16, 0.12);
    winGroup.add(pot, plant);

    // Brass rod + finials + flowing pleated curtains
    const rodLen = w + 0.85;
    const rod = new T.Mesh(new T.CylinderGeometry(0.024, 0.024, rodLen, 10), brassMat);
    rod.rotation.z = PI * 0.5; rod.position.set(0, h * 0.5 + 0.20, 0.21);
    const finL = new T.Mesh(new T.SphereGeometry(0.052, 10, 8), brassMat);
    finL.position.set(-rodLen * 0.5, h * 0.5 + 0.20, 0.21);
    const finR = finL.clone(); finR.position.x = rodLen * 0.5;
    winGroup.add(rod, finL, finR);

    const leftGeo = buildCurtainPanelGeometry(-1);
    const rightGeo = buildCurtainPanelGeometry(1);
    disposables.push(leftGeo, rightGeo);
    const leftC = new T.Mesh(leftGeo, curtainMat);
    leftC.position.set(-w * 0.5 - 0.04, h * 0.5 - 0.84, 0.22); leftC.renderOrder = 4;
    const rightC = new T.Mesh(rightGeo, curtainMat);
    rightC.position.set(w * 0.5 + 0.04, h * 0.5 - 0.84, 0.22); rightC.renderOrder = 4;

    const ribMat = new T.MeshStandardMaterial({ color: style.cushion, roughness: 0.55 });
    disposables.push(ribMat);
    const tieL = new T.Mesh(new T.TorusGeometry(0.11, 0.022, 8, 16), ribMat);
    tieL.rotation.x = PI * 0.5; tieL.position.set(-w * 0.5 - 0.18, -0.05, 0.22);
    const tieR = tieL.clone(); tieR.position.x = w * 0.5 + 0.18;
    // Delicate scalloped sheer lace curtain valance ruffle along top rod
    const valMat = new T.MeshStandardMaterial({ color: style.curtain, transparent: true, opacity: 0.78, roughness: 0.85, side: T.DoubleSide });
    disposables.push(valMat);
    const valance = new T.Mesh(new T.PlaneGeometry(w + 0.76, 0.24), valMat);
    valance.position.set(0, h * 0.5 + 0.08, 0.23);
    winGroup.add(leftC, rightC, tieL, tieR, valance);

    const extGlowMat = new T.MeshBasicMaterial({ color: style.lightColor, transparent: true, opacity: 0.24, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide });
    disposables.push(extGlowMat);
    const extGlow = new T.Mesh(new T.PlaneGeometry(w * 1.04, h * 1.04), extGlowMat);
    extGlow.position.z = -0.16;
    winGroup.add(extGlow);
    parent.add(winGroup);
  }

  function addUpperWindow(parent, { x, y, z, rotY = 0, w = 1.15, h = 1.38, trimMat, glowMat, grille = true, round = false, shutters = false, shutterMat }) {
    const g = new T.Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    if (round) {
      const ring = new T.Mesh(new T.TorusGeometry(w * 0.46, 0.09, 10, 22), trimMat);
      const pane = new T.Mesh(new T.CircleGeometry(w * 0.44, 20), glowMat);
      pane.position.z = 0.01;
      const m1 = new T.Mesh(new T.BoxGeometry(w * 0.88, 0.045, 0.06), trimMat);
      const m2 = new T.Mesh(new T.BoxGeometry(0.045, w * 0.88, 0.06), trimMat);
      m1.position.z = m2.position.z = 0.04;
      g.add(ring, pane, m1, m2);
    } else {
      const back = new T.Mesh(new T.PlaneGeometry(w, h), glowMat);
      back.position.z = 0.02;
      const top = new T.Mesh(new T.BoxGeometry(w + 0.26, 0.12, 0.22), trimMat);
      top.position.set(0, h * 0.5 + 0.05, 0.06);
      const bot = new T.Mesh(new T.BoxGeometry(w + 0.24, 0.10, 0.24), trimMat);
      bot.position.set(0, -h * 0.5 - 0.04, 0.08);
      const l = new T.Mesh(new T.BoxGeometry(0.10, h, 0.16), trimMat); l.position.set(-w * 0.5 - 0.04, 0, 0.05);
      const r = l.clone(); r.position.x = w * 0.5 + 0.04;
      const mV = new T.Mesh(new T.BoxGeometry(0.045, h, 0.06), trimMat); mV.position.z = 0.05;
      const mH = new T.Mesh(new T.BoxGeometry(w, 0.045, 0.06), trimMat); mH.position.set(0, 0.08, 0.05);
      g.add(back, top, bot, l, r, mV, mH);
      if (grille) {
        // Charming Showa / coastal Juliet flower-box grille under the window
        const rail = new T.Mesh(new T.BoxGeometry(w + 0.18, 0.05, 0.05), trimMat);
        rail.position.set(0, -h * 0.5 + 0.18, 0.19);
        const railBot = rail.clone(); railBot.position.y = -h * 0.5 - 0.02;
        g.add(rail, railBot);
        for (let b = -3; b <= 3; b++) {
          const bar = new T.Mesh(new T.BoxGeometry(0.032, 0.22, 0.032), trimMat);
          bar.position.set((b / 3) * (w * 0.48), -h * 0.5 + 0.08, 0.19);
          g.add(bar);
        }
        // Colorful blooming window-box flowers tucked behind the Juliet grille!
        const flCols = ['#62995c', '#f5a8b8', '#ffe38e', '#ffffff'];
        for (let f = -2; f <= 2; f++) {
          const leaf = new T.Mesh(new T.DodecahedronGeometry(0.085, 0), new T.MeshStandardMaterial({ color: flCols[0], roughness: 0.82 }));
          leaf.position.set(f * (w * 0.18), -h * 0.5 + 0.09, 0.13);
          const bloom = new T.Mesh(new T.SphereGeometry(0.055, 7, 6), new T.MeshStandardMaterial({ color: flCols[1 + (Math.abs(f) % 3)], roughness: 0.7 }));
          bloom.position.set(f * (w * 0.18), -h * 0.5 + 0.18, 0.14);
          g.add(leaf, bloom);
        }
      }
      if (shutters && shutterMat) {
        for (const s of [-1, 1]) {
          const sh = new T.Mesh(new T.BoxGeometry(w * 0.38, h, 0.06), shutterMat);
          sh.position.set(s * (w * 0.5 + w * 0.22 + 0.06), 0, 0.06);
          g.add(sh);
        }
      }
    }
    parent.add(g);
  }

  function addAcUnit(parent, x, y, z, rotY, disposables) {
    const acMat = new T.MeshStandardMaterial({ color: '#f2ece1', roughness: 0.72 });
    const grilleMat = new T.MeshStandardMaterial({ color: '#5c5a56', roughness: 0.85 });
    disposables.push(acMat, grilleMat);
    const ac = new T.Group();
    ac.position.set(x, y, z); ac.rotation.y = rotY;
    const box = new T.Mesh(new T.BoxGeometry(0.62, 0.44, 0.30), acMat);
    const fan = new T.Mesh(new T.CylinderGeometry(0.14, 0.14, 0.04, 14), grilleMat);
    fan.rotation.x = PI * 0.5; fan.position.set(-0.08, 0, 0.14);
    const vent = new T.Mesh(new T.BoxGeometry(0.16, 0.28, 0.04), grilleMat);
    vent.position.set(0.18, 0, 0.14);
    const brL = new T.Mesh(new T.BoxGeometry(0.05, 0.05, 0.32), grilleMat);
    brL.position.set(-0.22, -0.24, 0);
    const brR = brL.clone(); brR.position.x = 0.22;
    ac.add(box, fan, vent, brL, brR);
    parent.add(ac);
  }

  function addSteppedCornice(parent, w, d, y, trimMat, roofMat) {
    const ledge = new T.Mesh(new T.BoxGeometry(w + 0.55, 0.16, d + 0.55), trimMat);
    ledge.position.y = y;
    const cap = new T.Mesh(new T.BoxGeometry(w + 0.66, 0.08, d + 0.66), roofMat);
    cap.position.y = y + 0.10;
    parent.add(ledge, cap);
  }

  function addUtilityPole(parent, x, z, height, attachX, attachY, attachZ, woodMat, disposables) {
    const pole = new T.Mesh(new T.CylinderGeometry(0.08, 0.12, height, 10), woodMat);
    pole.position.set(x, height * 0.5, z);
    const arm = new T.Mesh(new T.BoxGeometry(0.95, 0.08, 0.08), woodMat);
    arm.position.set(x, height - 0.55, z);
    parent.add(pole, arm);

    // Gently sagging catenary wires from pole to house & out into the meadow
    const wireMat = new T.LineBasicMaterial({ color: '#474340' });
    disposables.push(wireMat);
    const spans = [
      [new T.Vector3(x - 0.32, height - 0.52, z), new T.Vector3(attachX, attachY, attachZ)],
      [new T.Vector3(x + 0.32, height - 0.52, z), new T.Vector3(attachX, attachY - 0.45, attachZ)],
      [new T.Vector3(x + 0.38, height - 0.52, z), new T.Vector3(x + 4.8, height - 1.5, z - 0.8)]
    ];
    spans.forEach(([a, b]) => {
      const pts = [];
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const p = new T.Vector3().lerpVectors(a, b, t);
        p.y -= Math.sin(t * PI) * 0.42;
        pts.push(p);
      }
      const geo = new T.BufferGeometry().setFromPoints(pts);
      disposables.push(geo);
      parent.add(new T.Line(geo, wireMat));
    });
  }

  function addVerticalSignboard(parent, x, y, z, glyph, label, style, brassMat, disposables) {
    const tex = makeVerticalSignTex(glyph, label, '#fff8ec', style.trim, '#c85a48');
    const signMat = new T.MeshStandardMaterial({
      map: tex, emissive: new T.Color(style.lightColor), emissiveIntensity: 0.42, roughness: 0.4
    });
    disposables.push(tex, signMat);
    const box = new T.Mesh(new T.BoxGeometry(0.14, 1.55, 0.46), signMat);
    box.position.set(x, y, z);
    const brTop = new T.Mesh(new T.BoxGeometry(0.45, 0.05, 0.05), brassMat);
    brTop.position.set(x - 0.25, y + 0.55, z);
    const brBot = brTop.clone(); brBot.position.y = y - 0.55;
    parent.add(box, brTop, brBot);
  }

  function addAFrameStand(parent, x, z, rotY, woodMat, accentColor, disposables) {
    const g = new T.Group();
    g.position.set(x, 0, z); g.rotation.y = rotY;
    const boardMat = new T.MeshStandardMaterial({ color: accentColor, roughness: 0.82 });
    const paperMat = new T.MeshStandardMaterial({ color: '#fff9ed', roughness: 0.85 });
    disposables.push(boardMat, paperMat);
    const f = new T.Mesh(new T.BoxGeometry(0.56, 0.86, 0.05), woodMat);
    f.position.set(0, 0.42, 0.14); f.rotation.x = -0.18;
    const b = new T.Mesh(new T.BoxGeometry(0.56, 0.86, 0.05), woodMat);
    b.position.set(0, 0.42, -0.14); b.rotation.x = 0.18;
    const panel = new T.Mesh(new T.PlaneGeometry(0.46, 0.66), boardMat);
    panel.position.set(0, 0.44, 0.175); panel.rotation.x = -0.18;
    const note = new T.Mesh(new T.PlaneGeometry(0.32, 0.22), paperMat);
    note.position.set(0, 0.52, 0.182); note.rotation.x = -0.18;
    g.add(f, b, panel, note);
    parent.add(g);
  }

  function addPottedPlant(parent, x, z, scale, potColor, leafColor, disposables) {
    const potMat = new T.MeshStandardMaterial({ color: potColor, roughness: 0.78 });
    const leafMat = new T.MeshStandardMaterial({ color: leafColor, roughness: 0.75 });
    disposables.push(potMat, leafMat);
    const g = new T.Group(); g.position.set(x, 0, z); g.scale.setScalar(scale);
    const pot = new T.Mesh(new T.CylinderGeometry(0.22, 0.15, 0.36, 12), potMat);
    pot.position.y = 0.18; g.add(pot);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * PI * 2;
      const frond = new T.Mesh(new T.ConeGeometry(0.14, 0.58, 6), leafMat);
      frond.position.set(Math.cos(a) * 0.14, 0.56, Math.sin(a) * 0.14);
      frond.rotation.set(Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45);
      g.add(frond);
    }
    parent.add(g);
  }

  function addBuntingLine(parent, pA, pB, colors, disposables) {
    const pts = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const p = new T.Vector3().lerpVectors(pA, pB, t);
      p.y -= Math.sin(t * PI) * 0.48;
      pts.push(p);
    }
    const wireGeo = new T.BufferGeometry().setFromPoints(pts);
    const wireMat = new T.LineBasicMaterial({ color: '#695542' });
    disposables.push(wireGeo, wireMat);
    parent.add(new T.Line(wireGeo, wireMat));
    const flagMats = colors.map(h => { const m = new T.MeshStandardMaterial({ color: h, roughness: 0.7, side: T.DoubleSide }); disposables.push(m); return m; });
    const flagGeo = new T.ConeGeometry(0.12, 0.24, 3);
    disposables.push(flagGeo);
    const flags = [];
    for (let i = 1; i < 12; i++) {
      const fl = new T.Mesh(flagGeo, flagMats[i % flagMats.length]);
      fl.position.copy(pts[i]).add(new T.Vector3(0, -0.11, 0));
      fl.rotation.x = PI;
      fl.userData.baseRotZ = 0;
      fl.userData.phase = i * 0.8;
      parent.add(fl);
      flags.push(fl);
    }
    return flags;
  }

  /* ===================== MAIN COTTAGE BUILDER ===================== */
  function create(index, { scene, bounds, spawn, sampleHeight, isDry, findDryPoint }) {
    const style = STYLES[index % STYLES.length];
    const group = new T.Group();
    group.name = 'zodiac-healing-cottage-' + index;
    const disposables = [];
    const animated = { smokePuffs: [], flags: [], embers: [], teaSteam: [], sunPatches: [], weathervane: null, windsock: null };

    const W = style.W, D = 6.0, halfW = W * 0.5, halfD = D * 0.5;
    const wallH = 3.45, wallT = 0.24, doorW = 2.2, doorH = 2.52, deckH = 0.32;

    // Pick a scenic dry spot inside bounds off to the side
    const prefX = style.preferSide * 10.6;
    const prefZ = Math.max(bounds.minZ + 6.5, Math.min(bounds.maxZ - 11.5, 12.0));

    function isFootprintDry(cx, cz) {
      if (cx < bounds.minX + 4.8 || cx > bounds.maxX - 4.8 || cz < bounds.minZ + 4.4 || cz > bounds.maxZ - 5.4) return false;
      if (Math.hypot(cx - spawn[0], cz - spawn[1]) < 9.2) return false;
      const offsets = [[0, 0], [-3.0, -2.5], [3.0, -2.5], [-3.0, 2.8], [3.0, 2.8], [0, 3.8]];
      for (const [ox, oz] of offsets) if (!isDry(cx + ox, cz + oz)) return false;
      return true;
    }

    let cx = prefX, cz = prefZ;
    if (!isFootprintDry(cx, cz)) {
      let found = false;
      for (let r = 2.0; r <= 18 && !found; r += 2.0) {
        for (let a = 0; a < 16; a++) {
          const tx = prefX + Math.cos(a * PI / 8) * r, tz = prefZ + Math.sin(a * PI / 8) * r;
          if (isFootprintDry(tx, tz)) { cx = tx; cz = tz; found = true; break; }
        }
      }
      if (!found) {
        const alt = findDryPoint(prefX, prefZ);
        cx = clamp(alt.x, bounds.minX + 4.8, bounds.maxX - 4.8);
        cz = clamp(alt.z, bounds.minZ + 4.5, bounds.maxZ - 5.5);
      }
    }

    const rotY = Math.atan2(spawn[0] - cx, spawn[1] - cz) * 0.72;
    const baseGroundY = Math.max(
      sampleHeight(cx, cz),
      sampleHeight(cx - 2.6, cz - 2.0), sampleHeight(cx + 2.6, cz - 2.0),
      sampleHeight(cx - 2.6, cz + 2.4), sampleHeight(cx + 2.6, cz + 2.4)
    );
    const floorY = baseGroundY + deckH;
    group.position.set(cx, baseGroundY, cz);
    group.rotation.y = rotY;
    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);

    function toLocal(wx, wz) {
      const dx = wx - cx, dz = wz - cz;
      return { lx: dx * cosY - dz * sinY, lz: dx * sinY + dz * cosY };
    }
    function toWorld(lx, lz) {
      return { x: cx + lx * cosY + lz * sinY, z: cz - lx * sinY + lz * cosY };
    }

    /* ---------- Shared Textures & Materials ---------- */
    const clapTex = makeClapboardTex(style.wall, index * 31 + 3);
    const clapAltTex = makeClapboardTex(style.wallAlt, index * 31 + 5);
    const innerWallTex = makePlasterTex('#fbf4ea', index * 19 + 2);
    const woodTex = makeWoodTex(style.wood, index * 31 + 7, 5);
    const floorTex = makeWoodTex(style.floor, index * 31 + 11, 8);
    const roofTex = makeRoofTex(style.roof, style.roofAlt, index * 31 + 17, style.archStyle === 'snowChalet');
    const awningTex = makeAwningTex(style.awning, style.awningAlt, index * 29 + 1);
    const quiltTex = makeQuiltTex(style.quilt, style.quiltAlt);
    const rugTex = makeRugTex(style.rug, style.cushion, index + 2);
    const plaqueTex = makePlaqueTex(style.glyph, style.name, style.trim, '#fff6e4');
    const windowIntTex = makeWindowInteriorTex(style, index * 17 + 3);
    const ceilingTex = makeWoodTex('#f8efe1', index * 17 + 9, 8);
    const sunPatchTex = makeSunPatchTex(style.shaftColor);
    const artTex0 = makeWallArtTex(style, 0);
    const artTex1 = makeWallArtTex(style, 1);
    const rackTex = makeRackTex(index * 13 + 7);
    const glowTex = makeGlowSpriteTex(style.lightColor);
    disposables.push(clapTex, clapAltTex, innerWallTex, woodTex, floorTex, roofTex, awningTex, quiltTex, rugTex, plaqueTex, windowIntTex, ceilingTex, sunPatchTex, artTex0, artTex1, rackTex, glowTex);

    const wallMat = new T.MeshStandardMaterial({ map: clapTex, roughness: 0.80, metalness: 0.02 });
    const wallAltMat = new T.MeshStandardMaterial({ map: clapAltTex, roughness: 0.80, metalness: 0.02 });
    const innerMat = new T.MeshStandardMaterial({ map: innerWallTex, roughness: 0.86 });
    const trimMat = new T.MeshStandardMaterial({ color: style.trim, roughness: 0.68 });
    const woodMat = new T.MeshStandardMaterial({ map: woodTex, roughness: 0.72, metalness: 0.04 });
    const floorMat = new T.MeshStandardMaterial({ map: floorTex, roughness: 0.68, metalness: 0.04 });
    const roofMat = new T.MeshStandardMaterial({ map: roofTex, roughness: 0.76, side: T.DoubleSide });
    const awningMat = new T.MeshStandardMaterial({ map: awningTex, roughness: 0.65, side: T.DoubleSide });
    const ceilingMat = new T.MeshStandardMaterial({
      map: ceilingTex, emissive: new T.Color(style.lightColor), emissiveIntensity: 0.16, roughness: 0.82, side: T.DoubleSide
    });
    const stoneMat = new T.MeshStandardMaterial({ color: '#a89f94', roughness: 0.90 });
    const brassMat = new T.MeshStandardMaterial({ color: '#e5bc6f', roughness: 0.30, metalness: 0.72 });
    const glassMat = new T.MeshPhysicalMaterial({ color: '#fff7e8', transparent: true, opacity: 0.16, roughness: 0.1, depthWrite: false });
    const upperGlowMat = new T.MeshStandardMaterial({
      color: '#ffffff', map: windowIntTex, emissive: new T.Color(style.lightColor), emissiveMap: windowIntTex, emissiveIntensity: 1.05, roughness: 0.25
    });
    const lanternGlassMat = new T.MeshStandardMaterial({
      color: '#fff6dc', emissive: new T.Color(style.lightColor), emissiveIntensity: 2.1, roughness: 0.2
    });
    const curtainMat = makeCurtainMaterial(style.curtain, style.curtainGlow);
    const shaftMat = makeLightShaftMaterial(style.shaftColor);
    const bushMat = new T.MeshStandardMaterial({ color: '#5d9157', roughness: 0.84 });
    const flowerColors = [style.cushion, '#ffe38e', '#ffffff', style.quilt];
    const flowerMats = flowerColors.map(h => { const m = new T.MeshStandardMaterial({ color: h, roughness: 0.7 }); disposables.push(m); return m; });
    disposables.push(wallMat, wallAltMat, innerMat, trimMat, woodMat, floorMat, roofMat, awningMat, ceilingMat, stoneMat, brassMat, glassMat, upperGlowMat, lanternGlassMat, curtainMat, shaftMat, bushMat);

    /* ---------- 1. FOUNDATION, SIDEWALK DECK & STEPPING STONES ---------- */
    const foundation = new T.Mesh(new T.BoxGeometry(W + 0.6, 1.5, D + 1.6), stoneMat);
    foundation.position.set(0, deckH - 0.78, 0.55);
    group.add(foundation);

    const floorDeck = new T.Mesh(new T.BoxGeometry(W + 0.45, 0.14, D + 1.45), floorMat);
    floorDeck.position.set(0, deckH - 0.05, 0.55);
    group.add(floorDeck);

    for (let s = 0; s < 2; s++) {
      const step = new T.Mesh(new T.CylinderGeometry(0.66 - s * 0.08, 0.74 - s * 0.08, 0.16, 12), stoneMat);
      step.scale.set(1.45, 1, 0.75);
      step.position.set(s === 0 ? 0 : 0.12, deckH - 0.14 - s * 0.10, halfD + 1.55 + s * 0.92);
      group.add(step);
    }

    const roomGroup = new T.Group();
    roomGroup.position.y = deckH;
    group.add(roomGroup);

    function addWallBox(w, h, d, x, y, z, mat = wallMat) {
      const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y, z);
      roomGroup.add(mesh);
      return mesh;
    }

    /* ---------- 2. 1F WALK-IN WALLS WITH OPEN DOORWAY & 3 WINDOWS ---------- */
    // Back wall (z = -halfD) with window w=2.2, h=1.65, y in [1.05, 2.70]
    addWallBox(W, 1.05, wallT, 0, 0.525, -halfD);
    addWallBox(W, wallH - 2.70, wallT, 0, 2.70 + (wallH - 2.70) * 0.5, -halfD);
    addWallBox((W - 2.2) * 0.5, 1.65, wallT, -halfW + (W - 2.2) * 0.25, 1.875, -halfD);
    addWallBox((W - 2.2) * 0.5, 1.65, wallT, halfW - (W - 2.2) * 0.25, 1.875, -halfD);

    // Left & right walls with windows centered at z=0.1, w=2.0, h=1.65
    const leftBackLen = (halfD + 0.1) - 1.0, leftFrontLen = (halfD - 0.1) - 1.0;
    for (const side of [-1, 1]) {
      addWallBox(wallT, 1.05, D, side * halfW, 0.525, 0);
      addWallBox(wallT, wallH - 2.70, D, side * halfW, 2.70 + (wallH - 2.70) * 0.5, 0);
      addWallBox(wallT, 1.65, leftBackLen, side * halfW, 1.875, -halfD + leftBackLen * 0.5);
      addWallBox(wallT, 1.65, leftFrontLen, side * halfW, 1.875, halfD - leftFrontLen * 0.5);
    }

    // Front shopfront wall (z = +halfD) with open doorway x in [-1.1, +1.1], y in [0, doorH]
    const sideFrontW = (W - doorW) * 0.5;
    addWallBox(sideFrontW, wallH, wallT, -halfW + sideFrontW * 0.5, wallH * 0.5, halfD);
    addWallBox(sideFrontW, wallH, wallT, halfW - sideFrontW * 0.5, wallH * 0.5, halfD);
    addWallBox(doorW, wallH - doorH, wallT, 0, doorH + (wallH - doorH) * 0.5, halfD);

    // Flat warm timber-beamed interior ceiling + crown molding + wainscoting dado rail!
    const innerCeiling = new T.Mesh(new T.BoxGeometry(W - 0.18, 0.12, D - 0.18), ceilingMat);
    innerCeiling.position.set(0, wallH - 0.04, 0);
    roomGroup.add(innerCeiling);
    for (const rz of [-1.85, 0, 1.85]) {
      const rafter = new T.Mesh(new T.BoxGeometry(W - 0.28, 0.14, 0.16), woodMat);
      rafter.position.set(0, wallH - 0.14, rz);
      roomGroup.add(rafter);
    }
    const wainscotMat = new T.MeshStandardMaterial({ color: '#fbf4e8', roughness: 0.78 });
    disposables.push(wainscotMat);
    addWallBox(W - 0.26, 0.08, 0.08, 0, 0.96, -halfD + 0.15, wainscotMat);
    addWallBox(0.08, 0.08, D - 0.26, -halfW + 0.15, 0.96, 0, wainscotMat);
    addWallBox(0.08, 0.08, D - 0.26, halfW - 0.15, 0.96, 0, wainscotMat);
    // Exterior copper/pastel corner drainpipe running down the back-left corner
    const drainPipe = new T.Mesh(new T.CylinderGeometry(0.055, 0.055, wallH + 2.6, 8), trimMat);
    drainPipe.position.set(-halfW - 0.14, (wallH + 2.6) * 0.5, -halfD + 0.15);
    roomGroup.add(drainPipe);

    // Corner candy-pastel trims + shopfront side display windows on front wall
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) addWallBox(0.26, wallH + 0.08, 0.26, sx * halfW, wallH * 0.5, sz * halfD, trimMat);
    }
    // Decorative glowing shopfront side window panels flanking the open doorway
    if (sideFrontW > 1.7) {
      addUpperWindow(roomGroup, { x: -halfW + sideFrontW * 0.5, y: 1.55, z: halfD + 0.13, w: 1.12, h: 1.48, trimMat, glowMat: upperGlowMat, grille: false });
      addUpperWindow(roomGroup, { x: halfW - sideFrontW * 0.5, y: 1.55, z: halfD + 0.13, w: 1.12, h: 1.48, trimMat, glowMat: upperGlowMat, grille: false });
    }

    // Painted pastel doorway frame + propped-open glazed French double doors!
    addWallBox(0.18, doorH, 0.34, -doorW * 0.5, doorH * 0.5, halfD, trimMat);
    addWallBox(0.18, doorH, 0.34, doorW * 0.5, doorH * 0.5, halfD, trimMat);
    addWallBox(doorW + 0.38, 0.18, 0.36, 0, doorH + 0.08, halfD, trimMat);
    for (const s of [-1, 1]) {
      const doorLeaf = new T.Group();
      doorLeaf.position.set(s * (doorW * 0.5 - 0.02), 0, halfD + 0.12);
      doorLeaf.rotation.y = s * 1.92; // swung wide open (~110 deg) so player walks right in!
      const leafW = 0.84, leafH = doorH - 0.08;
      const dFrame = new T.Mesh(new T.BoxGeometry(leafW, leafH, 0.07), trimMat);
      dFrame.position.set(-s * leafW * 0.5, leafH * 0.5, 0);
      const dGlass = new T.Mesh(new T.PlaneGeometry(leafW - 0.22, leafH * 0.52), glassMat);
      dGlass.position.set(-s * leafW * 0.5, leafH * 0.65, 0.042);
      const dKnob = new T.Mesh(new T.SphereGeometry(0.045, 8, 6), brassMat);
      dKnob.position.set(-s * (leafW - 0.14), 1.05, 0.06);
      doorLeaf.add(dFrame, dGlass, dKnob);
      roomGroup.add(doorLeaf);
    }

    // Pisces gets a whimsical circular moon-gate arch trim over the doorway!
    if (style.archStyle === 'scallopPavilion') {
      const moonArch = new T.Mesh(new T.TorusGeometry(doorW * 0.54, 0.12, 10, 26, PI), trimMat);
      moonArch.position.set(0, doorH - 0.52, halfD + 0.12);
      roomGroup.add(moonArch);
    }

    // Ribbed corrugated coastal awning projecting over 1F entrance + corbels + warm under-awning fairy bulbs + hanging ferns
    if (style.archStyle !== 'symCafe') {
      const awningW = W + 0.35;
      const awning = new T.Mesh(new T.BoxGeometry(awningW, 0.10, 1.38), awningMat);
      awning.position.set(0, wallH - 0.34, halfD + 0.68);
      awning.rotation.x = 0.26;
      const valence = new T.Mesh(new T.BoxGeometry(awningW, 0.18, 0.08), trimMat);
      valence.position.set(0, wallH - 0.56, halfD + 1.32);
      roomGroup.add(awning, valence);
      // Decorative corbel brackets & tiny warm fairy bulbs along the front awning edge
      for (const bx of [-halfW + 0.2, halfW - 0.2]) {
        const corbel = new T.Mesh(new T.BoxGeometry(0.10, 0.42, 0.72), trimMat);
        corbel.position.set(bx, wallH - 0.64, halfD + 0.42);
        roomGroup.add(corbel);
      }
      for (let i = -3; i <= 3; i++) {
        const ab = new T.Mesh(new T.SphereGeometry(0.042, 7, 6), lanternGlassMat);
        ab.position.set(i * (awningW * 0.13), wallH - 0.68, halfD + 1.24);
        roomGroup.add(ab);
      }
      // 2 lush hanging fern baskets suspended beneath the front awning eaves
      for (const fx of [-halfW + 0.55, halfW - 0.55]) {
        const cord = new T.Mesh(new T.CylinderGeometry(0.012, 0.012, 0.48, 6), brassMat);
        cord.position.set(fx, wallH - 0.86, halfD + 1.05);
        const basket = new T.Mesh(new T.CylinderGeometry(0.18, 0.11, 0.18, 10), woodMat);
        basket.position.set(fx, wallH - 1.12, halfD + 1.05);
        const fern = new T.Mesh(new T.DodecahedronGeometry(0.24, 0), bushMat);
        fern.scale.set(1.15, 0.75, 1.15); fern.position.set(fx, wallH - 1.00, halfD + 1.05);
        roomGroup.add(cord, basket, fern);
      }
    }

    // Colorful street-level postcard/magazine display rack right beside the shopfront!
    const rackMat = new T.MeshStandardMaterial({ map: rackTex, roughness: 0.75 });
    disposables.push(rackMat);
    const magRack = new T.Mesh(new T.BoxGeometry(0.92, 1.08, 0.34), rackMat);
    magRack.position.set(halfW - 1.15, 0.54, halfD + 0.46);
    magRack.rotation.y = -0.14;
    roomGroup.add(magRack);

    // Zodiac name plaque centered above the awning/doorway
    const plaqueMat = new T.MeshStandardMaterial({ map: plaqueTex, roughness: 0.55 });
    disposables.push(plaqueMat);
    const plaque = new T.Mesh(new T.BoxGeometry(2.05, 0.52, 0.08), plaqueMat);
    plaque.position.set(0, wallH + 0.08, halfD + 0.22);
    roomGroup.add(plaque);

    // Glowing vertical hanging shop signboard off the right corner (iconic reference detail!)
    addVerticalSignboard(roomGroup, halfW + 0.44, 2.85, halfD - 0.25, style.glyph, style.signLabel, style, brassMat, disposables);

    // Warm hanging porch lantern right beside the doorway
    const pLantern = new T.Group();
    pLantern.position.set(1.42, 2.38, halfD + 0.36);
    const pCap = new T.Mesh(new T.ConeGeometry(0.16, 0.12, 8), brassMat); pCap.position.y = 0.10;
    const pBulb = new T.Mesh(new T.CylinderGeometry(0.11, 0.09, 0.22, 8), lanternGlassMat); pBulb.position.y = -0.05;
    pLantern.add(pCap, pBulb);
    roomGroup.add(pLantern);

    /* ---------- 3. DISTINCT 12-ZODIAC MULTI-STORY UPPER ARCHITECTURE & STREET PROPS ---------- */
    function addSmokeChimney(x, y, z) {
      const chMat = new T.MeshStandardMaterial({ color: '#a86b58', roughness: 0.88 });
      const smMat = new T.MeshBasicMaterial({ color: '#fff8ee', transparent: true, opacity: 0.28, depthWrite: false });
      disposables.push(chMat, smMat);
      const ch = new T.Mesh(new T.BoxGeometry(0.74, 1.65, 0.74), chMat); ch.position.set(x, y, z);
      const cap = new T.Mesh(new T.BoxGeometry(0.90, 0.14, 0.90), stoneMat); cap.position.set(x, y + 0.86, z);
      roomGroup.add(ch, cap);
      for (let s = 0; s < 5; s++) {
        const puff = new T.Mesh(new T.SphereGeometry(0.24, 10, 8), smMat);
        puff.userData = { phase: s / 5, bx: x, by: y + 1.0, bz: z };
        puff.position.set(x, y + 1.0, z);
        roomGroup.add(puff);
        animated.smokePuffs.push(puff);
      }
    }

    const upper = new T.Group();
    roomGroup.add(upper);

    switch (style.archStyle) {
      case 'seaside3F': {
        // ♈ ARIES: Iconic 3-story stepped coral-pink & mint seaside townhouse (direct reference homage!)
        const f2H = 2.75, f2W = W - 0.15, f2D = D - 0.2;
        const f2 = new T.Mesh(new T.BoxGeometry(f2W, f2H, f2D), wallMat);
        f2.position.set(0, wallH + f2H * 0.5, -0.05);
        upper.add(f2);
        addSteppedCornice(upper, f2W, f2D, wallH + f2H, trimMat, roofMat);
        // 2F paired windows with mint flower balcony grilles (front + sides)
        addUpperWindow(upper, { x: -1.45, y: wallH + 1.42, z: f2D * 0.5 - 0.04, w: 1.12, h: 1.42, trimMat, glowMat: upperGlowMat, grille: true });
        addUpperWindow(upper, { x: 1.45, y: wallH + 1.42, z: f2D * 0.5 - 0.04, w: 1.12, h: 1.42, trimMat, glowMat: upperGlowMat, grille: true });
        addUpperWindow(upper, { x: -f2W * 0.5 - 0.02, y: wallH + 1.42, z: 0, rotY: -PI * 0.5, w: 1.15, h: 1.35, trimMat, glowMat: upperGlowMat, grille: true });
        addUpperWindow(upper, { x: f2W * 0.5 + 0.02, y: wallH + 1.42, z: 0, rotY: PI * 0.5, w: 1.15, h: 1.35, trimMat, glowMat: upperGlowMat, grille: true });

        // 3F slightly recessed cozy attic floor + shallow hipped mint-rimmed roof
        const f3H = 2.25, f3W = W - 0.72, f3D = D - 0.85, f3Y = wallH + f2H + 0.14;
        const f3 = new T.Mesh(new T.BoxGeometry(f3W, f3H, f3D), wallMat);
        f3.position.set(0, f3Y + f3H * 0.5, -0.10);
        upper.add(f3);
        addUpperWindow(upper, { x: -1.15, y: f3Y + 1.18, z: f3D * 0.5 - 0.09, w: 1.35, h: 1.18, trimMat, glowMat: upperGlowMat, grille: false });
        addUpperWindow(upper, { x: 1.05, y: f3Y + 1.18, z: f3D * 0.5 - 0.09, w: 0.92, h: 1.24, trimMat, glowMat: upperGlowMat, grille: false });
        // Shallow hipped coastal roof + mint cornice
        addSteppedCornice(upper, f3W + 0.1, f3D + 0.1, f3Y + f3H, trimMat, roofMat);
        const hipRoof = new T.Mesh(new T.ConeGeometry(Math.max(f3W, f3D) * 0.78, 0.88, 4), roofMat);
        hipRoof.rotation.y = PI * 0.25;
        hipRoof.position.set(0, f3Y + f3H + 0.52, -0.10);
        upper.add(hipRoof);

        // Left side lean-to porch with hanging plants & tropical potted palm
        const leanRoof = new T.Mesh(new T.BoxGeometry(1.65, 0.10, 3.6), awningMat);
        leanRoof.position.set(-halfW - 0.78, 2.75, 0.85); leanRoof.rotation.z = 0.24;
        const leanPost = new T.Mesh(new T.CylinderGeometry(0.06, 0.07, 2.6, 8), trimMat);
        leanPost.position.set(-halfW - 1.42, 1.3, 2.45);
        upper.add(leanRoof, leanPost);
        // Retro AC units on right wall + wooden utility pole with sagging wires!
        addAcUnit(upper, f2W * 0.5 + 0.16, wallH + 0.68, f2D * 0.35, PI * 0.5, disposables);
        addAcUnit(upper, f2W * 0.5 + 0.16, wallH + 1.95, f2D * 0.35, PI * 0.5, disposables);
        addAcUnit(upper, f3W * 0.5 + 0.16, f3Y + 1.25, f3D * 0.28, PI * 0.5, disposables);
        addUtilityPole(upper, halfW + 1.65, halfD - 0.2, 8.2, halfW, wallH + f2H - 0.2, halfD - 0.4, woodMat, disposables);
        // Street-level postcard A-frame rack & potted palm flanking the open doorway
        addAFrameStand(roomGroup, -2.25, halfD + 0.82, 0.22, woodMat, style.trim, disposables);
        addPottedPlant(roomGroup, -3.55, halfD + 0.62, 1.25, '#c97b5d', '#4f8c54', disposables);
        addPottedPlant(roomGroup, 2.35, halfD + 0.78, 0.95, '#d69c78', '#5e9c63', disposables);
        break;
      }

      case 'greenhouse2F': {
        // ♉ TAURUS: Wide 2-story sage-matcha bakery/florist cottage with curved glass greenhouse bay
        const f2H = 2.45, f2W = W - 0.25, f2D = D - 0.2;
        const f2 = new T.Mesh(new T.BoxGeometry(f2W, f2H, f2D), wallMat);
        f2.position.set(0, wallH + f2H * 0.5, -0.05);
        upper.add(f2);
        addUpperWindow(upper, { x: -1.7, y: wallH + 1.28, z: f2D * 0.5 - 0.04, w: 1.18, h: 1.32, trimMat, glowMat: upperGlowMat, grille: true, shutters: true, shutterMat: woodMat });
        addUpperWindow(upper, { x: 1.7, y: wallH + 1.28, z: f2D * 0.5 - 0.04, w: 1.18, h: 1.32, trimMat, glowMat: upperGlowMat, grille: true, shutters: true, shutterMat: woodMat });
        addUpperWindow(upper, { x: 0, y: wallH + 1.35, z: f2D * 0.5 - 0.04, w: 0.95, h: 0.95, trimMat, glowMat: upperGlowMat, round: true });

        // Warm pitched terracotta gable roof + stone brick chimney with rising smoke
        const slopeX = f2W * 0.5 + 0.72, rise = 1.85, slLen = Math.hypot(slopeX, rise), slAng = Math.atan2(rise, slopeX);
        const roofBaseY = wallH + f2H;
        for (const s of [-1, 1]) {
          const p = new T.Mesh(new T.BoxGeometry(slLen, 0.18, f2D + 1.1), roofMat);
          p.position.set(s * slopeX * 0.5, roofBaseY + rise * 0.5 - 0.12, 0);
          p.rotation.z = -s * slAng;
          upper.add(p);
        }
        const gs = new T.Shape(); gs.moveTo(-f2W * 0.5, 0); gs.lineTo(f2W * 0.5, 0); gs.lineTo(0, rise); gs.closePath();
        const gGeo = new T.ExtrudeGeometry(gs, { depth: f2D - 0.05, bevelEnabled: false }); disposables.push(gGeo);
        const gable = new T.Mesh(gGeo, wallAltMat); gable.position.set(0, roofBaseY - 0.05, -f2D * 0.5 + 0.025);
        upper.add(gable);
        addSmokeChimney(2.15, roofBaseY + 1.35, -1.1);

        // Curved glass greenhouse conservatory bay attached to the left side!
        const ghGlass = new T.MeshPhysicalMaterial({ color: '#e6fff0', transparent: true, opacity: 0.34, roughness: 0.15 });
        disposables.push(ghGlass);
        const ghBase = new T.Mesh(new T.BoxGeometry(1.75, 0.85, 3.8), stoneMat);
        ghBase.position.set(-halfW - 0.86, 0.42, 0.1);
        const ghDome = new T.Mesh(new T.CylinderGeometry(0.88, 0.88, 3.6, 14, 1, false, 0, PI), ghGlass);
        ghDome.rotation.x = PI * 0.5; ghDome.rotation.z = PI * 0.5;
        ghDome.position.set(-halfW - 0.86, 1.85, 0.1);
        const ghWall = new T.Mesh(new T.BoxGeometry(1.68, 1.1, 3.6), ghGlass);
        ghWall.position.set(-halfW - 0.86, 1.35, 0.1);
        upper.add(ghBase, ghWall, ghDome);
        // Outdoor bakery & flower tiered display stand
        addPottedPlant(roomGroup, -2.55, halfD + 0.72, 1.1, '#c4745a', '#4d8a55', disposables);
        addAFrameStand(roomGroup, 2.45, halfD + 0.75, -0.25, woodMat, '#c4745a', disposables);
        break;
      }

      case 'twinTower': {
        // ♊ GEMINI: Asymmetric Twin-Linked Towers (3F Sky-Blue Tower + 2F Butter-Lemon Skylight Loft)
        const ltW = W * 0.52, ltH = 5.15, ltD = D - 0.3;
        const leftTower = new T.Mesh(new T.BoxGeometry(ltW, ltH, ltD), wallMat);
        leftTower.position.set(-W * 0.24, wallH + ltH * 0.5, -0.05);
        upper.add(leftTower);
        addSteppedCornice(upper, ltW, ltD, wallH + 2.55, trimMat, roofMat);
        addUpperWindow(upper, { x: -W * 0.24, y: wallH + 1.32, z: ltD * 0.5 - 0.04, w: 1.25, h: 1.45, trimMat, glowMat: upperGlowMat, grille: true });
        addUpperWindow(upper, { x: -W * 0.24, y: wallH + 3.85, z: ltD * 0.5 - 0.04, w: 1.05, h: 1.15, trimMat, glowMat: upperGlowMat, grille: false });
        const ltRoof = new T.Mesh(new T.ConeGeometry(ltW * 0.85, 1.35, 4), roofMat);
        ltRoof.rotation.y = PI * 0.25;
        ltRoof.position.set(-W * 0.24, wallH + ltH + 0.65, -0.05);
        upper.add(ltRoof);

        // Right wing: 2F butter-lemon reading loft with pitched glowing skylight!
        const rtW = W * 0.46, rtH = 2.55, rtD = D - 0.4;
        const rightWing = new T.Mesh(new T.BoxGeometry(rtW, rtH, rtD), wallAltMat);
        rightWing.position.set(W * 0.26, wallH + rtH * 0.5, -0.05);
        upper.add(rightWing);
        addUpperWindow(upper, { x: W * 0.26, y: wallH + 1.28, z: rtD * 0.5 - 0.04, w: 1.32, h: 1.32, trimMat, glowMat: upperGlowMat, grille: true });
        const rtRoof = new T.Mesh(new T.BoxGeometry(rtW + 0.55, 0.16, rtD + 0.7), roofMat);
        rtRoof.position.set(W * 0.26, wallH + rtH + 0.42, -0.05); rtRoof.rotation.z = -0.28;
        const skyPane = new T.Mesh(new T.PlaneGeometry(1.5, 2.2), upperGlowMat);
        skyPane.position.set(W * 0.28, wallH + rtH + 0.52, -0.05); skyPane.rotation.x = -PI * 0.5; skyPane.rotation.y = 0.28;
        upper.add(rtRoof, skyPane);

        // Utility pole with cheerful twin pennant bunting!
        addUtilityPole(upper, halfW + 1.55, halfD - 0.3, 7.6, W * 0.26, wallH + rtH + 0.3, halfD - 0.3, woodMat, disposables);
        animated.flags.push(...addBuntingLine(upper, new T.Vector3(-W * 0.24, wallH + ltH - 0.3, halfD - 0.2), new T.Vector3(halfW + 1.55, 6.9, halfD - 0.3), ['#f5dc8c', '#89b7e2', '#f3a68e', '#ffffff'], disposables));
        addAFrameStand(roomGroup, -2.35, halfD + 0.78, 0.2, woodMat, '#89b7e2', disposables);
        addAFrameStand(roomGroup, 2.35, halfD + 0.78, -0.2, woodMat, '#f4dc8e', disposables);
        break;
      }

      case 'coastalPorthole': {
        // ♋ CANCER: 2-story pearl-blue & shell-pink boathouse with round porthole windows & crescent moon weathervane
        const f2H = 2.45, f2W = W - 0.35, f2D = D - 0.3;
        const f2 = new T.Mesh(new T.BoxGeometry(f2W, f2H, f2D), wallMat);
        f2.position.set(0, wallH + f2H * 0.5, -0.05);
        upper.add(f2);
        // Iconic round coastal porthole windows!
        addUpperWindow(upper, { x: -1.55, y: wallH + 1.28, z: f2D * 0.5 - 0.04, w: 1.25, h: 1.25, trimMat, glowMat: upperGlowMat, round: true });
        addUpperWindow(upper, { x: 0, y: wallH + 1.28, z: f2D * 0.5 - 0.04, w: 1.45, h: 1.45, trimMat, glowMat: upperGlowMat, round: true });
        addUpperWindow(upper, { x: 1.55, y: wallH + 1.28, z: f2D * 0.5 - 0.04, w: 1.25, h: 1.25, trimMat, glowMat: upperGlowMat, round: true });
        addUpperWindow(upper, { x: -f2W * 0.5 - 0.02, y: wallH + 1.28, z: 0, rotY: -PI * 0.5, w: 1.2, h: 1.2, trimMat, glowMat: upperGlowMat, round: true });
        addUpperWindow(upper, { x: f2W * 0.5 + 0.02, y: wallH + 1.28, z: 0, rotY: PI * 0.5, w: 1.2, h: 1.2, trimMat, glowMat: upperGlowMat, round: true });

        // Curved bell-cast coastal roof
        const rs = new T.Shape();
        const rBase = wallH + f2H, rPeak = rBase + 1.95, sx = f2W * 0.5 + 0.78;
        rs.moveTo(-sx, rBase - 0.15); rs.quadraticCurveTo(-sx * 0.45, rBase + 0.95, 0, rPeak);
        rs.quadraticCurveTo(sx * 0.45, rBase + 0.95, sx, rBase - 0.15);
        rs.lineTo(sx - 0.18, rBase - 0.25); rs.quadraticCurveTo(sx * 0.44, rBase + 0.72, 0, rPeak - 0.22);
        rs.quadraticCurveTo(-sx * 0.44, rBase + 0.72, -sx + 0.18, rBase - 0.25); rs.closePath();
        const cGeo = new T.ExtrudeGeometry(rs, { depth: f2D + 1.1, bevelEnabled: false, curveSegments: 14 }); disposables.push(cGeo);
        const cRoof = new T.Mesh(cGeo, roofMat); cRoof.position.set(0, 0, -(f2D + 1.1) * 0.5);
        upper.add(cRoof);

        // Glowing crescent moon rooftop weathervane!
        const vane = new T.Group(); vane.position.set(0, rPeak + 0.55, 0);
        const spire = new T.Mesh(new T.CylinderGeometry(0.03, 0.04, 1.1, 8), brassMat);
        const moon = new T.Mesh(new T.TorusGeometry(0.32, 0.075, 10, 20, PI * 1.35), lanternGlassMat);
        moon.position.y = 0.58; moon.rotation.z = 0.5;
        vane.add(spire, moon); upper.add(vane);
        animated.weathervane = vane;

        // Lifebuoy ring on front facade + wooden surfboard/oar leaning by the porch
        const buoyMat = new T.MeshStandardMaterial({ color: '#f28b82', roughness: 0.65 }); disposables.push(buoyMat);
        const buoy = new T.Mesh(new T.TorusGeometry(0.34, 0.09, 10, 18), buoyMat);
        buoy.position.set(-2.35, 2.1, halfD + 0.20);
        const oar = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 2.2, 8), woodMat);
        oar.position.set(2.55, 1.05, halfD + 0.45); oar.rotation.z = -0.18;
        roomGroup.add(buoy, oar);
        addPottedPlant(roomGroup, -2.55, halfD + 0.75, 1.0, '#f2b8c6', '#6fa89c', disposables);
        break;
      }

      case 'marqueeVilla': {
        // ♌ LEO: Regal 3-story sunlit apricot-gold & peacock-teal marquee villa with 2F sunburst balcony & crest pediment
        const f2H = 2.75, f2W = W - 0.1, f2D = D - 0.2;
        const f2 = new T.Mesh(new T.BoxGeometry(f2W, f2H, f2D), wallMat);
        f2.position.set(0, wallH + f2H * 0.5, -0.05);
        upper.add(f2);
        // Full-width 2F balcony deck + ornate golden wrought-iron railing
        const balDeck = new T.Mesh(new T.BoxGeometry(f2W + 0.35, 0.16, 1.05), trimMat);
        balDeck.position.set(0, wallH + 0.05, halfD + 0.42);
        const balRail = new T.Mesh(new T.BoxGeometry(f2W + 0.32, 0.07, 0.07), brassMat);
        balRail.position.set(0, wallH + 0.88, halfD + 0.90);
        upper.add(balDeck, balRail);
        for (let b = -6; b <= 6; b++) {
          const post = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, 0.82, 6), brassMat);
          post.position.set((b / 6) * (f2W * 0.48), wallH + 0.46, halfD + 0.90);
          upper.add(post);
        }
        addUpperWindow(upper, { x: -1.55, y: wallH + 1.48, z: f2D * 0.5 - 0.04, w: 1.18, h: 1.58, trimMat, glowMat: upperGlowMat, grille: false });
        addUpperWindow(upper, { x: 0, y: wallH + 1.48, z: f2D * 0.5 - 0.04, w: 1.18, h: 1.58, trimMat, glowMat: upperGlowMat, grille: false });
        addUpperWindow(upper, { x: 1.55, y: wallH + 1.48, z: f2D * 0.5 - 0.04, w: 1.18, h: 1.58, trimMat, glowMat: upperGlowMat, grille: false });

        // 3F crest attic + curved sunburst pediment crown!
        const f3H = 2.15, f3W = W - 0.6, f3D = D - 0.6, f3Y = wallH + f2H;
        addSteppedCornice(upper, f2W, f2D, f3Y, trimMat, roofMat);
        const f3 = new T.Mesh(new T.BoxGeometry(f3W, f3H, f3D), wallAltMat);
        f3.position.set(0, f3Y + f3H * 0.5 + 0.1, -0.05);
        upper.add(f3);
        addUpperWindow(upper, { x: 0, y: f3Y + 1.18, z: f3D * 0.5 - 0.04, w: 1.45, h: 1.45, trimMat, glowMat: upperGlowMat, round: true });
        // Curved theater pediment crown + glowing sunburst medallion
        const crown = new T.Mesh(new T.CylinderGeometry(f3W * 0.42, f3W * 0.42, 0.36, 20, 1, false, 0, PI), trimMat);
        crown.rotation.x = PI * 0.5; crown.rotation.z = PI * 0.5;
        crown.position.set(0, f3Y + f3H + 0.10, f3D * 0.5 - 0.15);
        const sunMed = new T.Mesh(new T.SphereGeometry(0.32, 12, 10), lanternGlassMat);
        sunMed.position.set(0, f3Y + f3H + 0.65, f3D * 0.5 + 0.08);
        const f3Roof = new T.Mesh(new T.BoxGeometry(f3W + 0.5, 0.24, f3D + 0.5), roofMat);
        f3Roof.position.set(0, f3Y + f3H + 0.18, -0.05);
        upper.add(crown, sunMed, f3Roof);

        // Twin potted sunflowers in terracotta urns flanking the entrance
        addPottedPlant(roomGroup, -2.45, halfD + 0.80, 1.15, '#c96f4a', '#5f9448', disposables);
        addPottedPlant(roomGroup, 2.45, halfD + 0.80, 1.15, '#c96f4a', '#5f9448', disposables);
        break;
      }

      case 'dormerAtelier': {
        // ♍ VIRGO: Crisp symmetrical 2-story oat-cream & olive botanical atelier with centered attic dormer & side pergola
        const f2H = 2.25, f2W = W - 0.15, f2D = D - 0.2;
        const f2 = new T.Mesh(new T.BoxGeometry(f2W, f2H, f2D), wallMat);
        f2.position.set(0, wallH + f2H * 0.5, -0.05);
        upper.add(f2);
        addUpperWindow(upper, { x: -1.75, y: wallH + 1.18, z: f2D * 0.5 - 0.04, w: 1.05, h: 1.28, trimMat, glowMat: upperGlowMat, grille: true, shutters: true, shutterMat: trimMat });
        addUpperWindow(upper, { x: 1.75, y: wallH + 1.18, z: f2D * 0.5 - 0.04, w: 1.05, h: 1.28, trimMat, glowMat: upperGlowMat, grille: true, shutters: true, shutterMat: trimMat });
        // Pitched olive roof + centered attic dormer window!
        const rBase = wallH + f2H, slopeX = f2W * 0.5 + 0.65, rise = 2.05, slLen = Math.hypot(slopeX, rise), slAng = Math.atan2(rise, slopeX);
        for (const s of [-1, 1]) {
          const p = new T.Mesh(new T.BoxGeometry(slLen, 0.16, f2D + 0.95), roofMat);
          p.position.set(s * slopeX * 0.5, rBase + rise * 0.5 - 0.10, -0.05);
          p.rotation.z = -s * slAng; upper.add(p);
        }
        const dormerBox = new T.Mesh(new T.BoxGeometry(1.65, 1.35, 1.45), wallMat);
        dormerBox.position.set(0, rBase + 0.72, f2D * 0.36);
        const dormerRoof = new T.Mesh(new T.ConeGeometry(1.32, 0.85, 4), roofMat);
        dormerRoof.rotation.y = PI * 0.25; dormerRoof.position.set(0, rBase + 1.78, f2D * 0.36);
        upper.add(dormerBox, dormerRoof);
        addUpperWindow(upper, { x: 0, y: rBase + 0.72, z: f2D * 0.36 + 0.74, w: 0.96, h: 0.92, trimMat, glowMat: upperGlowMat, grille: false });

        // Neat right-side wooden pergola trellis with climbing vines
        for (let p = 0; p < 3; p++) {
          const post = new T.Mesh(new T.BoxGeometry(0.10, 2.75, 0.10), woodMat);
          post.position.set(halfW + 1.45, 1.38, -1.2 + p * 1.35);
          const rafter = new T.Mesh(new T.BoxGeometry(1.65, 0.08, 0.10), woodMat);
          rafter.position.set(halfW + 0.78, 2.78, -1.2 + p * 1.35);
          upper.add(post, rafter);
        }
        addAFrameStand(roomGroup, -2.4, halfD + 0.78, 0.15, woodMat, style.trim, disposables);
        addPottedPlant(roomGroup, 2.45, halfD + 0.75, 1.0, '#b58863', '#6b9460', disposables);
        break;
      }

      case 'symCafe': {
        // ♎ LIBRA: Symmetrical 2-story dusty-rose European-Showa café with twin Juliet balconies, twin awnings & rooftop clock dormer
        const f2H = 2.55, f2W = W - 0.1, f2D = D - 0.2;
        const f2 = new T.Mesh(new T.BoxGeometry(f2W, f2H, f2D), wallMat);
        f2.position.set(0, wallH + f2H * 0.5, -0.05);
        upper.add(f2);
        // Twin symmetrical bistro awnings on 1F flanking the entrance
        for (const s of [-1, 1]) {
          const aw = new T.Mesh(new T.BoxGeometry(2.35, 0.09, 1.25), awningMat);
          aw.position.set(s * 2.25, wallH - 0.42, halfD + 0.62); aw.rotation.x = 0.32;
          upper.add(aw);
        }
        // Matching twin 2F Juliet balconies + French windows
        for (const s of [-1, 1]) {
          addUpperWindow(upper, { x: s * 1.85, y: wallH + 1.32, z: f2D * 0.5 - 0.04, w: 1.35, h: 1.55, trimMat, glowMat: upperGlowMat, grille: true });
          const jDeck = new T.Mesh(new T.BoxGeometry(1.85, 0.12, 0.52), trimMat);
          jDeck.position.set(s * 1.85, wallH + 0.48, f2D * 0.5 + 0.22);
          upper.add(jDeck);
        }
        // Mansard autumn-maple roof + centered round glowing clock dormer!
        const rBase = wallH + f2H;
        const mansard = new T.Mesh(new T.CylinderGeometry(f2W * 0.55, f2W * 0.76, 1.75, 4), roofMat);
        mansard.rotation.y = PI * 0.25; mansard.scale.set(1, 1, f2D / f2W);
        mansard.position.set(0, rBase + 0.85, -0.05);
        const clockRing = new T.Mesh(new T.TorusGeometry(0.55, 0.09, 10, 22), brassMat);
        clockRing.position.set(0, rBase + 0.92, f2D * 0.42);
        const clockFace = new T.Mesh(new T.CircleGeometry(0.50, 20), lanternGlassMat);
        clockFace.position.set(0, rBase + 0.92, f2D * 0.43);
        upper.add(mansard, clockRing, clockFace);

        // Matching pair of cute outdoor bistro café tables out front!
        for (const s of [-1, 1]) {
          const bTop = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 0.05, 16), trimMat);
          bTop.position.set(s * 2.35, 0.76, halfD + 0.95);
          const bLeg = new T.Mesh(new T.CylinderGeometry(0.05, 0.14, 0.76, 10), brassMat);
          bLeg.position.set(s * 2.35, 0.38, halfD + 0.95);
          roomGroup.add(bTop, bLeg);
        }
        break;
      }

      case 'starTurret': {
        // ♏ SCORPIO: 2-story plum townhouse fused with a tall 3.5F octagonal conical-roofed stargazing turret!
        const f2H = 2.45, f2W = W - 0.3, f2D = D - 0.25;
        const f2 = new T.Mesh(new T.BoxGeometry(f2W, f2H, f2D), wallMat);
        f2.position.set(-0.35, wallH + f2H * 0.5, -0.05);
        upper.add(f2);
        addUpperWindow(upper, { x: -1.65, y: wallH + 1.25, z: f2D * 0.5 - 0.04, w: 1.15, h: 1.38, trimMat, glowMat: upperGlowMat, grille: true });
        addUpperWindow(upper, { x: -0.15, y: wallH + 1.25, z: f2D * 0.5 - 0.04, w: 1.05, h: 1.25, trimMat, glowMat: upperGlowMat, grille: false });
        const mainRoof = new T.Mesh(new T.ConeGeometry(f2W * 0.76, 1.65, 4), roofMat);
        mainRoof.rotation.y = PI * 0.25;
        mainRoof.position.set(-0.35, wallH + f2H + 0.80, -0.05);
        upper.add(mainRoof);

        // Grounded tall octagonal 3.5F stargazing turret rising solidly from y = 0 on the right flank!
        const tx = halfW - 0.45, tz = -0.45, tBase = 0, tH = wallH + 5.15;
        const tPlinth = new T.Mesh(new T.CylinderGeometry(1.56, 1.66, 0.65, 8), stoneMat);
        tPlinth.position.set(tx, 0.25, tz);
        const turret = new T.Mesh(new T.CylinderGeometry(1.38, 1.48, tH, 8), wallAltMat);
        turret.position.set(tx, tBase + tH * 0.5, tz);
        const tMidBand = new T.Mesh(new T.CylinderGeometry(1.52, 1.52, 0.16, 8), trimMat);
        tMidBand.position.set(tx, wallH, tz);
        const tBand = new T.Mesh(new T.CylinderGeometry(1.52, 1.52, 0.18, 8), trimMat);
        tBand.position.set(tx, tBase + tH - 0.05, tz);
        const tSpireRoof = new T.Mesh(new T.ConeGeometry(1.75, 2.45, 8), roofMat);
        tSpireRoof.position.set(tx, tBase + tH + 1.22, tz);
        const finial = new T.Mesh(new T.SphereGeometry(0.18, 10, 8), lanternGlassMat);
        finial.position.set(tx, tBase + tH + 2.52, tz);
        upper.add(tPlinth, turret, tMidBand, tBand, tSpireRoof, finial);
        // Glowing observatory windows around the upper turret
        for (let a = 0; a < 4; a++) {
          const ang = a * PI * 0.5;
          addUpperWindow(upper, {
            x: tx + Math.sin(ang) * 1.40, y: tBase + tH - 1.15, z: tz + Math.cos(ang) * 1.40,
            rotY: ang, w: 0.76, h: 1.05, trimMat, glowMat: upperGlowMat, grille: false
          });
        }
        // Brass telescope peeking out from the turret!
        const scope = new T.Mesh(new T.CylinderGeometry(0.06, 0.11, 1.15, 10), brassMat);
        scope.position.set(tx + 0.65, tBase + tH - 1.25, tz + 1.38);
        scope.rotation.set(-0.55, 0.3, 0);
        upper.add(scope);
        addPottedPlant(roomGroup, -2.45, halfD + 0.75, 1.05, '#5d4a7a', '#68826b', disposables);
        break;
      }

      case 'watchdeckLodge': {
        // ♐ SAGITTARIUS: 2-story turquoise-teal & terracotta traveler's lodge with rooftop wooden watchdeck & pennant flags
        const f2H = 2.35, f2W = W - 0.2, f2D = D - 0.2;
        const f2 = new T.Mesh(new T.BoxGeometry(f2W, f2H, f2D), wallMat);
        f2.position.set(0, wallH + f2H * 0.5, -0.05);
        upper.add(f2);
        addUpperWindow(upper, { x: -1.55, y: wallH + 1.22, z: f2D * 0.5 - 0.04, w: 1.25, h: 1.30, trimMat, glowMat: upperGlowMat, grille: true });
        addUpperWindow(upper, { x: 1.55, y: wallH + 1.22, z: f2D * 0.5 - 0.04, w: 1.25, h: 1.30, trimMat, glowMat: upperGlowMat, grille: true });

        // Rooftop wooden observation watchdeck + railings + telescope post!
        const dY = wallH + f2H;
        const deck = new T.Mesh(new T.BoxGeometry(f2W + 0.7, 0.18, f2D + 0.7), woodMat);
        deck.position.set(0, dY + 0.08, -0.05);
        upper.add(deck);
        for (const sz of [-f2D * 0.5 - 0.22, f2D * 0.5 + 0.22]) {
          const rBar = new T.Mesh(new T.BoxGeometry(f2W + 0.5, 0.08, 0.08), woodMat);
          rBar.position.set(0, dY + 0.95, sz); upper.add(rBar);
        }
        for (const sx of [-f2W * 0.5 - 0.22, f2W * 0.5 + 0.22]) {
          const sBar = new T.Mesh(new T.BoxGeometry(0.08, 0.08, f2D + 0.5), woodMat);
          sBar.position.set(sx, dY + 0.95, -0.05); upper.add(sBar);
        }
        for (let px = -3; px <= 3; px++) {
          const p = new T.Mesh(new T.BoxGeometry(0.08, 0.88, 0.08), woodMat);
          p.position.set(px * (f2W * 0.16), dY + 0.52, f2D * 0.5 + 0.22);
          upper.add(p);
        }
        // Small rooftop canvas sun-sail shelter
        const sail = new T.Mesh(new T.BoxGeometry(3.2, 0.08, 2.4), awningMat);
        sail.position.set(-0.9, dY + 2.05, -0.4); sail.rotation.z = 0.14;
        for (const ox of [-2.3, 0.5]) {
          const sp = new T.Mesh(new T.CylinderGeometry(0.05, 0.06, 2.0, 8), woodMat);
          sp.position.set(ox, dY + 1.0, 0.65); upper.add(sp);
        }
        upper.add(sail);

        // Tall trail signpost + fluttering rainbow bunting flags + parked pastel bicycle!
        const signPost = new T.Mesh(new T.CylinderGeometry(0.07, 0.09, 4.4, 8), woodMat);
        signPost.position.set(halfW + 1.55, 2.2, halfD + 0.3);
        const arrow1 = new T.Mesh(new T.BoxGeometry(0.95, 0.18, 0.06), trimMat); arrow1.position.set(halfW + 1.8, 3.2, halfD + 0.3);
        const arrow2 = new T.Mesh(new T.BoxGeometry(0.95, 0.18, 0.06), awningMat); arrow2.position.set(halfW + 1.3, 2.85, halfD + 0.3); arrow2.rotation.y = 0.4;
        upper.add(signPost, arrow1, arrow2);
        animated.flags.push(...addBuntingLine(upper, new T.Vector3(halfW, dY + 1.2, halfD), new T.Vector3(halfW + 1.55, 4.2, halfD + 0.3), ['#e38b5c', '#f0c46c', '#68b4b0', '#ffffff'], disposables));
        // Cute pastel bicycle leaning on left porch
        const wheelMat = new T.MeshStandardMaterial({ color: '#45423f', roughness: 0.8 }); disposables.push(wheelMat);
        const w1 = new T.Mesh(new T.TorusGeometry(0.32, 0.04, 8, 16), wheelMat); w1.position.set(-2.75, 0.34, halfD + 0.62);
        const w2 = w1.clone(); w2.position.x = -1.95;
        const bFrame = new T.Mesh(new T.BoxGeometry(0.85, 0.06, 0.05), trimMat); bFrame.position.set(-2.35, 0.56, halfD + 0.62);
        roomGroup.add(w1, w2, bFrame);
        break;
      }

      case 'snowChalet': {
        // ♑ CAPRICORN: Steep 2.5-story alpine slate-blue & cream chalet with thick snow eaves, carved balcony & stone hearth chimney
        const f2H = 2.15, f2W = W - 0.2, f2D = D - 0.2;
        const f2 = new T.Mesh(new T.BoxGeometry(f2W, f2H, f2D), wallAltMat);
        f2.position.set(0, wallH + f2H * 0.5, -0.05);
        upper.add(f2);
        // Carved alpine wooden 2F balcony
        const bal = new T.Mesh(new T.BoxGeometry(f2W - 0.6, 0.68, 0.62), woodMat);
        bal.position.set(0, wallH + 0.36, f2D * 0.5 + 0.22);
        upper.add(bal);
        addUpperWindow(upper, { x: -1.35, y: wallH + 1.25, z: f2D * 0.5 - 0.04, w: 1.05, h: 1.22, trimMat: woodMat, glowMat: upperGlowMat, grille: false, shutters: true, shutterMat: awningMat });
        addUpperWindow(upper, { x: 1.35, y: wallH + 1.25, z: f2D * 0.5 - 0.04, w: 1.05, h: 1.22, trimMat: woodMat, glowMat: upperGlowMat, grille: false, shutters: true, shutterMat: awningMat });

        // Steep snowy alpine A-frame gable roof + thick puffy snow blanket!
        const rBase = wallH + f2H, slopeX = f2W * 0.5 + 0.88, rise = 2.85, slLen = Math.hypot(slopeX, rise), slAng = Math.atan2(rise, slopeX);
        const snowMat = new T.MeshStandardMaterial({ color: '#f3f8ff', roughness: 0.72 }); disposables.push(snowMat);
        for (const s of [-1, 1]) {
          const p = new T.Mesh(new T.BoxGeometry(slLen, 0.18, f2D + 1.3), roofMat);
          p.position.set(s * slopeX * 0.5, rBase + rise * 0.5 - 0.18, 0); p.rotation.z = -s * slAng;
          const sn = new T.Mesh(new T.BoxGeometry(slLen + 0.12, 0.24, f2D + 1.36), snowMat);
          sn.position.set(s * slopeX * 0.5, rBase + rise * 0.5 - 0.01, 0); sn.rotation.z = -s * slAng;
          upper.add(p, sn);
        }
        const gs = new T.Shape(); gs.moveTo(-f2W * 0.5, 0); gs.lineTo(f2W * 0.5, 0); gs.lineTo(0, rise); gs.closePath();
        const gGeo = new T.ExtrudeGeometry(gs, { depth: f2D - 0.04, bevelEnabled: false }); disposables.push(gGeo);
        const gable = new T.Mesh(gGeo, wallMat); gable.position.set(0, rBase - 0.05, -f2D * 0.5 + 0.02);
        upper.add(gable);
        // Cute round chalet clock under the gable peak
        const ckRing = new T.Mesh(new T.TorusGeometry(0.46, 0.08, 8, 18), brassMat);
        ckRing.position.set(0, rBase + 1.25, f2D * 0.5 + 0.04);
        const ckFace = new T.Mesh(new T.CircleGeometry(0.42, 16), lanternGlassMat);
        ckFace.position.set(0, rBase + 1.25, f2D * 0.5 + 0.05);
        upper.add(ckRing, ckFace);
        addSmokeChimney(1.95, rBase + 2.05, -0.8);

        // Stacked firewood rack under front-left awning!
        for (let r = 0; r < 3; r++) {
          for (let l = 0; l < 4; l++) {
            const log = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 0.52, 8), woodMat);
            log.rotation.x = PI * 0.5;
            log.position.set(-2.55 + l * 0.18, 0.10 + r * 0.15, halfD + 0.45);
            roomGroup.add(log);
          }
        }
        break;
      }

      case 'glassConservatory': {
        // ♒ AQUARIUS: 2-story aqua-cyan house crowned with an arched glowing 3F glass conservatory dome!
        const f2H = 2.35, f2W = W - 0.15, f2D = D - 0.2;
        const f2 = new T.Mesh(new T.BoxGeometry(f2W, f2H, f2D), wallMat);
        f2.position.set(0, wallH + f2H * 0.5, -0.05);
        upper.add(f2);
        addSteppedCornice(upper, f2W, f2D, wallH + f2H, trimMat, roofMat);
        addUpperWindow(upper, { x: -1.45, y: wallH + 1.22, z: f2D * 0.5 - 0.04, w: 1.25, h: 1.32, trimMat, glowMat: upperGlowMat, grille: true });
        addUpperWindow(upper, { x: 1.45, y: wallH + 1.22, z: f2D * 0.5 - 0.04, w: 1.25, h: 1.32, trimMat, glowMat: upperGlowMat, grille: true });

        // 3F Glowing Arched Glass Conservatory Solarium!
        const cY = wallH + f2H + 0.16, cW = f2W - 0.7, cD = f2D - 0.7;
        const consGlass = new T.MeshStandardMaterial({
          color: '#e0ffff', emissive: new T.Color('#a8f0f0'), emissiveIntensity: 0.65, transparent: true, opacity: 0.52, roughness: 0.15, side: T.DoubleSide
        });
        disposables.push(consGlass);
        const consBox = new T.Mesh(new T.BoxGeometry(cW, 1.35, cD), consGlass);
        consBox.position.set(0, cY + 0.68, -0.05);
        const consVault = new T.Mesh(new T.CylinderGeometry(cW * 0.5, cW * 0.5, cD, 18, 1, false, 0, PI), consGlass);
        consVault.rotation.x = PI * 0.5; consVault.rotation.z = PI * 0.5;
        consVault.position.set(0, cY + 1.35, -0.05);
        upper.add(consBox, consVault);
        // White ironwork conservatory ribs & interior silhouette foliage
        for (let r = -2; r <= 2; r++) {
          const rib = new T.Mesh(new T.TorusGeometry(cW * 0.505, 0.045, 8, 20, PI), trimMat);
          rib.position.set(0, cY + 1.35, -0.05 + r * (cD * 0.24));
          upper.add(rib);
        }
        addPottedPlant(upper, -1.2, 0.2, 1.1, '#ffffff', '#4e9e7e', disposables);
        upper.children[upper.children.length - 1].position.y = cY + 0.05;
        addPottedPlant(upper, 1.2, -0.4, 1.25, '#ffffff', '#3d8f72', disposables);
        upper.children[upper.children.length - 1].position.y = cY + 0.05;

        addAcUnit(upper, f2W * 0.5 + 0.16, wallH + 0.9, 0.5, PI * 0.5, disposables);
        addPottedPlant(roomGroup, -2.45, halfD + 0.72, 1.1, '#f8fcfc', '#4fa38f', disposables);
        addPottedPlant(roomGroup, 2.45, halfD + 0.72, 1.0, '#f4e18c', '#4fa38f', disposables);
        break;
      }

      case 'scallopPavilion': {
        // ♓ PISCES: Whimsical 2.5-story cotton-candy lilac pavilion with scalloped dome cap & fluttering star-windsock!
        const f2H = 2.35, f2W = W - 0.3, f2D = D - 0.3;
        const f2 = new T.Mesh(new T.BoxGeometry(f2W, f2H, f2D), wallMat);
        f2.position.set(0, wallH + f2H * 0.5, -0.05);
        upper.add(f2);
        addSteppedCornice(upper, f2W, f2D, wallH + f2H, trimMat, roofMat);
        addUpperWindow(upper, { x: -1.4, y: wallH + 1.22, z: f2D * 0.5 - 0.04, w: 1.15, h: 1.32, trimMat, glowMat: upperGlowMat, grille: true });
        addUpperWindow(upper, { x: 1.4, y: wallH + 1.22, z: f2D * 0.5 - 0.04, w: 1.15, h: 1.32, trimMat, glowMat: upperGlowMat, grille: true });

        // Storybook scalloped pastel dome pavilion cap!
        const dY = wallH + f2H + 0.14;
        const dome = new T.Mesh(new T.SphereGeometry(f2W * 0.52, 16, 12, 0, PI * 2, 0, PI * 0.54), roofMat);
        dome.scale.set(1.04, 0.85, f2D / f2W);
        dome.position.set(0, dY, -0.05);
        const starTip = new T.Mesh(new T.OctahedronGeometry(0.28, 0), lanternGlassMat);
        starTip.position.set(0, dY + f2W * 0.46 + 0.35, -0.05);
        upper.add(dome, starTip);

        // Tall wooden pole on the left with a fluttering pastel star-windsock!
        const wPole = new T.Mesh(new T.CylinderGeometry(0.05, 0.07, 6.2, 8), woodMat);
        wPole.position.set(-halfW - 1.35, 3.1, halfD - 0.3);
        const sockMat = new T.MeshStandardMaterial({ color: '#9adbd5', emissive: new T.Color('#f2c2e4'), emissiveIntensity: 0.35, side: T.DoubleSide });
        disposables.push(sockMat);
        const sock = new T.Mesh(new T.ConeGeometry(0.26, 1.45, 10, 1, true), sockMat);
        sock.rotation.z = -PI * 0.5;
        sock.position.set(-halfW - 0.55, 5.85, halfD - 0.3);
        upper.add(wPole, sock);
        animated.windsock = sock;

        // Glowing jellyfish-like paper lanterns hanging under the front awning
        for (const lx of [-2.4, -1.5, 1.5, 2.4]) {
          const jl = new T.Mesh(new T.SphereGeometry(0.14, 10, 8), lanternGlassMat);
          jl.position.set(lx, wallH - 0.78, halfD + 1.15);
          roomGroup.add(jl);
        }
        addPottedPlant(roomGroup, 2.45, halfD + 0.75, 1.0, '#8fa6e3', '#6ca89e', disposables);
        break;
      }
    }

    /* ---------- 4. THREE 1F WINDOWS WITH FLOWING TRANSLUCENT PLEATED CURTAINS ---------- */
    addWindowWithCurtains(roomGroup, { w: 2.2, h: 1.65, pos: new T.Vector3(0, 1.875, -halfD), rotY: 0, trimMat, brassMat, curtainMat, glassMat, style, disposables });
    addWindowWithCurtains(roomGroup, { w: 2.0, h: 1.65, pos: new T.Vector3(-halfW, 1.875, 0.1), rotY: PI * 0.5, trimMat, brassMat, curtainMat, glassMat, style, disposables });
    addWindowWithCurtains(roomGroup, { w: 2.0, h: 1.65, pos: new T.Vector3(halfW, 1.875, 0.1), rotY: -PI * 0.5, trimMat, brassMat, curtainMat, glassMat, style, disposables });

    /* ---------- 5. WALK-IN COZY 1F INTERIOR (BOOKSHELF, BED, SOFA, RUG, TABLE) ---------- */
    // (A) 书柜 (BOOKSHELF) — Back-left corner
    const shelfGroup = new T.Group();
    shelfGroup.position.set(-halfW + 1.15, 0, -2.52);
    const shW = style.archStyle === 'twinTower' ? 1.95 : 1.60, shH = 2.34, shD = 0.44;
    const shBack = new T.Mesh(new T.BoxGeometry(shW, shH, 0.05), woodMat); shBack.position.set(0, shH * 0.5, -shD * 0.5 + 0.025);
    const shLeft = new T.Mesh(new T.BoxGeometry(0.08, shH, shD), woodMat); shLeft.position.set(-shW * 0.5 + 0.04, shH * 0.5, 0);
    const shRight = shLeft.clone(); shRight.position.x = shW * 0.5 - 0.04;
    const shTop = new T.Mesh(new T.BoxGeometry(shW + 0.10, 0.10, shD + 0.06), woodMat); shTop.position.set(0, shH + 0.03, 0.02);
    shelfGroup.add(shBack, shLeft, shRight, shTop);

    const bookColors = ['#d97b66', '#6b94ad', '#e6bd6c', '#7fa886', '#b88cc9', '#f0a694', '#5c7c99', '#d99b52', '#8db8b5', '#c76d7e'];
    const bookMats = bookColors.map(hex => { const m = new T.MeshStandardMaterial({ color: hex, roughness: 0.72 }); disposables.push(m); return m; });
    [0.12, 0.66, 1.20, 1.74].forEach((sy, rowIdx) => {
      const plank = new T.Mesh(new T.BoxGeometry(shW - 0.12, 0.055, shD - 0.04), woodMat);
      plank.position.set(0, sy, 0.01); shelfGroup.add(plank);
      let bx = -shW * 0.5 + 0.14;
      for (let b = 0; b < 11 && bx < shW * 0.5 - 0.24; b++) {
        if (rowIdx === 2 && b === 4) {
          const stand = new T.Mesh(new T.CylinderGeometry(0.06, 0.08, 0.06, 10), brassMat);
          stand.position.set(bx + 0.10, sy + 0.055, 0.04);
          const orb = new T.Mesh(new T.SphereGeometry(0.10, 12, 10), lanternGlassMat);
          orb.position.set(bx + 0.10, sy + 0.17, 0.04);
          shelfGroup.add(stand, orb); bx += 0.28; continue;
        }
        const bw = 0.065 + rnd(rowIdx * 17 + b * 7 + index) * 0.055;
        const bh = 0.28 + rnd(rowIdx * 23 + b * 11 + index) * 0.14;
        const bd = 0.24 + rnd(rowIdx * 13 + b * 5 + index) * 0.07;
        const book = new T.Mesh(new T.BoxGeometry(bw, bh, bd), bookMats[(rowIdx * 5 + b * 3 + index) % bookMats.length]);
        const lean = (b === 7 && rowIdx % 2 === 0) ? -0.18 : 0;
        book.position.set(bx + bw * 0.5, sy + 0.028 + bh * 0.5, 0.02); book.rotation.z = lean;
        shelfGroup.add(book); bx += bw + 0.018 + (lean ? 0.06 : 0);
      }
    });
    const topPot = new T.Mesh(new T.CylinderGeometry(0.11, 0.08, 0.16, 10), flowerMats[0]);
    topPot.position.set(0.50, shH + 0.15, 0.06); shelfGroup.add(topPot);
    for (let v = 0; v < 5; v++) {
      const leaf = new T.Mesh(new T.SphereGeometry(0.08 - v * 0.008, 8, 6), bushMat);
      leaf.position.set(0.54 + Math.sin(v * 1.1) * 0.08, shH + 0.24 - v * 0.13, 0.16 + v * 0.02);
      shelfGroup.add(leaf);
    }
    roomGroup.add(shelfGroup);

    // (B) 治愈小床 (COZY BED) — Back-right corner
    const bedGroup = new T.Group();
    bedGroup.position.set(halfW - 1.48, 0, -1.78);
    const bedW = 1.84, bedL = 2.12;
    const sheetMat = new T.MeshStandardMaterial({ color: '#fdf8f0', roughness: 0.86 });
    const quiltMat = new T.MeshStandardMaterial({ map: quiltTex, roughness: 0.85 });
    const pillowMat = new T.MeshStandardMaterial({ color: style.quiltAlt, roughness: 0.88 });
    const accentPillowMat = new T.MeshStandardMaterial({ color: style.cushion, roughness: 0.82 });
    disposables.push(sheetMat, quiltMat, pillowMat, accentPillowMat);

    const bedFrame = new T.Mesh(new T.BoxGeometry(bedW + 0.12, 0.26, bedL + 0.10), woodMat); bedFrame.position.y = 0.24;
    const headBoard = new T.Mesh(new T.BoxGeometry(bedW + 0.16, 0.86, 0.12), woodMat); headBoard.position.set(0, 0.72, -bedL * 0.5 - 0.04);
    const headArch = new T.Mesh(new T.CylinderGeometry(bedW * 0.5 + 0.08, bedW * 0.5 + 0.08, 0.12, 18, 1, false, 0, PI), woodMat);
    headArch.rotation.z = PI * 0.5; headArch.rotation.y = PI * 0.5; headArch.scale.set(0.28, 1, 1); headArch.position.set(0, 1.12, -bedL * 0.5 - 0.04);
    const footBoard = new T.Mesh(new T.BoxGeometry(bedW + 0.14, 0.46, 0.10), woodMat); footBoard.position.set(0, 0.42, bedL * 0.5 + 0.03);
    bedGroup.add(bedFrame, headBoard, headArch, footBoard);

    const mattress = new T.Mesh(new T.BoxGeometry(bedW, 0.26, bedL - 0.04), sheetMat); mattress.position.y = 0.48;
    const quilt = new T.Mesh(new T.BoxGeometry(bedW + 0.08, 0.22, bedL * 0.70), quiltMat); quilt.position.set(0, 0.53, bedL * 0.15);
    const cuff = new T.Mesh(new T.CylinderGeometry(0.11, 0.11, bedW + 0.08, 12), sheetMat);
    cuff.rotation.z = PI * 0.5; cuff.scale.set(0.75, 1, 1.15); cuff.position.set(0, 0.62, -bedL * 0.20);
    bedGroup.add(mattress, quilt, cuff);

    for (const px of [-0.45, 0.45]) {
      const pillow = new T.Mesh(new T.SphereGeometry(0.35, 14, 10), pillowMat);
      pillow.scale.set(1.18, 0.42, 0.78); pillow.position.set(px, 0.73, -bedL * 0.34); pillow.rotation.x = 0.22;
      bedGroup.add(pillow);
    }
    const accentCush = new T.Mesh(new T.SphereGeometry(0.23, 12, 10), accentPillowMat);
    accentCush.scale.set(1.1, 0.52, 0.85); accentCush.position.set(0, 0.76, -bedL * 0.18); accentCush.rotation.x = 0.35;
    bedGroup.add(accentCush);

    // Bedside nightstand & warm pleated bedside lamp
    const standGroup = new T.Group(); standGroup.position.set(bedW * 0.5 + 0.38, 0, -bedL * 0.34);
    const nBody = new T.Mesh(new T.BoxGeometry(0.48, 0.56, 0.46), woodMat); nBody.position.y = 0.32;
    const lampBase = new T.Mesh(new T.CylinderGeometry(0.06, 0.11, 0.24, 12), brassMat); lampBase.position.y = 0.72;
    const lampShade = new T.Mesh(new T.CylinderGeometry(0.11, 0.21, 0.24, 14, 1, true), lanternGlassMat); lampShade.position.y = 0.92;
    const bedGlowMat = new T.SpriteMaterial({ map: glowTex, transparent: true, opacity: 0.45, blending: T.AdditiveBlending, depthWrite: false });
    disposables.push(bedGlowMat);
    const bedHalo = new T.Sprite(bedGlowMat); bedHalo.scale.set(0.85, 0.85, 1); bedHalo.position.y = 0.92;
    standGroup.add(nBody, lampBase, lampShade, bedHalo);
    bedGroup.add(standGroup);
    roomGroup.add(bedGroup);

    // Framed pastel zodiac art prints on interior walls + woven blanket basket beside the sofa
    const artMat0 = new T.MeshStandardMaterial({ map: artTex0, roughness: 0.7 });
    const artMat1 = new T.MeshStandardMaterial({ map: artTex1, roughness: 0.7 });
    disposables.push(artMat0, artMat1);
    const frame0 = new T.Mesh(new T.BoxGeometry(0.76, 0.98, 0.05), woodMat);
    frame0.position.set(halfW - 1.48, 2.02, -halfD + 0.16);
    const art0 = new T.Mesh(new T.PlaneGeometry(0.64, 0.86), artMat0);
    art0.position.set(halfW - 1.48, 2.02, -halfD + 0.19);
    const frame1 = new T.Mesh(new T.BoxGeometry(0.05, 0.88, 0.68), woodMat);
    frame1.position.set(halfW - 0.16, 1.98, -1.75);
    const art1 = new T.Mesh(new T.PlaneGeometry(0.56, 0.76), artMat1);
    art1.rotation.y = -PI * 0.5; art1.position.set(halfW - 0.19, 1.98, -1.75);
    roomGroup.add(frame0, art0, frame1, art1);

    // Woven blanket basket tucked beside the sofa
    const basketMesh = new T.Mesh(new T.CylinderGeometry(0.26, 0.20, 0.36, 12), woodMat);
    basketMesh.position.set(-halfW + 0.78, 0.18, 1.95);
    const rollBlanket = new T.Mesh(new T.CylinderGeometry(0.11, 0.11, 0.36, 10), pillowMat);
    rollBlanket.position.set(-halfW + 0.76, 0.34, 1.93); rollBlanket.rotation.z = 0.25;
    roomGroup.add(basketMesh, rollBlanket);

    // (C) 柔软沙发 (PLUSH SOFA) — Left wall beneath the window
    const sofaGroup = new T.Group();
    sofaGroup.position.set(-halfW + 0.95, 0, 0.55); sofaGroup.rotation.y = PI * 0.5;
    const sofaMat = new T.MeshStandardMaterial({ color: style.sofa, roughness: 0.90 });
    const throwMat = new T.MeshStandardMaterial({ map: quiltTex, roughness: 0.88 });
    disposables.push(sofaMat, throwMat);
    const sofaBase = new T.Mesh(new T.BoxGeometry(2.08, 0.30, 0.90), sofaMat); sofaBase.position.y = 0.28;
    const sofaBack = new T.Mesh(new T.BoxGeometry(2.08, 0.76, 0.28), sofaMat); sofaBack.position.set(0, 0.68, -0.34);
    sofaGroup.add(sofaBase, sofaBack);
    for (const sx of [-0.48, 0.48]) {
      const seat = new T.Mesh(new T.BoxGeometry(0.92, 0.22, 0.74), sofaMat); seat.position.set(sx, 0.48, 0.06);
      const backC = new T.Mesh(new T.SphereGeometry(0.45, 14, 10), sofaMat); backC.scale.set(1.05, 0.76, 0.36); backC.position.set(sx, 0.78, -0.18);
      sofaGroup.add(seat, backC);
    }
    for (const sx of [-1.04, 1.04]) {
      const arm = new T.Mesh(new T.CylinderGeometry(0.16, 0.16, 0.92, 12), sofaMat); arm.rotation.x = PI * 0.5; arm.position.set(sx, 0.56, 0);
      const armS = new T.Mesh(new T.BoxGeometry(0.24, 0.36, 0.90), sofaMat); armS.position.set(sx, 0.36, 0);
      sofaGroup.add(arm, armS);
    }
    const blanket = new T.Mesh(new T.BoxGeometry(0.45, 0.50, 0.70), throwMat); blanket.position.set(0.84, 0.52, 0.12); blanket.rotation.z = -0.14;
    const sPill1 = new T.Mesh(new T.SphereGeometry(0.22, 12, 10), accentPillowMat); sPill1.scale.set(1.05, 0.85, 0.48); sPill1.position.set(-0.66, 0.72, -0.02);
    const sPill2 = new T.Mesh(new T.SphereGeometry(0.20, 12, 10), pillowMat); sPill2.scale.set(1.0, 0.82, 0.48); sPill2.position.set(0.54, 0.70, -0.02);
    sofaGroup.add(blanket, sPill1, sPill2);
    roomGroup.add(sofaGroup);

    // (D) 编织圆地毯与圆茶几 (BRAIDED RUG & COFFEE TABLE)
    const rugMat = new T.MeshStandardMaterial({ map: rugTex, roughness: 0.92 }); disposables.push(rugMat);
    const rug = new T.Mesh(new T.CylinderGeometry(1.45, 1.45, 0.025, 32), rugMat); rug.position.set(-0.30, 0.015, 0.52);
    roomGroup.add(rug);

    const tableGroup = new T.Group(); tableGroup.position.set(-0.98, 0, 0.55);
    const tTop = new T.Mesh(new T.CylinderGeometry(0.55, 0.55, 0.06, 20), woodMat); tTop.position.y = 0.44;
    tableGroup.add(tTop);
    for (let l = 0; l < 4; l++) {
      const a = l * PI * 0.5 + PI * 0.25;
      const tLeg = new T.Mesh(new T.CylinderGeometry(0.032, 0.024, 0.44, 8), woodMat);
      tLeg.position.set(Math.cos(a) * 0.35, 0.22, Math.sin(a) * 0.35); tableGroup.add(tLeg);
    }
    const cupMat = new T.MeshStandardMaterial({ color: '#fffaf2', roughness: 0.28 }); disposables.push(cupMat);
    const cup = new T.Mesh(new T.CylinderGeometry(0.07, 0.055, 0.09, 12), cupMat); cup.position.set(0.18, 0.52, 0.12);
    const pageL = new T.Mesh(new T.BoxGeometry(0.24, 0.022, 0.30), sheetMat); pageL.position.set(-0.18, 0.485, -0.06); pageL.rotation.z = 0.08;
    const pageR = new T.Mesh(new T.BoxGeometry(0.24, 0.022, 0.30), sheetMat); pageR.position.set(0.04, 0.485, -0.06); pageR.rotation.z = -0.08;
    tableGroup.add(cup, pageL, pageR);
    // Gently rising tea-steam wisps curling up from the teacup!
    const steamMat = new T.MeshBasicMaterial({ color: '#fffaf2', transparent: true, opacity: 0.26, depthWrite: false });
    disposables.push(steamMat);
    for (let st = 0; st < 3; st++) {
      const wisp = new T.Mesh(new T.SphereGeometry(0.036, 8, 6), steamMat);
      wisp.userData = { phase: st / 3 };
      wisp.position.set(0.18, 0.62, 0.12);
      tableGroup.add(wisp);
      animated.teaSteam.push(wisp);
    }
    roomGroup.add(tableGroup);

    /* ---------- 6. UNIQUE ZODIAC INTERIOR CENTERPIECE (12 DISTINCT SIGNATURES) ---------- */
    switch (style.archStyle) {
      case 'seaside3F': {
        // ♈ Coral brass windchime hanging by the back window
        for (let i = 0; i < 5; i++) {
          const chime = new T.Mesh(new T.CylinderGeometry(0.014, 0.014, 0.32 + (i % 3) * 0.09, 8), brassMat);
          chime.position.set(-0.2 + i * 0.10, 2.55, -halfD + 0.35);
          roomGroup.add(chime);
        }
        break;
      }
      case 'greenhouse2F': {
        // ♉ Rustic bakery tea & cake cart beside the right window
        const cart = new T.Mesh(new T.BoxGeometry(0.72, 0.68, 0.48), woodMat); cart.position.set(halfW - 0.72, 0.38, 0.65);
        const cakeDome = new T.Mesh(new T.SphereGeometry(0.18, 12, 10, 0, PI * 2, 0, PI * 0.5), glassMat); cakeDome.position.set(halfW - 0.72, 0.74, 0.65);
        roomGroup.add(cart, cakeDome);
        break;
      }
      case 'twinTower': {
        // ♊ Vintage brass globe on the coffee table
        const globe = new T.Mesh(new T.SphereGeometry(0.14, 12, 10), trimMat); globe.position.set(-0.98, 0.66, 0.55);
        const stand = new T.Mesh(new T.CylinderGeometry(0.05, 0.09, 0.08, 10), brassMat); stand.position.set(-0.98, 0.50, 0.55);
        roomGroup.add(globe, stand);
        break;
      }
      case 'coastalPorthole': {
        // ♋ Glowing crescent moon mobile suspended above the bed
        const moonM = new T.Mesh(new T.TorusGeometry(0.22, 0.045, 8, 18, PI * 1.35), lanternGlassMat);
        moonM.position.set(halfW - 1.48, 2.55, -1.78); moonM.rotation.z = 0.5;
        roomGroup.add(moonM);
        break;
      }
      case 'marqueeVilla': {
        // ♌ Golden sunburst wall mirror on the right wall
        const mRing = new T.Mesh(new T.TorusGeometry(0.36, 0.06, 10, 20), brassMat);
        mRing.rotation.y = -PI * 0.5; mRing.position.set(halfW - 0.16, 1.95, 1.85);
        const mFace = new T.Mesh(new T.CircleGeometry(0.32, 18), lanternGlassMat);
        mFace.rotation.y = -PI * 0.5; mFace.position.set(halfW - 0.18, 1.95, 1.85);
        roomGroup.add(mRing, mFace);
        break;
      }
      case 'dormerAtelier': {
        // ♍ Wooden artist easel with a miniature pastel canvas
        const eLeg = new T.Mesh(new T.BoxGeometry(0.06, 1.55, 0.06), woodMat); eLeg.position.set(halfW - 0.85, 0.78, 1.45);
        const canvas = new T.Mesh(new T.BoxGeometry(0.62, 0.52, 0.05), wallAltMat);
        canvas.position.set(halfW - 0.85, 1.15, 1.45); canvas.rotation.y = -0.45;
        roomGroup.add(eLeg, canvas);
        break;
      }
      case 'symCafe': {
        // ♎ Vintage brass gramophone on a side console
        const gBase = new T.Mesh(new T.BoxGeometry(0.45, 0.68, 0.45), woodMat); gBase.position.set(halfW - 0.65, 0.34, 1.55);
        const gHorn = new T.Mesh(new T.ConeGeometry(0.22, 0.42, 12, 1, true), brassMat);
        gHorn.position.set(halfW - 0.65, 0.92, 1.55); gHorn.rotation.z = 0.75;
        roomGroup.add(gBase, gHorn);
        break;
      }
      case 'starTurret': {
        // ♏ Glowing celestial armillary sphere on the coffee table
        const arm1 = new T.Mesh(new T.TorusGeometry(0.18, 0.018, 8, 18), brassMat); arm1.position.set(-0.98, 0.68, 0.55);
        const arm2 = arm1.clone(); arm2.rotation.y = PI * 0.5;
        const core = new T.Mesh(new T.SphereGeometry(0.07, 10, 8), lanternGlassMat); core.position.set(-0.98, 0.68, 0.55);
        roomGroup.add(arm1, arm2, core);
        break;
      }
      case 'watchdeckLodge': {
        // ♐ Stacked vintage travel suitcases beside the bookshelf
        const case1 = new T.Mesh(new T.BoxGeometry(0.62, 0.24, 0.42), awningMat); case1.position.set(-halfW + 1.05, 0.12, -1.65);
        const case2 = new T.Mesh(new T.BoxGeometry(0.50, 0.20, 0.34), trimMat); case2.position.set(-halfW + 1.08, 0.34, -1.65); case2.rotation.y = 0.18;
        roomGroup.add(case1, case2);
        break;
      }
      case 'snowChalet': {
        // ♑ Warm glowing indoor stone hearth fireplace on the right wall!
        const hearth = new T.Mesh(new T.BoxGeometry(0.55, 1.65, 1.35), stoneMat);
        hearth.position.set(halfW - 0.38, 0.82, 1.55);
        const mantel = new T.Mesh(new T.BoxGeometry(0.66, 0.12, 1.48), woodMat);
        mantel.position.set(halfW - 0.42, 1.68, 1.55);
        const emberMat = new T.MeshBasicMaterial({ color: '#ff8a3d' }); disposables.push(emberMat);
        const fire = new T.Mesh(new T.ConeGeometry(0.24, 0.45, 8), emberMat);
        fire.position.set(halfW - 0.55, 0.38, 1.55);
        roomGroup.add(hearth, mantel, fire);
        animated.embers.push(fire);
        break;
      }
      case 'glassConservatory': {
        // ♒ Hanging glass terrarium globes inside the room
        for (const [gx, gz] of [[0.65, -0.45], [-0.45, -1.25]]) {
          const gOrb = new T.Mesh(new T.SphereGeometry(0.18, 12, 10), glassMat); gOrb.position.set(gx, 2.35, gz);
          const gLeaf = new T.Mesh(new T.DodecahedronGeometry(0.09, 0), bushMat); gLeaf.position.set(gx, 2.30, gz);
          roomGroup.add(gOrb, gLeaf);
        }
        break;
      }
      case 'scallopPavilion': {
        // ♓ Glowing miniature star-koi glass jar on the coffee table + sheer bed canopy hoop
        const jar = new T.Mesh(new T.CylinderGeometry(0.13, 0.13, 0.26, 12), glassMat); jar.position.set(-0.98, 0.60, 0.55);
        const starOrb = new T.Mesh(new T.SphereGeometry(0.06, 10, 8), lanternGlassMat); starOrb.position.set(-0.98, 0.60, 0.55);
        const hoop = new T.Mesh(new T.TorusGeometry(0.55, 0.03, 8, 20), brassMat);
        hoop.rotation.x = PI * 0.5; hoop.position.set(halfW - 1.48, 2.82, -1.78);
        roomGroup.add(jar, starOrb, hoop);
        break;
      }
    }

    /* ---------- 7. DREAMY LIGHTING, FAIRY LIGHTS, LIGHT SHAFTS & GOLDEN MOTES ---------- */
    const pendantGroup = new T.Group(); pendantGroup.position.set(0, wallH - 0.08, 0);
    const cord = new T.Mesh(new T.CylinderGeometry(0.015, 0.015, 0.72, 8), brassMat); cord.position.y = -0.36;
    const canopy = new T.Mesh(new T.ConeGeometry(0.30, 0.16, 14), brassMat); canopy.position.y = -0.72;
    const globe = new T.Mesh(new T.SphereGeometry(0.20, 14, 12), lanternGlassMat); globe.position.y = -0.88;
    const penGlowMat = new T.SpriteMaterial({ map: glowTex, transparent: true, opacity: 0.55, blending: T.AdditiveBlending, depthWrite: false });
    disposables.push(penGlowMat);
    const penHalo = new T.Sprite(penGlowMat); penHalo.scale.set(1.25, 1.25, 1); penHalo.position.y = -0.88;
    pendantGroup.add(cord, canopy, globe, penHalo);
    roomGroup.add(pendantGroup);

    const roomLight = new T.PointLight(style.lightColor, 2.8, 18, 1.3);
    roomLight.position.set(0, 2.85, 0.0);
    roomGroup.add(roomLight);

    // Draped catenary fairy-light garland (13 twinkling bulbs)
    const fairyBulbs = [], fairyGeo = new T.SphereGeometry(0.048, 8, 6);
    disposables.push(fairyGeo);
    const wirePts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const fx = -halfW + 0.35 + t * (W - 0.70);
      const fy = wallH - 0.22 - Math.sin(t * PI) * 0.52;
      const fz = -1.45 + Math.sin(t * PI) * 0.35;
      wirePts.push(new T.Vector3(fx, fy, fz));
      if (i > 0 && i < 14) {
        const bMat = new T.MeshBasicMaterial({ color: style.lightColor }); disposables.push(bMat);
        const bulb = new T.Mesh(fairyGeo, bMat); bulb.position.set(fx, fy - 0.04, fz);
        bulb.userData.phase = i * 0.9 + index;
        roomGroup.add(bulb); fairyBulbs.push(bulb);
      }
    }
    const fWireGeo = new T.BufferGeometry().setFromPoints(wirePts);
    const fWireMat = new T.LineBasicMaterial({ color: '#6b5742' });
    disposables.push(fWireGeo, fWireMat);
    roomGroup.add(new T.Line(fWireGeo, fWireMat));

    // Volumetric window light shafts
    const shaftGeo = new T.PlaneGeometry(1.95, 3.2); disposables.push(shaftGeo);
    const shaftBack = new T.Mesh(shaftGeo, shaftMat); shaftBack.position.set(0, 1.35, -1.55); shaftBack.rotation.x = -0.68; shaftBack.renderOrder = 5;
    const shaftLeft = new T.Mesh(shaftGeo, shaftMat); shaftLeft.position.set(-halfW + 1.45, 1.32, 0.10); shaftLeft.rotation.y = PI * 0.5; shaftLeft.rotation.x = -0.65; shaftLeft.renderOrder = 5;
    const shaftRight = new T.Mesh(shaftGeo, shaftMat); shaftRight.position.set(halfW - 1.45, 1.32, 0.10); shaftRight.rotation.y = -PI * 0.5; shaftRight.rotation.x = -0.65; shaftRight.renderOrder = 5;
    roomGroup.add(shaftBack, shaftLeft, shaftRight);

    // Dappled 4-pane window sunlight patches cast gently onto the wooden floor & rug!
    const sunPatchMat = new T.MeshBasicMaterial({
      map: sunPatchTex, transparent: true, opacity: 0.30, blending: T.AdditiveBlending, depthWrite: false
    });
    disposables.push(sunPatchMat);
    const patchConfigs = [
      { x: 0.0, z: -0.95, w: 2.2, h: 1.95, rot: 0 },
      { x: -halfW + 1.95, z: 0.35, w: 1.85, h: 1.65, rot: PI * 0.5 },
      { x: halfW - 1.95, z: 0.35, w: 1.85, h: 1.65, rot: -PI * 0.5 }
    ];
    patchConfigs.forEach((pc, idx) => {
      const pMesh = new T.Mesh(new T.PlaneGeometry(pc.w, pc.h), sunPatchMat);
      pMesh.rotation.x = -PI * 0.5;
      pMesh.rotation.z = pc.rot;
      pMesh.position.set(pc.x, 0.032, pc.z);
      pMesh.renderOrder = 3;
      pMesh.userData.phase = idx * 1.3;
      roomGroup.add(pMesh);
      animated.sunPatches.push(pMesh);
    });

    // Floating golden indoor dust motes
    const moteCount = 65, motePos = new Float32Array(moteCount * 3), moteSeed = new Float32Array(moteCount);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (rnd(i * 3 + index * 19) - 0.5) * (W - 1.2);
      motePos[i * 3 + 1] = 0.45 + rnd(i * 3 + 1 + index * 19) * 2.65;
      motePos[i * 3 + 2] = (rnd(i * 3 + 2 + index * 19) - 0.5) * (D - 1.2);
      moteSeed[i] = rnd(i * 7 + index * 11);
    }
    const moteGeo = new T.BufferGeometry();
    moteGeo.setAttribute('position', new T.BufferAttribute(motePos, 3));
    moteGeo.setAttribute('aSeed', new T.BufferAttribute(moteSeed, 1));
    const moteMat = new T.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uColor: { value: new T.Color(style.shaftColor) } },
      transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      vertexShader: `
        attribute float aSeed; uniform float uTime; varying float vAlpha;
        void main(){
          vec3 p=position;
          p.x+=sin(uTime*0.45+aSeed*19.0)*0.22; p.y+=sin(uTime*0.35+aSeed*27.0)*0.16; p.z+=cos(uTime*0.40+aSeed*13.0)*0.20;
          vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv;
          gl_PointSize=clamp((3.2+aSeed*3.8)*(10.0/max(1.8,-mv.z)),2.0,9.0);
          vAlpha=0.45+0.55*sin(uTime*(0.9+aSeed)+aSeed*40.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor; varying float vAlpha;
        void main(){
          float d=length(gl_PointCoord-0.5)*2.0; if(d>1.0)discard;
          gl_FragColor=vec4(uColor*1.4, pow(1.0-d,2.2)*vAlpha*0.72);
        }
      `
    });
    disposables.push(moteGeo, moteMat);
    const motes = new T.Points(moteGeo, moteMat); motes.renderOrder = 6;
    roomGroup.add(motes);

    scene.add(group);

    /* ---------- 8. COLLISION, FLOOR HEIGHT & ANIMATION LOOP ---------- */
    const solidBoxes = [
      { minX: -halfW - 0.2, maxX: halfW + 0.2, minZ: -halfD - 0.2, maxZ: -halfD + 0.22 },
      { minX: -halfW - 0.2, maxX: -halfW + 0.22, minZ: -halfD - 0.2, maxZ: halfD + 0.2 },
      { minX: halfW - 0.22, maxX: halfW + 0.2, minZ: -halfD - 0.2, maxZ: halfD + 0.2 },
      { minX: -halfW - 0.2, maxX: -doorW * 0.5 + 0.05, minZ: halfD - 0.22, maxZ: halfD + 0.22 },
      { minX: doorW * 0.5 - 0.05, maxX: halfW + 0.2, minZ: halfD - 0.22, maxZ: halfD + 0.22 },
      // Cozy furniture keep-out cushions
      { minX: -halfW + 0.25, maxX: -halfW + 2.05, minZ: -2.85, maxZ: -2.18 }, // Bookshelf
      { minX: halfW - 2.45, maxX: halfW - 0.25, minZ: -2.88, maxZ: -0.68 },   // Bed + nightstand
      { minX: -halfW + 0.28, maxX: -halfW + 1.48, minZ: -0.52, maxZ: 1.62 }   // Sofa
    ];

    function excludesPoint(wx, wz, pad = 1.6) {
      const { lx, lz } = toLocal(wx, wz);
      return lx >= -halfW - 1.5 - pad && lx <= halfW + 1.5 + pad && lz >= -halfD - pad && lz <= halfD + 1.7 + pad;
    }

    function isInside(wx, wz) {
      const { lx, lz } = toLocal(wx, wz);
      if (Math.abs(lx) > halfW + 0.5 || lz < -halfD - 0.5 || lz > halfD + 1.9) return 0;
      const inX = 1 - T.MathUtils.smoothstep(Math.abs(lx), halfW - 0.45, halfW + 0.2);
      const inBack = T.MathUtils.smoothstep(lz, -halfD - 0.1, -halfD + 0.35);
      const inFront = 1 - T.MathUtils.smoothstep(lz, halfD - 0.15, halfD + 1.55);
      return clamp(inX * inBack * inFront, 0, 1);
    }

    function getFloorHeight(wx, wz) {
      const { lx, lz } = toLocal(wx, wz);
      const inFootX = 1 - T.MathUtils.smoothstep(Math.abs(lx), halfW - 0.1, halfW + 0.65);
      const inFootZ = T.MathUtils.smoothstep(lz, -halfD - 0.5, -halfD + 0.1) * (1 - T.MathUtils.smoothstep(lz, halfD + 1.15, halfD + 2.35));
      const blend = clamp(inFootX * inFootZ, 0, 1);
      if (blend <= 0.001) return null;
      return { y: floorY, blend };
    }

    function constrainPlayer(nx, nz, prevX, prevZ) {
      const r = 0.40;
      const loc = toLocal(nx, nz);
      let lx = loc.lx, lz = loc.lz, collided = false;
      for (const b of solidBoxes) {
        if (lx > b.minX - r && lx < b.maxX + r && lz > b.minZ - r && lz < b.maxZ + r) {
          collided = true;
          const penL = Math.abs(lx - (b.minX - r)), penR = Math.abs((b.maxX + r) - lx);
          const penB = Math.abs(lz - (b.minZ - r)), penF = Math.abs((b.maxZ + r) - lz);
          const m = Math.min(penL, penR, penB, penF);
          if (m === penL) lx = b.minX - r;
          else if (m === penR) lx = b.maxX + r;
          else if (m === penB) lz = b.minZ - r;
          else lz = b.maxZ + r;
        }
      }
      if (!collided) return { x: nx, z: nz };
      for (const b of solidBoxes) {
        if (lx > b.minX - r + 0.02 && lx < b.maxX + r - 0.02 && lz > b.minZ - r + 0.02 && lz < b.maxZ + r - 0.02) {
          return { x: prevX, z: prevZ };
        }
      }
      return toWorld(lx, lz);
    }

    function update(time) {
      curtainMat.uniforms.uTime.value = time;
      shaftMat.uniforms.uTime.value = time;
      moteMat.uniforms.uTime.value = time;
      roomLight.intensity = 2.65 + 0.22 * Math.sin(time * 1.4 + index);

      for (let i = 0; i < fairyBulbs.length; i++) {
        const b = fairyBulbs[i];
        b.scale.setScalar(0.85 + 0.28 * (0.5 + 0.5 * Math.sin(time * 2.6 + b.userData.phase)));
      }
      for (let i = 0; i < animated.smokePuffs.length; i++) {
        const p = animated.smokePuffs[i], d = p.userData;
        const cycle = (time * 0.18 + d.phase) % 1;
        p.position.set(d.bx + Math.sin(cycle * 5 + i) * 0.22 + cycle * 0.65, d.by + cycle * 2.4, d.bz + Math.cos(cycle * 4 + i) * 0.16);
        p.scale.setScalar(0.55 + cycle * 1.65);
      }
      for (let i = 0; i < animated.flags.length; i++) {
        const f = animated.flags[i];
        f.rotation.z = Math.sin(time * 3.2 + f.userData.phase) * 0.22;
      }
      for (let i = 0; i < animated.embers.length; i++) {
        const e = animated.embers[i];
        e.scale.set(0.92 + 0.14 * Math.sin(time * 7.5 + i), 0.85 + 0.25 * Math.cos(time * 9.2), 0.92 + 0.14 * Math.sin(time * 6.8));
      }
      for (let i = 0; i < animated.teaSteam.length; i++) {
        const w = animated.teaSteam[i];
        const cyc = (time * 0.36 + w.userData.phase) % 1;
        w.position.set(0.18 + Math.sin(cyc * 5 + i) * 0.04, 0.59 + cyc * 0.34, 0.12 + Math.cos(cyc * 4 + i) * 0.03);
        w.scale.setScalar(0.55 + cyc * 1.15);
      }
      sunPatchMat.opacity = 0.26 + 0.06 * Math.sin(time * 0.65);
      if (animated.weathervane) animated.weathervane.rotation.y = Math.sin(time * 0.45) * 0.55;
      if (animated.windsock) animated.windsock.rotation.y = Math.sin(time * 2.4) * 0.28;
    }

    return {
      group, style, position: new T.Vector3(cx, baseGroundY, cz), rotY,
      excludesPoint, isInside, getFloorHeight, constrainPlayer,
      getRadarInfo() { return { x: cx, z: cz, rotY, name: style.name }; },
      update,
      stats() {
        return {
          name: style.name, archStyle: style.archStyle, stories: style.stories,
          position: [Number(cx.toFixed(2)), Number(baseGroundY.toFixed(2)), Number(cz.toFixed(2))],
          rotY: Number(rotY.toFixed(3))
        };
      },
      dispose() { disposables.forEach(d => d?.dispose?.()); }
    };
  }

  return { STYLES, create };
})();
