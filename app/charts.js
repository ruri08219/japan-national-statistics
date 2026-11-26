// Nippon Numbers — small canvas chart helpers, written for this site.
// No library: bar, line, donut and horizontal-bar charts drawn with the
// canvas 2D API. Every chart reads its data from the caller and redraws
// when its canvas is resized.

export const INK = '#1f2a37';
export const MUTED = '#6b7280';
export const RED = '#b42318';
export const RED_SOFT = '#e8a49e';
export const TEAL = '#0e7490';
export const AMBER = '#b45309';
export const GRID = '#e5e7eb';

function setupCanvas(canvas, height) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  canvas.width = Math.max(1, Math.round(width * ratio));
  canvas.height = Math.round(height * ratio);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  return { ctx, width, height };
}

function niceMax(value) {
  const power = Math.pow(10, Math.floor(Math.log10(value)));
  const scaled = value / power;
  const steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  for (const step of steps) {
    if (scaled <= step) return step * power;
  }
  return 10 * power;
}

function drawAxes(ctx, x0, y0, x1, y1, max, steps) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= steps; i++) {
    const value = (max / steps) * i;
    const y = y1 - ((y1 - y0) * i) / steps;
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    ctx.fillText(String(Math.round(value * 10) / 10), x0 - 8, y);
  }
}

// Vertical bars. points: [{label, value}], highlightIndex colours one bar.
export function drawBars(canvas, points, opts) {
  const height = (opts && opts.height) || 220;
  const { ctx, width } = setupCanvas(canvas, height);
  const max = niceMax(Math.max.apply(null, points.map((p) => p.value)) * 1.08);
  const padL = 44, padR = 10, padT = 18, padB = 28;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  drawAxes(ctx, padL, padT, width - padR, padT + plotH, max, 4);
  const slot = plotW / points.length;
  const barW = Math.min(34, slot * 0.62);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  points.forEach((p, i) => {
    const x = padL + slot * i + (slot - barW) / 2;
    const barH = (p.value / max) * plotH;
    const y = padT + plotH - barH;
    ctx.fillStyle = i === opts.highlightIndex ? RED : TEAL;
    ctx.fillRect(x, y, barW, barH);
    ctx.fillStyle = INK;
    ctx.fillText(p.value.toFixed(1), x + barW / 2, y - 15);
    ctx.fillStyle = MUTED;
    ctx.fillText(p.label, padL + slot * i + slot / 2, padT + plotH + 8);
  });
}

// Line chart with points. points: [{label, value}]. The axis ends are
// rounded to clean numbers so the gridlines read at a glance.
export function drawLine(canvas, points, opts) {
  const height = (opts && opts.height) || 220;
  const { ctx, width } = setupCanvas(canvas, height);
  const values = points.map((p) => p.value);
  const lo = Math.min.apply(null, values);
  const hi = Math.max.apply(null, values);
  const span = hi - lo || 1;
  const rawStep = (span * 1.3) / 3;
  const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const norm = rawStep / mag;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;
  const axisLo = Math.floor((lo - span * 0.1) / step) * step;
  const axisHi = axisLo + step * 3;
  const padL = 48, padR = 14, padT = 18, padB = 28;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const yFor = (v) => padT + plotH - ((v - axisLo) / (axisHi - axisLo)) * plotH;
  const tickText = (v) => Number.isInteger(v) ? String(v) : v.toFixed(1);
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= 3; i++) {
    const v = axisLo + step * i;
    const y = yFor(v);
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(width - padR, y);
    ctx.stroke();
    ctx.fillText(tickText(v), padL - 8, y);
  }
  const xFor = (i) => padL + (plotW * i) / (points.length - 1);
  ctx.strokeStyle = RED;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(xFor(i), yFor(p.value));
    else ctx.lineTo(xFor(i), yFor(p.value));
  });
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  points.forEach((p, i) => {
    ctx.fillStyle = RED;
    ctx.beginPath();
    ctx.arc(xFor(i), yFor(p.value), 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.fillText(p.value.toFixed(1), xFor(i), yFor(p.value) - 16);
    ctx.fillStyle = MUTED;
    ctx.fillText(p.label, xFor(i), padT + plotH + 8);
  });
}

// Donut. slices: [{label, value, color}]. Draws a legend at the side.
export function drawDonut(canvas, slices, opts) {
  const height = (opts && opts.height) || 220;
  const { ctx, width } = setupCanvas(canvas, height);
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const cx = Math.min(110, width * 0.28);
  const cy = height / 2;
  const radius = Math.min(86, height / 2 - 14);
  let angle = -Math.PI / 2;
  slices.forEach((s) => {
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, angle, angle + sweep);
    ctx.closePath();
    ctx.fill();
    angle += sweep;
  });
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.52, 0, Math.PI * 2);
  ctx.fill();
  const centerLines = (opts && opts.center) || ['100%', 'of people'];
  ctx.fillStyle = INK;
  ctx.font = 'bold 15px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(centerLines[0], cx, cy - 8);
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillStyle = MUTED;
  ctx.fillText(centerLines[1], cx, cy + 10);
  let legendX = cx + radius + 22;
  let legendY = cy - ((slices.length * 24) / 2) + 8;
  ctx.textAlign = 'left';
  slices.forEach((s) => {
    ctx.fillStyle = s.color;
    ctx.fillRect(legendX, legendY - 5, 12, 12);
    ctx.fillStyle = INK;
    ctx.fillText(s.label + ' — ' + s.value.toFixed(1) + '%', legendX + 18, legendY + 1);
    legendY += 24;
  });
}

// Horizontal bars, best for ranked lists. rows: [{label, value}].
// opts.suffix is the unit after each value ('m' for millions by default);
// opts.decimals sets the decimals shown (2 by default).
export function drawHbars(canvas, rows, opts) {
  const rowH = 30;
  const height = (opts && opts.height) || rows.length * rowH + 16;
  const { ctx, width } = setupCanvas(canvas, height);
  const max = niceMax(Math.max.apply(null, rows.map((r) => r.value)) * 1.05);
  const suffix = (opts && opts.suffix) || 'm';
  const decimals = (opts && opts.decimals != null) ? opts.decimals : 2;
  const labelW = 86;
  const valueW = 52;
  const plotW = width - labelW - valueW - 8;
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    ctx.fillStyle = INK;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(r.label, labelW - 8, y + 11);
    ctx.fillStyle = i === 0 ? RED : TEAL;
    const barW = Math.max(2, (r.value / max) * plotW);
    ctx.fillRect(labelW, y, barW, 20);
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.fillText(r.value.toFixed(decimals) + suffix, labelW + barW + 6, y + 11);
  });
}

// Redraw every chart on the page (used after a resize).
export function redrawAll(drawFns) {
  drawFns.forEach((fn) => {
    try { fn(); } catch (err) { /* a hidden view has no width yet */ }
  });
}
