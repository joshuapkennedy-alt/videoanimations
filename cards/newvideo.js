// "New video out now on YouTube" promo, 5 s, no fade-out (the cut ends it). Reads window.WIDE and optional
// window.NV = { title, noSub } (the video's title, shown in quotes under the headline; noSub drops "Out now on YouTube"
// and moves the title up into its place).
// 16:9 centred; 9:16 centred on x 510 (120+ px clear on the right), everything between 15% and 75% of the height.
const WIDE = !!window.WIDE, SW = WIDE ? 1920 : 1080, SH = WIDE ? 1080 : 1920;
stage.style.width = SW + 'px'; stage.style.height = SH + 'px';
const { title, noSub } = window.NV || {}, BURG = '#6B2737', NS = 'http://www.w3.org/2000/svg';
const CX = WIDE ? SW / 2 : 510, W = WIDE ? 1600 : 900;
const backOut = x => { const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;

// vertical layout (top of each block); the title line is optional
const Y = WIDE ? { btn: 320, head: 510, h1: 558, sub: 722, title: 812 }
               : { btn: 720, head: 950, h1: 1004, sub: 1176, title: 1276 };
const BW = WIDE ? 230 : 250, BH = BW * 0.7;

// ---- play button: rounded burgundy tile with a cream triangle, pops in, then a soft ring pulses out ----
const svg = document.createElementNS(NS, 'svg');
svg.setAttribute('width', SW); svg.setAttribute('height', SH); Object.assign(svg.style, { position: 'absolute', left: 0, top: 0 });
stage.appendChild(svg);
const bcy = Y.btn - BH / 2 + BH;   // button centre y
const by = Y.btn - BH / 2;
svg.innerHTML = `
  <rect class="ring" x="${CX - BW / 2}" y="${by}" width="${BW}" height="${BH}" rx="${BH * 0.3}" fill="none" stroke="${BURG}" stroke-width="4"/>
  <g class="btn"><rect x="${CX - BW / 2}" y="${by}" width="${BW}" height="${BH}" rx="${BH * 0.3}" fill="${BURG}"/>
  <path class="tri" d="M${CX - BH * 0.17} ${by + BH * 0.28} L${CX + BH * 0.26} ${by + BH / 2} L${CX - BH * 0.17} ${by + BH * 0.72} Z" fill="${C.cream}" stroke="${C.cream}" stroke-width="6" stroke-linejoin="round"/></g>`;
const btn = svg.querySelector('.btn'), ring = svg.querySelector('.ring'), tri = svg.querySelector('.tri');
const bc = { x: CX, y: by + BH / 2 };

// ---- text ----
const head = text(CX, Y.head, W, 'VINE TO TABLE', Object.assign({}, T.eyebrow, { font: `600 ${WIDE ? 28 : 30}px Inter`, letterSpacing: '8px' }));
const h1 = text(CX, Y.h1, W, 'New video', { font: `700 ${WIDE ? 120 : 124}px PF`, color: C.ink, lineHeight: '1.05' });
const sub = text(CX, Y.sub, W, `<span style="position:relative;display:inline-block">Out now on YouTube<span class="ul" style="position:absolute;left:0;right:0;bottom:-8px;height:3px;background:${C.gold};transform-origin:left;transform:scaleX(0)"></span></span>`,
  { font: `500 ${WIDE ? 46 : 48}px Inter`, color: BURG, lineHeight: '1.2' });
const ul = sub.querySelector('.ul');
if (noSub) sub.remove();
const ttl = title ? text(CX, noSub ? Y.sub - 6 : Y.title, W, `“${title}”`, { font: `italic 400 ${WIDE ? 44 : 46}px PFI`, color: 'rgba(40, 29, 22, 0.8)', lineHeight: '1.3' }) : null;

// ---- timeline ----
anims.push(t => {
  const p = seg(t, 0.1, 0.65), s = p > 0 ? backOut(p) : 0;
  btn.setAttribute('transform', `translate(${bc.x} ${bc.y}) scale(${s}) translate(${-bc.x} ${-bc.y})`);
  btn.style.opacity = p > 0 ? 1 : 0;
  // the triangle nudges right once, like a press of play
  const nudge = Math.sin(Math.PI * seg(t, 0.75, 1.05)) * 10;
  tri.setAttribute('transform', `translate(${nudge} 0)`);
  // two soft rings pulse out from the button
  const r1 = seg(t, 0.7, 1.8), r2 = seg(t, 1.3, 2.4), r = r2 > 0 && r1 >= 1 ? r2 : r1;
  const k = eout(r), sc = 1 + 0.45 * k;
  ring.setAttribute('transform', `translate(${bc.x} ${bc.y}) scale(${sc}) translate(${-bc.x} ${-bc.y})`);
  ring.style.opacity = r > 0 && r < 1 ? (1 - r) * 0.6 : 0;
  ul.style.transform = `scaleX(${ease(seg(t, 1.25, 1.85))})`;
});
fadeIn(head, 0.45, 0.5); fadeIn(h1, 0.55, 0.6, 18); if (!noSub) fadeIn(sub, 0.95, 0.5); if (ttl) fadeIn(ttl, noSub ? 0.95 : 1.35, 0.5);
render(0);
