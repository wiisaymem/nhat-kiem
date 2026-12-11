(function () {
  const PALETTES = {
    daibang:     { hue: 0.11, sat: 1.28, val: 1.14, rgb: [245, 178, 28],  trim: [255, 238, 140], glow: "251,191,36",  type: "eagle" },
    phuonghoang: { hue: 0.59, sat: 1.22, val: 1.08, rgb: [37, 132, 245],  trim: [253, 224, 71],  glow: "56,189,248",  type: "loidon" },
    hondon:      { hue: 0.12, sat: 1.20, val: 1.12, rgb: [245, 158, 11],  trim: [254, 240, 138], glow: "250,204,21",  type: "chaos" },
    thanhvan:    { hue: 0.56, sat: 1.08, val: 1.10, rgb: [56, 189, 248],  trim: [186, 230, 253], glow: "56,189,248",  type: "cloud" },
    bangtam:     { hue: 0.52, sat: 0.78, val: 1.24, rgb: [165, 243, 252], trim: [236, 254, 255], glow: "125,211,252", type: "frost" },
    tuloi:       { hue: 0.77, sat: 1.18, val: 1.05, rgb: [168, 85, 247],  trim: [233, 213, 255], glow: "192,132,252", type: "thunder" },
    thanhlong:   { hue: 0.41, sat: 1.15, val: 1.04, rgb: [16, 185, 129],  trim: [167, 243, 208], glow: "52,211,153",  type: "dragon" },
    uminh:       { hue: 0.73, sat: 0.90, val: 0.76, rgb: [99, 102, 241],  trim: [199, 210, 254], glow: "129,140,248", type: "wisp" },
    tinhhai:     { hue: 0.63, sat: 1.12, val: 1.04, rgb: [59, 130, 246],  trim: [191, 219, 254], glow: "96,165,250",  type: "stars" }
  };

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return [h, s, l];
  }
  function hslToRgb(h, s, l) {
    if (s === 0) { const v = Math.round(l * 255); return [v, v, v]; }
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    const f = t => {
      if (t < 0) t += 1; if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    return [Math.round(f(h + 1 / 3) * 255), Math.round(f(h) * 255), Math.round(f(h - 1 / 3) * 255)];
  }

  function buildRecoloredSheets() {
    const pack = window.__TT_PACK;
    if (!pack || !pack.ttImg) return;
    const baseImg = pack.ttImg("");
    if (!baseImg || !baseImg.complete || !baseImg.naturalWidth) {
      if (baseImg && !baseImg.__lpHooked) {
        baseImg.__lpHooked = true;
        baseImg.addEventListener("load", buildRecoloredSheets, { once: true });
      }
      return;
    }
    const w = baseImg.naturalWidth, h = baseImg.naturalHeight;
    const srcCv = document.createElement("canvas");
    srcCv.width = w; srcCv.height = h;
    const sctx = srcCv.getContext("2d");
    sctx.drawImage(baseImg, 0, 0);
    const baseData = sctx.getImageData(0, 0, w, h).data;

    for (const [id, pal] of Object.entries(PALETTES)) {
      if (pack.TTI[id]) continue;
      if (!pack.TT_SK.includes(id)) pack.TT_SK.push(id);
      const cv = document.createElement("canvas");
      cv.width = w; cv.height = h;
      const ctx = cv.getContext("2d");
      const im = ctx.createImageData(w, h);
      const d = im.data;
      for (let i = 0; i < baseData.length; i += 4) {
        const a = baseData[i + 3];
        if (a < 10) { d[i + 3] = 0; continue; }
        const r = baseData[i], g = baseData[i + 1], b = baseData[i + 2];
        const py = Math.floor((i >> 2) / w) % 232;
        const [H, S, L] = rgbToHsl(r, g, b);
        const isCloak = py >= 104 && H >= 0.06 && H <= 0.24 && S >= 0.12 && L >= 0.15 && L <= 0.78;
        const isTrim = py >= 106 && H >= 0.09 && H <= 0.18 && S >= 0.28 && L >= 0.50 && L <= 0.80;
        const isInnerRobe = py >= 114 && L >= 0.70 && L <= 0.94 && (r - b) <= 32 && (g - b) <= 24;
        if (isTrim) {
          d[i]     = Math.min(255, Math.round(pal.trim[0] * 0.90 + r * 0.10));
          d[i + 1] = Math.min(255, Math.round(pal.trim[1] * 0.90 + g * 0.10));
          d[i + 2] = Math.min(255, Math.round(pal.trim[2] * 0.90 + b * 0.10));
        } else if (isCloak) {
          const contrastL = L < 0.42 ? L * 0.88 : L * 1.12;
          const targetL = Math.min(0.88, Math.max(0.13, contrastL * pal.val));
          const targetS = Math.min(1.0, Math.max(0.52, S * pal.sat + 0.38));
          const [nr, ng, nb] = hslToRgb(pal.hue, targetS, targetL);
          d[i]     = Math.min(255, Math.round(nr * 0.70 + pal.rgb[0] * 0.30 * L * 1.45));
          d[i + 1] = Math.min(255, Math.round(ng * 0.70 + pal.rgb[1] * 0.30 * L * 1.45));
          d[i + 2] = Math.min(255, Math.round(nb * 0.70 + pal.rgb[2] * 0.30 * L * 1.45));
        } else if (isInnerRobe) {
          d[i]     = Math.round(r * 0.58 + pal.rgb[0] * 0.42);
          d[i + 1] = Math.round(g * 0.58 + pal.rgb[1] * 0.42);
          d[i + 2] = Math.round(b * 0.58 + pal.rgb[2] * 0.42);
        } else {
          d[i] = r; d[i + 1] = g; d[i + 2] = b;
        }
        d[i + 3] = a;
      }
      ctx.putImageData(im, 0, 0);
      const outImg = new Image();
      outImg._k = pack.TT_SK.indexOf(id) + 1;
      outImg.src = cv.toDataURL("image/png");
      pack.TTI[id] = outImg;
    }
    if (typeof window.renderLobby === "function") try { window.renderLobby(); } catch {}
  }

  const CHAR_PALETTES = Object.assign({}, PALETTES, {
    mecngoc: { hue: 0.44, sat: 0.65, val: 0.68, rgb: [38, 92, 78],   trim: [110, 231, 183] },
    tukim:   { hue: 0.76, sat: 1.05, val: 0.90, rgb: [139, 92, 246], trim: [250, 204, 21] },
    bachy:   { hue: 0.50, sat: 0.28, val: 1.32, rgb: [226, 244, 250],trim: [167, 243, 208] },
    hoalien: { hue: 0.04, sat: 1.25, val: 1.08, rgb: [239, 68, 68],  trim: [253, 186, 116] },
    huyety:  { hue: 0.98, sat: 1.25, val: 0.85, rgb: [185, 28, 28],  trim: [248, 113, 113] }
  });
  const CHAR_OUTFIT_ORDER = Object.keys(CHAR_PALETTES);
  const sheetBaseCache = new WeakMap();
  const charSheetCache = new WeakMap();
  const loivanSheetCache = new WeakMap();

  window.__getActiveOutfitId = function (charKey) {
    const scope = window.__NK47_OUTFIT;
    return scope && (!charKey || scope.ch === charKey) ? scope.id : "";
  };
  const readySheets = new Set();
  let readyQueued = false;
  window.__nk47SheetLoaded = function (ch, sheet) {
    if (!["loivan", "uyen", "hoadiep"].includes(ch) || (ch === "loivan" && sheet !== "idle_down")) return;
    readySheets.add(ch);
    if (readyQueued) return;
    readyQueued = true;
    queueMicrotask(() => {
      readyQueued = false;
      const chars = [...readySheets];
      readySheets.clear();
      for (const key of chars) window.dispatchEvent(new CustomEvent("nk47-sheet-ready", { detail: key }));
    });
  };

  function getBasePixels(img) {
    let entry = sheetBaseCache.get(img);
    if (entry) return entry;
    const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
    if (!w || !h) return null;
    const sc = document.createElement("canvas");
    sc.width = w; sc.height = h;
    const sctx = sc.getContext("2d");
    sctx.drawImage(img, 0, 0);
    const data = sctx.getImageData(0, 0, w, h).data;
    entry = { w, h, data };
    sheetBaseCache.set(img, entry);
    return entry;
  }

  function recolorPixels(charKey, base, pal) {
    const { w, h, data } = base;
    const cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    cv.naturalWidth = w; cv.naturalHeight = h;
    const ctx = cv.getContext("2d");
    const im = ctx.createImageData(w, h);
    const d = im.data;
    d.set(data);

    const cellW = charKey === "loivan" ? 384 : (charKey === "uyen" ? 193 : 207);
    const cellH = charKey === "loivan" ? 370 : (charKey === "uyen" ? 198 : 207);
    const minPy = charKey === "loivan" ? 180 : (charKey === "uyen" ? 121 : 118);

    for (let y = 0; y < h; y++) {
      const py = y % cellH;
      if (py < minPy) continue;
      const rowOff = y * w * 4;
      for (let x = 0; x < w; x++) {
        const i = rowOff + x * 4;
        const a = d[i + 3];
        if (a < 10) continue;
        const r = d[i], g = d[i + 1], b = d[i + 2];
        const [H, S, L] = rgbToHsl(r, g, b);
        if (L < 0.12) continue;

        if (charKey === "loivan") {
          if (H >= 0.03 && H <= 0.11 && L > 0.52 && S < 0.65) continue;
          const isTrim = H >= 0.08 && H <= 0.17 && S >= 0.30 && L >= 0.42;
          const isRobe = (H >= 0.45 && H <= 0.72 && S >= 0.22 && L <= 0.62) || (H >= 0.50 && H <= 0.70 && S >= 0.40 && L <= 0.72);
          if (isTrim) {
            d[i]     = Math.min(255, Math.round(pal.trim[0] * 0.88 + r * 0.12));
            d[i + 1] = Math.min(255, Math.round(pal.trim[1] * 0.88 + g * 0.12));
            d[i + 2] = Math.min(255, Math.round(pal.trim[2] * 0.88 + b * 0.12));
          } else if (isRobe) {
            const cL = L < 0.40 ? L * 0.90 : L * 1.12;
            const tL = Math.min(0.86, Math.max(0.14, cL * pal.val));
            const tS = Math.min(1.0, Math.max(0.55, S * pal.sat + 0.35));
            const [nr, ng, nb] = hslToRgb(pal.hue, tS, tL);
            d[i]     = Math.min(255, Math.round(nr * 0.68 + pal.rgb[0] * 0.32 * L * 1.5));
            d[i + 1] = Math.min(255, Math.round(ng * 0.68 + pal.rgb[1] * 0.32 * L * 1.5));
            d[i + 2] = Math.min(255, Math.round(nb * 0.68 + pal.rgb[2] * 0.32 * L * 1.5));
          }
        } else if (charKey === "uyen") {
          if (L < 0.14) continue;
          if (H >= 0.03 && H <= 0.11 && L > 0.60 && S < 0.65) continue;
          const fx = x % cellW;
          const isWhiteCloth = L >= 0.78 && S <= 0.44 && fx >= 72 && (py >= 128 || fx >= 96);
          const minPinkFx = py < 138 ? 96 : 84;
          const isDressPink = fx >= minPinkFx && py >= 124 && (H >= 0.86 || H <= 0.04) && S >= 0.24 && L >= 0.25 && L < 0.76;
          const isTrim = fx >= 95 && py >= 122 && py <= 155 && H >= 0.08 && H <= 0.16 && S >= 0.35 && L >= 0.45;
          if (isTrim) {
            d[i]     = Math.min(255, Math.round(pal.trim[0] * 0.85 + r * 0.15));
            d[i + 1] = Math.min(255, Math.round(pal.trim[1] * 0.85 + g * 0.15));
            d[i + 2] = Math.min(255, Math.round(pal.trim[2] * 0.85 + b * 0.15));
          } else if (isDressPink) {
            const cL = L < 0.42 ? L * 0.90 : L * 1.10;
            const tL = Math.min(0.85, Math.max(0.16, cL * pal.val));
            const tS = Math.min(1.0, Math.max(0.55, S * pal.sat + 0.30));
            const [nr, ng, nb] = hslToRgb(pal.hue, tS, tL);
            d[i]     = Math.min(255, Math.round(nr * 0.65 + pal.rgb[0] * 0.35 * L * 1.4));
            d[i + 1] = Math.min(255, Math.round(ng * 0.65 + pal.rgb[1] * 0.35 * L * 1.4));
            d[i + 2] = Math.min(255, Math.round(nb * 0.65 + pal.rgb[2] * 0.35 * L * 1.4));
          } else if (isWhiteCloth) {
            const shade = (L - 0.72) / 0.28;
            const baseL = Math.min(0.92, 0.58 + shade * 0.28);
            const [nr, ng, nb] = hslToRgb(pal.hue, Math.min(0.75, pal.sat * 0.55), baseL);
            d[i]     = Math.round(r * 0.25 + nr * 0.75);
            d[i + 1] = Math.round(g * 0.25 + ng * 0.75);
            d[i + 2] = Math.round(b * 0.25 + nb * 0.75);
          }
        } else if (charKey === "hoadiep") {
          if (L < 0.14) continue;
          if (H >= 0.03 && H <= 0.11 && L > 0.60 && S < 0.65) continue;
          const fx = x % cellW;
          const inDressX = py < 135 ? (fx >= 98 && fx <= 138) : (py < 148 ? (fx >= 82 && fx <= 154) : (fx >= 50 && fx <= 172));
          const isWhiteDress = inDressX && L >= 0.68 && S <= 0.22;
          const isDressRed = fx >= 82 && fx <= 152 && py >= 122 && (H >= 0.88 || H <= 0.05) && S >= 0.30 && L >= 0.20 && L < 0.68;
          if (isDressRed) {
            d[i]     = Math.min(255, Math.round(pal.trim[0] * 0.80 + r * 0.20));
            d[i + 1] = Math.min(255, Math.round(pal.trim[1] * 0.80 + g * 0.20));
            d[i + 2] = Math.min(255, Math.round(pal.trim[2] * 0.80 + b * 0.20));
          } else if (isWhiteDress) {
            const shade = Math.max(0, Math.min(1, (L - 0.66) / 0.34));
            const tL = Math.min(0.86, Math.max(0.28, (0.45 + shade * 0.38) * pal.val));
            const [nr, ng, nb] = hslToRgb(pal.hue, Math.min(0.85, pal.sat * 0.68), tL);
            d[i]     = Math.round(r * 0.18 + nr * 0.82);
            d[i + 1] = Math.round(g * 0.18 + ng * 0.82);
            d[i + 2] = Math.round(b * 0.18 + nb * 0.82);
          }
        }
      }
    }
    ctx.putImageData(im, 0, 0);
    return cv;
  }

  window.__recolorCharSheet = function (charKey, origImg, outfitId) {
    if (!outfitId || !CHAR_PALETTES[outfitId] || !origImg || !origImg.complete || !origImg.naturalWidth) return null;
    const key = charKey + ":" + outfitId;
    let map = charSheetCache.get(origImg);
    if (!map) { map = new Map(); charSheetCache.set(origImg, map); }
    let cached = map.get(key);
    if (cached) return cached;
    const base = getBasePixels(origImg);
    if (!base) return null;
    const cv = recolorPixels(charKey, base, CHAR_PALETTES[outfitId]);
    const idx = CHAR_OUTFIT_ORDER.indexOf(outfitId) + 1;
    cached = { cv, idx };
    map.set(key, cached);
    return cached;
  };

  window.__recolorLoivanSheet = function (origImg) {
    const outfitId = window.__getActiveOutfitId("loivan");
    if (!outfitId || !CHAR_PALETTES[outfitId] || !origImg || !origImg.complete || !origImg.naturalWidth) return origImg;
    let map = loivanSheetCache.get(origImg);
    if (!map) { map = new Map(); loivanSheetCache.set(origImg, map); }
    let cv = map.get(outfitId);
    if (cv) return cv;
    const base = getBasePixels(origImg);
    if (!base) return origImg;
    cv = recolorPixels("loivan", base, CHAR_PALETTES[outfitId]);
    map.set(outfitId, cv);
    return cv;
  };

  function drawSparkleStar(c, sx, sy, r, color) {
    c.save();
    c.translate(sx, sy);
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(0, -r);
    c.quadraticCurveTo(r * 0.18, -r * 0.18, r, 0);
    c.quadraticCurveTo(r * 0.18, r * 0.18, 0, r);
    c.quadraticCurveTo(-r * 0.18, r * 0.18, -r, 0);
    c.quadraticCurveTo(-r * 0.18, -r * 0.18, 0, -r);
    c.closePath();
    c.fill();
    c.restore();
  }

  function drawOneCurvedFeather(c, len, w, bend, sc, grad, edgeCol, rachisCol) {
    c.beginPath();
    c.moveTo(0, -w * 0.28);
    c.bezierCurveTo(len * 0.32, -w * 0.85 + bend * 0.3, len * 0.72, -w * 0.45 + bend, len, bend * 0.85);
    c.bezierCurveTo(len * 0.75, w * 0.65 + bend, len * 0.35, w * 0.55 + bend * 0.3, 0, w * 0.25);
    c.closePath();
    c.fillStyle = grad;
    c.fill();
    c.strokeStyle = edgeCol;
    c.lineWidth = 0.75 * sc;
    c.stroke();

    // Sống lông (rachis) uốn cong mềm
    c.strokeStyle = rachisCol;
    c.lineWidth = 0.65 * sc;
    c.beginPath();
    c.moveTo(1 * sc, 0);
    c.quadraticCurveTo(len * 0.5, bend * 0.55, len * 0.92, bend * 0.8);
    c.stroke();
  }

  function drawGracefulWing(c, x, cy, sc, t, moving, cfg) {
    const baseFlap = Math.sin(t * (moving ? 6.2 : 2.9)) * (moving ? 0.14 : 0.08);
    const sweepBack = moving ? 0.16 : 0;

    for (const side of [-1, 1]) {
      c.save();
      c.translate(x + side * 4.5 * sc, cy);
      c.scale(side, 1);

      // Hào quang phát sáng sau cánh
      c.save();
      c.globalCompositeOperation = "lighter";
      const wg = c.createRadialGradient(18 * sc, -4 * sc, 2 * sc, 22 * sc, -2 * sc, 36 * sc);
      wg.addColorStop(0, cfg.glowCore);
      wg.addColorStop(0.55, cfg.glowMid);
      wg.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = wg;
      c.beginPath(); c.ellipse(22 * sc, -2 * sc, 34 * sc, 22 * sc, -0.2, 0, Math.PI * 2); c.fill();
      c.restore();

      // Tầng 1: 9 lông cánh sơ cấp uốn lượn có độ trễ pha
      const primCount = cfg.primCount || 9;
      for (let i = 0; i < primCount; i++) {
        const frac = i / (primCount - 1);
        const wave = Math.sin(t * (moving ? 6.2 : 2.9) - i * 0.24) * 0.07;
        const ang = -0.92 + frac * 1.62 + baseFlap + wave - sweepBack;
        const len = (cfg.wingSpan || 43) * (1.0 - Math.pow(frac, 1.35) * 0.42) * sc;
        const w = (5.6 - frac * 1.4) * sc;
        const bend = (4.5 - frac * 7.5) * sc;
        c.save();
        c.rotate(ang);
        const grad = c.createLinearGradient(0, 0, len, 0);
        grad.addColorStop(0, cfg.cRoot);
        grad.addColorStop(0.52, cfg.cMid);
        grad.addColorStop(0.86, cfg.cTip);
        grad.addColorStop(1, cfg.cTipGlow);
        drawOneCurvedFeather(c, len, w, bend, sc, grad, cfg.cEdge, cfg.cRachis);

        // Đầu lông phát sáng lấp lánh
        if (i % 2 === 0) {
          const pulse = 0.45 + 0.55 * Math.sin(t * 5.2 + i * 1.9 + side);
          c.save();
          c.globalCompositeOperation = "lighter";
          drawSparkleStar(c, len * 0.94, bend * 0.8, (2.3 + pulse * 1.4) * sc, `rgba(${cfg.sparkRgb},${0.5 + pulse * 0.5})`);
          c.restore();
        }
        c.restore();
      }

      // Tầng 2: 7 lông cánh thứ cấp xếp lớp mềm mại
      for (let i = 0; i < 7; i++) {
        const frac = i / 6;
        const wave = Math.sin(t * 2.9 - i * 0.2) * 0.05;
        const ang = -0.68 + frac * 1.30 + baseFlap + wave - sweepBack;
        const len = (cfg.wingSpan || 43) * 0.65 * (1 - frac * 0.28) * sc;
        const w = 5.4 * sc;
        const bend = (2.5 - frac * 4.5) * sc;
        c.save();
        c.rotate(ang);
        const grad = c.createLinearGradient(0, 0, len, 0);
        grad.addColorStop(0, cfg.cRoot);
        grad.addColorStop(0.6, cfg.cSec);
        grad.addColorStop(1, cfg.cMid);
        drawOneCurvedFeather(c, len, w, bend, sc, grad, cfg.cEdge, cfg.cRachis);
        c.restore();
      }

      // Tầng 3: 5 lông phủ vai mượt mà + xương cánh phát sáng
      for (let i = 0; i < 5; i++) {
        const frac = i / 4;
        const ang = -0.52 + frac * 1.05 + baseFlap * 0.7 - sweepBack;
        const len = (cfg.wingSpan || 43) * 0.36 * (1 - frac * 0.18) * sc;
        c.save();
        c.rotate(ang);
        const grad = c.createLinearGradient(0, 0, len, 0);
        grad.addColorStop(0, cfg.cShoulder);
        grad.addColorStop(1, cfg.cTip);
        drawOneCurvedFeather(c, len, 4.4 * sc, 1.5 * sc, sc, grad, cfg.cEdge, cfg.cRachis);
        c.restore();
      }

      // Nếu là Lôi Độn Hàn Lập: tia sét vàng chạy dọc sống cánh
      if (cfg.goldenBolts) {
        c.save();
        c.globalCompositeOperation = "lighter";
        c.rotate(baseFlap - sweepBack);
        c.strokeStyle = "rgba(253, 224, 71, 0.95)";
        c.lineWidth = 1.35 * sc;
        for (let b = 0; b < 2; b++) {
          const phase = Math.sin(t * 16 + b * 2.7 + side);
          if (phase > -0.25) {
            const ang = -0.45 + b * 0.55;
            c.save();
            c.rotate(ang);
            c.beginPath();
            c.moveTo(4 * sc, 0);
            c.lineTo(14 * sc, (b ? -3 : 3.5) * sc);
            c.lineTo(24 * sc, (b ? 2.5 : -3) * sc);
            c.lineTo(36 * sc, (b ? -2 : 2) * sc);
            c.stroke();
            c.restore();
          }
        }
        c.restore();
      }

      c.restore();
    }
  }

  function drawFootRing(c, x, y, sc, t, primaryRgb, secondaryRgb) {
    c.save();
    c.globalCompositeOperation = "lighter";
    const rg = c.createRadialGradient(x, y, 2 * sc, x, y, 26 * sc);
    rg.addColorStop(0, `rgba(${primaryRgb},0.34)`);
    rg.addColorStop(0.65, `rgba(${primaryRgb},0.14)`);
    rg.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = rg;
    c.beginPath(); c.ellipse(x, y, 26 * sc, 9.2 * sc, 0, 0, Math.PI * 2); c.fill();

    // Vòng ngoài xoay
    c.strokeStyle = `rgba(${primaryRgb},0.78)`;
    c.lineWidth = 1.5 * sc;
    c.beginPath(); c.ellipse(x, y, 24 * sc, 8.0 * sc, 0, 0, Math.PI * 2); c.stroke();

    // Các vạch rune xoay quanh vòng ngoài
    for (let i = 0; i < 10; i++) {
      const a = t * 1.4 + i * (Math.PI * 2 / 10);
      const rx = x + Math.cos(a) * 24 * sc;
      const ry = y + Math.sin(a) * 8.0 * sc;
      c.fillStyle = `rgba(${secondaryRgb},0.92)`;
      c.beginPath(); c.arc(rx, ry, 1.3 * sc, 0, Math.PI * 2); c.fill();
    }

    // Vòng trong phát sáng
    c.strokeStyle = `rgba(${secondaryRgb},0.65)`;
    c.lineWidth = 1.1 * sc;
    c.beginPath(); c.ellipse(x, y, 16.5 * sc, 5.4 * sc, 0, 0, Math.PI * 2); c.stroke();
    c.restore();
  }

  function patchSkinFx() {
    const F = window.SKINFX;
    if (!F || F.__lpPatched) return;
    const origHas = F.has, origBack = F.back, origFront = F.front;
    F.has = id => !!PALETTES[id] || origHas(id);

    F.back = (c, id, x, y, t, m, d, s) => {
      const pal = PALETTES[id];
      if (!pal) return origBack(c, id, x, y, t, m, d, s);
      const sc = s || 1;
      const moving = !!m;
      c.save();

      if (pal.type === "eagle") {
        drawFootRing(c, x, y, sc, t, "245,158,11", "254,240,138");
        drawGracefulWing(c, x, y - 24 * sc, sc, t, moving, {
          primCount: 9, wingSpan: 44,
          cRoot: "#78350f", cMid: "#d97706", cTip: "#facc15", cTipGlow: "#fef9c3",
          cSec: "#b45309", cShoulder: "#f59e0b",
          cEdge: "rgba(254,240,138,0.88)", cRachis: "rgba(255,251,235,0.65)",
          glowCore: "rgba(250,204,21,0.38)", glowMid: "rgba(245,158,11,0.14)",
          sparkRgb: "254,249,195", goldenBolts: false
        });
      } else if (pal.type === "loidon") {
        // Cánh Lôi Độn của Hàn Lập: Lông xanh lam uyển chuyển + tia sét vàng
        drawFootRing(c, x, y, sc, t, "56,189,248", "253,224,71");
        drawGracefulWing(c, x, y - 24 * sc, sc, t, moving, {
          primCount: 9, wingSpan: 43,
          cRoot: "#1e3a8a", cMid: "#2563eb", cTip: "#38bdf8", cTipGlow: "#e0f2fe",
          cSec: "#1d4ed8", cShoulder: "#60a5fa",
          cEdge: "rgba(186,230,253,0.92)", cRachis: "rgba(253,224,71,0.85)",
          glowCore: "rgba(56,189,248,0.42)", glowMid: "rgba(37,99,235,0.16)",
          sparkRgb: "253,224,71", goldenBolts: true
        });
      } else if (pal.type === "chaos") {
        drawFootRing(c, x, y, sc, t, "245,158,11", "255,255,220");
        drawGracefulWing(c, x, y - 24 * sc, sc, t, moving, {
          primCount: 7, wingSpan: 36,
          cRoot: "rgba(217,119,6,0.85)", cMid: "rgba(250,204,21,0.9)", cTip: "rgba(254,249,195,0.95)", cTipGlow: "#ffffff",
          cSec: "rgba(245,158,11,0.82)", cShoulder: "#fef08a",
          cEdge: "rgba(255,255,255,0.85)", cRachis: "rgba(255,255,255,0.6)",
          glowCore: "rgba(254,240,138,0.34)", glowMid: "rgba(245,158,11,0.12)",
          sparkRgb: "255,255,230", goldenBolts: false
        });
        c.save();
        c.translate(x, y - 26 * sc); c.rotate(t * 0.65); c.globalCompositeOperation = "lighter";
        c.strokeStyle = "rgba(250,204,21,0.58)"; c.lineWidth = 1.2 * sc;
        c.beginPath(); c.arc(0, 0, 21 * sc, 0, Math.PI * 2); c.stroke();
        c.beginPath(); c.arc(0, 0, 15 * sc, 0, Math.PI * 2); c.stroke();
        for (let i = 0; i < 8; i++) {
          c.save(); c.rotate(i * Math.PI / 4);
          for (let bar = 0; bar < 3; bar++) {
            const ry = -16.5 * sc - bar * 2.1 * sc;
            c.fillStyle = "rgba(254,240,138,0.88)";
            if ((i >> bar) & 1) c.fillRect(-3.2 * sc, ry, 6.4 * sc, 1.1 * sc);
            else { c.fillRect(-3.2 * sc, ry, 2.5 * sc, 1.1 * sc); c.fillRect(0.7 * sc, ry, 2.5 * sc, 1.1 * sc); }
          }
          c.restore();
        }
        c.restore();
      } else if (pal.type === "cloud") {
        drawFootRing(c, x, y, sc, t, "56,189,248", "186,230,253");
        c.save(); c.globalCompositeOperation = "lighter";
        for (const side of [-1, 1]) {
          const bob = Math.sin(t * 3.2 + side) * 2.5 * sc;
          c.save(); c.translate(x + side * 14 * sc, y - 25 * sc + bob); c.rotate(side * 0.42);
          c.fillStyle = "rgba(186,230,253,0.92)";
          c.beginPath(); c.moveTo(0, -17 * sc); c.lineTo(2.4 * sc, 8 * sc); c.lineTo(-2.4 * sc, 8 * sc); c.closePath(); c.fill();
          c.fillStyle = "#38bdf8"; c.fillRect(-4.5 * sc, 8 * sc, 9 * sc, 2 * sc);
          c.fillStyle = "#0284c7"; c.fillRect(-1.2 * sc, 10 * sc, 2.4 * sc, 5 * sc);
          c.restore();
        }
        c.restore();
      } else if (pal.type === "frost") {
        drawFootRing(c, x, y, sc, t, "125,211,252", "236,254,255");
        c.save(); c.translate(x, y - 24 * sc); c.rotate(t * 0.6); c.globalCompositeOperation = "lighter";
        c.strokeStyle = "rgba(165,243,252,0.75)"; c.lineWidth = 1.4 * sc;
        for (let i = 0; i < 6; i++) {
          c.save(); c.rotate(i * Math.PI / 3);
          c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -23 * sc); c.stroke();
          c.beginPath(); c.moveTo(-4 * sc, -15 * sc); c.lineTo(0, -19 * sc); c.lineTo(4 * sc, -15 * sc); c.stroke();
          c.restore();
        }
        c.beginPath(); c.arc(0, 0, 14 * sc, 0, Math.PI * 2); c.stroke();
        c.restore();
        for (const side of [-1, 1]) {
          const bx = x + side * 20 * sc, by = y - 22 * sc + Math.sin(t * 2.8 + side) * 3 * sc;
          c.fillStyle = "rgba(186,230,253,0.85)";
          c.beginPath(); c.moveTo(bx, by - 7 * sc); c.lineTo(bx + 3.5 * sc, by); c.lineTo(bx, by + 7 * sc); c.lineTo(bx - 3.5 * sc, by); c.closePath(); c.fill();
        }
      } else if (pal.type === "thunder") {
        drawFootRing(c, x, y, sc, t, "168,85,247", "233,213,255");
        c.save(); c.globalCompositeOperation = "lighter";
        const pts = [];
        for (let i = 0; i < 5; i++) {
          const ang = t * 1.15 + i * 1.2566 - Math.PI / 2;
          pts.push([x + Math.cos(ang) * 23 * sc, y - 25 * sc + Math.sin(ang) * 21 * sc]);
        }
        c.strokeStyle = "rgba(192,132,252,0.72)"; c.lineWidth = 1.4 * sc;
        c.beginPath(); pts.forEach((p, idx) => idx ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.stroke();
        for (const [px, py] of pts) {
          c.fillStyle = "#581c87"; c.strokeStyle = "#e9d5ff"; c.lineWidth = 1.2 * sc;
          c.beginPath(); c.arc(px, py, 3.8 * sc, 0, Math.PI * 2); c.fill(); c.stroke();
          c.fillStyle = "#fde047"; c.beginPath(); c.arc(px, py, 1.3 * sc, 0, Math.PI * 2); c.fill();
        }
        c.restore();
      } else if (pal.type === "dragon") {
        drawFootRing(c, x, y, sc, t, "16,185,129", "167,243,208");
        c.save(); c.globalCompositeOperation = "lighter";
        for (let k = 0; k < 20; k++) {
          const u = k / 19, ang = t * 2.2 - u * 4.4;
          const rx = x + Math.cos(ang) * (20 - u * 4) * sc, ry = y - 6 * sc - u * 34 * sc + Math.sin(ang) * 5 * sc;
          c.fillStyle = k % 2 === 0 ? "rgba(16,185,129,0.85)" : "rgba(52,211,153,0.9)";
          c.beginPath(); c.arc(rx, ry, (4.2 - u * 1.6) * sc, 0, Math.PI * 2); c.fill();
        }
        const hang = t * 2.2, hx = x + Math.cos(hang) * 20 * sc, hy = y - 6 * sc + Math.sin(hang) * 5 * sc;
        c.fillStyle = "#34d399"; c.beginPath(); c.ellipse(hx, hy, 5.2 * sc, 3.6 * sc, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#fde047"; c.lineWidth = 1.3 * sc;
        c.beginPath(); c.moveTo(hx - 2 * sc, hy - 2 * sc); c.lineTo(hx - 5 * sc, hy - 7 * sc);
        c.moveTo(hx + 2 * sc, hy - 2 * sc); c.lineTo(hx + 5 * sc, hy - 7 * sc); c.stroke();
        c.restore();
      } else if (pal.type === "wisp") {
        drawFootRing(c, x, y, sc, t, "99,102,241", "199,210,254");
        c.save();
        for (let i = 0; i < 4; i++) {
          c.fillStyle = "rgba(49,46,129,0.42)";
          c.beginPath(); c.arc(x + Math.sin(t * 2 + i * 1.5) * 14 * sc, y - 14 * sc - i * 6 * sc, (9 - i) * sc, 0, Math.PI * 2); c.fill();
        }
        c.globalCompositeOperation = "lighter";
        for (let i = 0; i < 3; i++) {
          const a = t * 2.3 + i * 2.094, wx = x + Math.cos(a) * 20 * sc, wy = y - 22 * sc + Math.sin(a * 1.5) * 9 * sc;
          c.fillStyle = "rgba(129,140,248,0.85)";
          c.beginPath(); c.moveTo(wx, wy - 6 * sc); c.quadraticCurveTo(wx + 4.5 * sc, wy, wx, wy + 4 * sc); c.quadraticCurveTo(wx - 4.5 * sc, wy, wx, wy - 6 * sc); c.fill();
          c.fillStyle = "#e0e7ff"; c.beginPath(); c.arc(wx, wy + 0.5 * sc, 1.5 * sc, 0, Math.PI * 2); c.fill();
        }
        c.restore();
      } else if (pal.type === "stars") {
        drawFootRing(c, x, y, sc, t, "59,130,246", "191,219,254");
        c.save(); c.translate(x, y - 25 * sc); c.rotate(t * 0.5); c.globalCompositeOperation = "lighter";
        c.strokeStyle = "rgba(96,165,250,0.48)"; c.lineWidth = 1.1 * sc;
        c.beginPath(); c.arc(0, 0, 23 * sc, 0, Math.PI * 2); c.stroke();
        c.beginPath(); c.arc(0, 0, 17 * sc, 0, Math.PI * 2); c.stroke();
        const spts = [];
        for (let i = 0; i < 6; i++) spts.push([Math.cos(i * Math.PI / 3) * 23 * sc, Math.sin(i * Math.PI / 3) * 23 * sc]);
        c.beginPath(); spts.forEach((p, idx) => idx ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.stroke();
        for (const [sx, sy] of spts) drawSparkleStar(c, sx, sy, 3.8 * sc, "#dbeafe");
        c.restore();
      }
      c.restore();
    };

    F.front = (c, id, x, y, t, m, d, s) => {
      const pal = PALETTES[id];
      if (!pal) return origFront(c, id, x, y, t, m, d, s);
      const sc = s || 1;
      c.save();
      c.globalCompositeOperation = "lighter";

      if (pal.type === "eagle") {
        // Lông vũ vàng kim rơi lơ lửng + ánh sao lấp lánh quanh người
        for (let i = 0; i < 5; i++) {
          const ang = t * 1.9 + i * 1.25;
          const fx = x + Math.cos(ang) * 21 * sc;
          const fy = y - 10 * sc - ((t * 14 + i * 10) % 30) * sc;
          c.save(); c.translate(fx, fy); c.rotate(ang + 0.6);
          c.fillStyle = "rgba(254,240,138,0.9)";
          c.beginPath(); c.ellipse(0, 0, 4.4 * sc, 1.3 * sc, 0, 0, Math.PI * 2); c.fill();
          c.restore();
        }
        for (let i = 0; i < 4; i++) {
          const pulse = 0.3 + 0.7 * Math.abs(Math.sin(t * 4.8 + i * 1.7));
          const sx = x + Math.sin(t * 1.6 + i * 2.1) * 22 * sc;
          const sy = y - 16 * sc - i * 8 * sc;
          drawSparkleStar(c, sx, sy, (2.2 + pulse * 1.5) * sc, `rgba(255,251,210,${0.45 + pulse * 0.5})`);
        }
      } else if (pal.type === "loidon") {
        // Tia sét vàng & xanh lam chớp chớp liên tục quanh người Lăng Phong
        for (let i = 0; i < 4; i++) {
          const flicker = Math.sin(t * 19 + i * 2.37);
          if (flicker > -0.15) {
            const ang = t * 2.8 + i * (Math.PI / 2);
            const sx = x + Math.cos(ang) * 16 * sc;
            const sy = y - 34 * sc + (i % 2) * 8 * sc;
            c.strokeStyle = i % 2 === 0 ? "rgba(253,224,71,0.96)" : "rgba(125,211,252,0.92)";
            c.lineWidth = (i % 2 === 0 ? 1.7 : 1.35) * sc;
            c.beginPath();
            c.moveTo(sx, sy);
            c.lineTo(sx + Math.sin(t * 25 + i) * 6 * sc, sy + 9 * sc);
            c.lineTo(sx - Math.cos(t * 21 + i) * 5 * sc, sy + 18 * sc);
            c.lineTo(sx + Math.sin(t * 17 + i) * 6 * sc, sy + 27 * sc);
            c.stroke();
            drawSparkleStar(c, sx, sy, 2.5 * sc, "#fef08a");
          }
        }
        // Hạt điện tích xanh-vàng xoay quanh
        for (let i = 0; i < 5; i++) {
          const a = t * 3.4 + i * 1.256;
          const px = x + Math.cos(a) * 19 * sc;
          const py = y - 18 * sc + Math.sin(a * 1.5) * 12 * sc;
          c.fillStyle = i % 2 === 0 ? "rgba(253,224,71,0.9)" : "rgba(56,189,248,0.9)";
          c.beginPath(); c.arc(px, py, 1.5 * sc, 0, Math.PI * 2); c.fill();
        }
      } else if (pal.type === "thunder") {
        if (Math.sin(t * 14) > 0.15) {
          c.strokeStyle = "rgba(233,213,255,0.92)"; c.lineWidth = 1.5 * sc;
          for (const side of [-1, 1]) {
            const bx = x + side * (12 + (Math.sin(t * 23 + side) + 1) * 4) * sc;
            c.beginPath(); c.moveTo(bx, y - 40 * sc); c.lineTo(bx + side * 5 * sc, y - 28 * sc);
            c.lineTo(bx - side * 3 * sc, y - 19 * sc); c.lineTo(bx + side * 4 * sc, y - 7 * sc); c.stroke();
          }
        }
      } else if (pal.type === "dragon") {
        const ox = x + Math.cos(t * 2.5) * 16 * sc, oy = y - 20 * sc + Math.sin(t * 2.5) * 4 * sc;
        const g = c.createRadialGradient(ox, oy, 1 * sc, ox, oy, 7 * sc);
        g.addColorStop(0, "#ffffff"); g.addColorStop(0.4, "#34d399"); g.addColorStop(1, "rgba(16,185,129,0)");
        c.fillStyle = g; c.beginPath(); c.arc(ox, oy, 7 * sc, 0, Math.PI * 2); c.fill();
      } else {
        for (let i = 0; i < 5; i++) {
          const p = ((t * 0.9 + i * 0.2) % 1), fx = x + Math.sin(t * 2.4 + i * 1.3) * 18 * sc;
          const fy = pal.type === "frost" ? (y - 44 * sc + p * 42 * sc) : (y - p * 42 * sc);
          c.fillStyle = `rgba(${pal.glow},${(1 - p) * 0.8})`;
          c.beginPath(); c.arc(fx, fy, 1.9 * sc, 0, Math.PI * 2); c.fill();
        }
      }
      c.restore();
    };
    F.__lpPatched = true;
  }

  function init() {
    buildRecoloredSheets();
    patchSkinFx();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  setTimeout(init, 400);
  setTimeout(init, 1400);
})();
