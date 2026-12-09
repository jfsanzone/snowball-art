// BRRRAWL canvas label + 9-slice helper. Needs Fredoka loaded first: await document.fonts.load('700 24px Fredoka').
export const INK = '#0A1A3C';
// style: 'bubble' (white fill, ink outline, drop) | 'dark' (ink fill, white lip) ; disabled swaps colours to #F7F9FC / #55668F
export function drawLabel(ctx, text, cx, cy, size = 24, style = 'bubble', disabled = false) {
  ctx.save();
  ctx.font = `700 ${size}px Fredoka`;
  ctx.letterSpacing = `${0.02 * size}px`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  const ink = disabled ? '#55668F' : INK;
  if (style === 'bubble') {
    ctx.lineWidth = 0.3 * size;                       // 0.15*size visible outline
    ctx.globalAlpha = 0.35; ctx.strokeStyle = ink;
    ctx.strokeText(text, cx, cy + 0.09 * size);       // drop
    ctx.globalAlpha = 1;
    ctx.strokeText(text, cx, cy);                     // outline
    ctx.fillStyle = disabled ? '#F7F9FC' : '#fff';
    ctx.fillText(text, cx, cy);
  } else {
    ctx.fillStyle = `rgba(255,255,255,${disabled ? 0.7 : 0.9})`;
    ctx.fillText(text, cx, cy + 0.07 * size);         // white lip
    ctx.fillStyle = ink; ctx.fillText(text, cx, cy);
  }
  ctx.restore();
}
// 9-slice draw. img = @Nx body, s = N, W = target width in pt (132+36n for md), dx,dy = top-left in pt.
// Insets in pt: md L=R=48 T=B=42 (tile P=36) ; chip L=R=32 T=25 B=25 (tile P=24).
export function drawBody(ctx, img, s, dx, dy, W, inset = {L:48, R:48, T:42, B:42}, P = 36) {
  const iw = img.width, ih = img.height, {L, R, T, B} = inset;
  const mid = iw / s - L - R;                         // = P
  const n = Math.max(1, Math.round((W - L - R) / P));
  const sx = (a) => a * s;
  // left, right
  ctx.drawImage(img, 0, 0, sx(L), ih, dx, dy, L, ih / s);
  ctx.drawImage(img, iw - sx(R), 0, sx(R), ih, dx + L + n * P, dy, R, ih / s);
  // tiled middle (one tile repeated n times, no vertical stretch)
  for (let i = 0; i < n; i++) ctx.drawImage(img, sx(L), 0, sx(mid), ih, dx + L + i * P, dy, P, ih / s);
}
