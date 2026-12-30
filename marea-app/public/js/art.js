// Ilustraciones de producto. Luz desde arriba a la izquierda, colores planos.
const svg = (body, box = '0 0 200 200') => `<svg viewBox="${box}" aria-hidden="true" focusable="false">${body}</svg>`;
const W = '#8f1238', D = '#5e0a24', C = '#ff7a59', P = '#ffd3da', L = '#fff6f5', R = '#f39bb0', S = '#e9a9a0';
const shadow = (x, w, y = 176) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="7" fill="#000" opacity=".13"/>`;
const label = (x, y, w, t, c = W) => `<text x="${x + w / 2}" y="${y}" text-anchor="middle" font-family="Gabarito,sans-serif" font-weight="700" font-size="15" fill="${c}">${t}</text>`;
const wing = 'M0 26C0 6 18 0 38 5c22 6 42 6 64 0 20-5 38 1 38 21 0 32-26 50-70 50S0 58 0 26Z';
const patch = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="${wing}" fill="#000" opacity=".16" transform="translate(4 7)"/><path d="${wing}" fill="${L}"/><path d="M8 26c0-13 12-18 29-13 23 6 43 6 66 0 17-5 29 0 29 13 0 26-23 42-62 42S8 52 8 26Z" fill="none" stroke="${R}" stroke-width="2" stroke-dasharray="4 4"/>${[[38, 29], [59, 32], [81, 32], [102, 29], [48, 49], [70, 53], [92, 49]].map(([a, b]) => `<circle class="hot" cx="${a}" cy="${b}" r="8" fill="${C}"/><path d="M${a - 5} ${b - 3}a6 6 0 0 1 5-3" stroke="#ffd0c2" stroke-width="2" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
const box = (x, y, w, h, main, side, t, sub) => `<path d="M${x + w} ${y + 8}l16-8v${h - 6}l-16 6Z" fill="${side}"/><path d="M${x} ${y + 8}l16-8h${w}l-16 8Z" fill="${L}"/><rect x="${x}" y="${y + 8}" width="${w}" height="${h}" fill="${main}"/><rect x="${x}" y="${y + 20}" width="${w}" height="34" fill="${L}"/>${label(x, y + 42, w, 'marea')}${sub ? label(x, y + h - 6, w, sub, L) : ''}`;

const pad = (x, y, w, h, c, r = 0) => `<g transform="rotate(${r} ${x + w / 2} ${y + h / 2})"><path d="M${x + w / 2 - w * .75} ${y + h * .4}h${w * 1.5}v${h * .2}h-${w * 1.5}Z" fill="${R}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}" fill="${L}"/><rect x="${x + w * .24}" y="${y + h * .13}" width="${w * .52}" height="${h * .74}" rx="${w * .26}" fill="${c}"/></g>`;

const ART = {
  patch: () => shadow(100, 74) + box(56, 18, 84, 96, W, D, '', '') + patch(24, 88, 1.08),
  gel: () => shadow(100, 72) + `<rect x="26" y="62" width="148" height="104" rx="30" fill="${W}"/><path d="M174 92v44a30 30 0 0 1-30 30H56a30 30 0 0 1-28-20c40 14 110 12 146-54Z" fill="${D}"/><rect x="40" y="30" width="120" height="92" rx="26" fill="${R}"/><path d="M160 60v36a26 26 0 0 1-26 26H66c40-2 76-20 94-62Z" fill="${C}" opacity=".5"/><path d="M80 32v88M120 32v88M42 76h116" stroke="${L}" stroke-width="2" opacity=".7"/><path d="M52 52q4-10 14-11" stroke="${L}" stroke-width="5" stroke-linecap="round" fill="none"/>` + label(26, 150, 148, 'marea', L),
  padday: () => shadow(100, 70) + box(30, 52, 92, 112, R, '#d9728c', '', '14 uds') + pad(118, 60, 40, 112, P, 12),
  padnight: () => shadow(100, 74) + box(26, 40, 92, 124, '#3a1748', '#260c31', '', '10 uds') + pad(118, 30, 44, 142, R, 12),
  liner: () => shadow(100, 66) + `<path d="M44 58h104v104a10 10 0 0 1-10 10H54a10 10 0 0 1-10-10Z" fill="#7fb4dc"/><path d="M120 58h28v104a10 10 0 0 1-10 10h-18Z" fill="#5d97c4"/><rect x="66" y="26" width="26" height="70" rx="13" fill="${L}"/><rect x="96" y="20" width="26" height="70" rx="13" fill="${L}"/><rect x="73" y="36" width="12" height="50" rx="6" fill="${P}"/><rect x="103" y="30" width="12" height="50" rx="6" fill="${P}"/><rect x="44" y="74" width="104" height="98" rx="10" fill="#7fb4dc"/><path d="M122 74h16a10 10 0 0 1 10 10v78a10 10 0 0 1-10 10h-16Z" fill="#5d97c4"/><rect x="44" y="100" width="104" height="36" fill="${L}"/>` + label(44, 123, 104, 'marea'),
  tampon: () => shadow(100, 70) + box(30, 60, 84, 104, C, '#de5735', '', '16 uds') + [[128, 58, 10], [150, 82, 16]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})"><path d="M${x + 11} ${y + 58}c-6 16 10 22 2 38" stroke="${W}" stroke-width="3" fill="none"/><rect x="${x}" y="${y}" width="22" height="62" rx="11" fill="${L}"/><path d="M${x + 14} ${y + 3}a11 11 0 0 1 8 8v40a11 11 0 0 1-8 9Z" fill="${P}"/></g>`).join(''),
  cup: () => shadow(100, 48) + `<path d="M94 128h12v38a6 6 0 0 1-12 0Z" fill="${W}"/><path d="M52 44c0 52 16 92 48 92s48-40 48-92Z" fill="${W}"/><path d="M122 44h26c0 52-16 92-48 92 18-10 24-50 22-92Z" fill="${D}"/><ellipse cx="100" cy="44" rx="50" ry="14" fill="${R}"/><ellipse cx="100" cy="45" rx="40" ry="9" fill="${D}"/><path d="M66 70c2 20 8 36 16 46" stroke="${R}" stroke-width="5" stroke-linecap="round" fill="none"/>`,
  brief: () => shadow(100, 66) + `<path d="M34 40h132l6 58c-34 4-52 28-56 66H84c-4-38-22-62-56-66Z" fill="${W}"/><path d="M130 40h36l6 58c-34 4-52 28-56 66h-14c4-50 20-84 28-124Z" fill="${D}"/><path d="M34 40h132l1 14H33Z" fill="${R}"/><path d="M84 164c-1-12-4-24-9-33 16 8 34 8 50 0-5 9-8 21-9 33Z" fill="${C}" opacity=".6"/>`,
  tea: () => shadow(100, 72) + box(26, 36, 78, 96, '#e79a2c', '#bf7613', '', '') + `<path d="M84 104h80v32a34 34 0 0 1-34 34h-12a34 34 0 0 1-34-34Z" fill="${L}"/><path d="M140 104h24v32a34 34 0 0 1-34 34h-6c12-14 18-38 16-66Z" fill="${P}"/><path d="M164 114h6a14 14 0 0 1 0 28h-7" stroke="${P}" stroke-width="7" fill="none"/><ellipse cx="124" cy="104" rx="40" ry="9" fill="#d98a1c"/><path class="steam" d="M112 88c-8-10 8-14 0-26M132 88c-8-10 8-14 0-26" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".8"/>`,
  choco: () => shadow(100, 62) + `<g transform="rotate(-7 100 100)"><rect x="50" y="22" width="100" height="60" rx="4" fill="#4a1d14"/>${[0, 1, 2].map(i => `<rect x="${56 + i * 31}" y="28" width="26" height="22" rx="3" fill="#6b2d20"/><path d="M${56 + i * 31} 32a4 4 0 0 1 4-4h18" stroke="#93503f" stroke-width="2" fill="none"/>`).join('')}<path d="M46 60l9-6 9 6 9-6 9 6 9-6 9 6 9-6 9 6 9-6 9 6 9-6 9 6v112H46Z" fill="${W}"/><path d="M124 60l9-6 9 6 9-6 3 2v116h-30Z" fill="${D}"/><rect x="46" y="92" width="108" height="42" fill="${P}"/></g>` + `<g transform="rotate(-7 100 100)">${label(46, 112, 108, 'marea')}<text x="100" y="127" text-anchor="middle" font-family="Figtree,sans-serif" font-size="11" fill="${W}">72 % cacao</text></g>`,
  oil: () => shadow(100, 40) + `<rect x="84" y="18" width="32" height="34" rx="5" fill="${D}"/><path d="M104 18h7a5 5 0 0 1 5 5v29h-12Z" fill="#40061a"/><path d="M80 50h40v10c14 6 20 16 20 30v72a10 10 0 0 1-10 10H70a10 10 0 0 1-10-10V90c0-14 6-24 20-30Z" fill="#d9822b"/><path d="M112 50h8v10c14 6 20 16 20 30v72a10 10 0 0 1-10 10h-14c6-40 4-90-4-122Z" fill="#b4611a"/><rect x="60" y="100" width="80" height="44" fill="${L}"/><path d="M70 92c0-10 4-17 12-21" stroke="#ffd29a" stroke-width="5" stroke-linecap="round" fill="none"/>` + label(60, 127, 80, 'marea'),
};
export const art = p => svg(ART[p.art]());

// Portada: compresa térmica colocada sobre la ropa interior de tiro alto.
export const hero = () => svg(`
<rect width="400" height="440" fill="#ff8f6f"/><circle cx="200" cy="300" r="230" fill="#ffa386"/>
<path d="M112 0c8 92-14 150-34 222-20 74-20 144-14 218h272c6-74 6-144-14-218C302 150 280 92 288 0Z" fill="${S}"/>
<path d="M240 0h48c-8 92 14 150 34 222 20 74 20 144 14 218h-54c22-140 8-300-42-440Z" fill="#d48c84"/>
<path d="M109 0h182c-1 26 0 40 3 62-60 16-128 16-188 0 3-22 4-36 3-62Z" fill="${L}"/><path d="M244 0h47c-1 26 0 40 3 62-12 4-24 6-36 8 0-24-6-48-14-70Z" fill="${P}"/>
<path d="M200 164c-5 7-5 15 0 21 5-6 5-14 0-21Z" fill="#a9635f"/>
<path d="M75 232c80 18 170 18 250 0 20 70 21 136 11 208H64c-10-72-9-138 11-208Z" fill="${W}"/><path d="M325 232c20 70 21 136 11 208h-56c16-76 14-144 2-200 15-2 29-4 43-8Z" fill="${D}"/>
<path d="M75 232c80 18 170 18 250 0l4 15c-84 18-174 18-258 0Z" fill="${R}"/>
<g fill="none" stroke="${C}" stroke-width="3" stroke-linecap="round"><path d="M92 330c4 50 46 82 108 82s104-32 108-82" opacity=".9"/><path d="M76 336c6 62 54 98 124 98s118-36 124-98" opacity=".45"/></g>
${patch(102, 278, 1.4)}
<g fill="none" stroke="#fff6f5" stroke-width="5" stroke-linecap="round" opacity=".9"><path d="M160 268c-9-10 9-16 0-28M200 270c-9-10 9-16 0-28M240 268c-9-10 9-16 0-28"/></g>`, '0 0 400 440').replace('<svg', '<svg preserveAspectRatio="xMidYMax slice"');

const I = {
  hoy: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5" stroke-width="4"/>',
  calendario: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 2.8v4M16 2.8v4"/>',
  tienda: '<path d="M5 8h14l1 12.5H4L5 8Z"/><path d="M8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5"/>',
  caja: '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5v-9Z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>',
  consejos: '<path d="M12 20.5S3.5 15.6 3.5 9.4A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.4c0 6.2-8.5 11.1-8.5 11.1Z"/>',
  cesta: '<path d="M2.5 4h3l2.4 11h10.2l2-8H6.3"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
  perfil: '<circle cx="12" cy="8" r="4"/><path d="M4 20.5c1-4 4-6 8-6s7 2 8 6"/>',
  ola: '',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>', enviar: '<path d="M12 20V5M5.5 11 12 4.5l6.500 6.500"/>', parar: '<rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/>', pausa: '<path d="M9 6v12M15 6v12"/>', play: '<path d="M8 5.500v13l10.500-6.500Z"/>',
  izq: '<path d="m14.5 5-7 7 7 7"/>', der: '<path d="m9.5 5 7 7-7 7"/>', cerrar: '<path d="m6 6 12 12M18 6 6 18"/>', ok: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
};
export const icon = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
