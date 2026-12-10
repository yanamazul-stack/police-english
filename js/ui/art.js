// Original flat SVG art. Every function returns an SVG string.
// Style: bright, round, toy-like. No real characters, brands or logos.

const svg = (vb, body, cls = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" class="art ${cls}" role="img">${body}</svg>`;

const C = {
  ink: '#1d2a3a', silver: '#c9d1db', silverDark: '#8e99a8', blue: '#2f6fe4', red: '#e5484d',
  yellow: '#ffd23f', green: '#2fb36f', leaf: '#5cc46b', brown: '#8a5a3b', skin: '#f6c9a0',
  white: '#fff', sky: '#bfe3ff', grey: '#7a8594', pink: '#ff7eb6', orange: '#ff9d3c',
};

const eyes = (x1, x2, y, r = 7, mood = 'happy') => {
  if (mood === 'sneaky') {
    return `<path d="M${x1 - r} ${y} h${r * 2} M${x2 - r} ${y} h${r * 2}" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;
  }
  const rr = mood === 'surprised' ? r * 1.3 : r;
  return `<circle cx="${x1}" cy="${y}" r="${rr + 4}" fill="${C.white}"/><circle cx="${x2}" cy="${y}" r="${rr + 4}" fill="${C.white}"/>
    <circle cx="${x1 + 1}" cy="${y + 1}" r="${rr * 0.6}" fill="${C.ink}"/><circle cx="${x2 + 1}" cy="${y + 1}" r="${rr * 0.6}" fill="${C.ink}"/>`;
};

const mouth = (x, y, mood) =>
  mood === 'surprised'
    ? `<ellipse cx="${x}" cy="${y + 4}" rx="8" ry="10" fill="${C.ink}"/>`
    : mood === 'sneaky'
      ? `<path d="M${x - 14} ${y} q14 10 28 -6" stroke="${C.ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`
      : `<path d="M${x - 14} ${y} q14 16 28 0" stroke="${C.ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`;

const banditMask = (x, y, w) =>
  `<rect x="${x - w / 2}" y="${y - 10}" width="${w}" height="20" rx="10" fill="${C.ink}"/>`;

// ---------- characters ----------

const carBody = () => `
  <defs><linearGradient id="silverG" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#eef2f6"/><stop offset="1" stop-color="${C.silver}"/></linearGradient></defs>
  <rect x="70" y="8" width="70" height="16" rx="6" fill="${C.red}"/>
  <rect x="140" y="8" width="70" height="16" rx="6" fill="${C.blue}"/>
  <path d="M40 70 L80 26 H230 L272 70 Z" fill="url(#silverG)" stroke="${C.silverDark}" stroke-width="4"/>
  <path d="M90 34 H150 V68 H62 Z" fill="#3b5a80"/><path d="M160 34 H222 L252 68 H160 Z" fill="#3b5a80"/>
  <rect x="12" y="66" width="296" height="54" rx="20" fill="url(#silverG)" stroke="${C.silverDark}" stroke-width="4"/>
  <rect x="12" y="84" width="296" height="16" fill="${C.blue}"/>
  <text x="160" y="97" font-family="Arial Black, Arial" font-weight="900" font-size="15" fill="${C.white}" text-anchor="middle" letter-spacing="2">POLICE</text>
  <rect x="290" y="72" width="16" height="10" rx="4" fill="${C.yellow}"/>
  <circle cx="80" cy="122" r="26" fill="${C.ink}"/><circle cx="80" cy="122" r="11" fill="${C.silver}"/>
  <circle cx="240" cy="122" r="26" fill="${C.ink}"/><circle cx="240" cy="122" r="11" fill="${C.silver}"/>`;

export const car = () => svg('0 0 320 155', carBody(), 'car');

export function sergeantBug(mood = 'happy') {
  return svg('0 0 200 200', `
    <ellipse cx="100" cy="185" rx="60" ry="8" fill="#0002"/>
    <path d="M52 150 l-22 22 M148 150 l22 22 M48 120 l-28 6 M152 120 l28 6" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="100" cy="128" rx="58" ry="52" fill="${C.green}"/>
    <path d="M100 80 V178" stroke="#1f8a52" stroke-width="5"/>
    <circle cx="74" cy="128" r="8" fill="#1f8a52"/><circle cx="126" cy="146" r="8" fill="#1f8a52"/>
    <circle cx="100" cy="72" r="44" fill="#3fc47f"/>
    <path d="M64 46 Q100 6 136 46 Z" fill="${C.blue}"/><rect x="58" y="42" width="84" height="12" rx="6" fill="#1d4fb0"/>
    <polygon points="100,22 106,34 94,34" fill="${C.yellow}"/>
    <path d="M82 30 q-14 -22 -26 -18 M118 30 q14 -22 26 -18" stroke="${C.ink}" stroke-width="4" fill="none"/>
    ${eyes(84, 116, 72, 7, mood)}${mouth(100, 92, mood)}`, 'char bug-sarge');
}

export function giga(mood = 'sneaky') {
  return svg('0 0 240 220', `
    <ellipse cx="120" cy="208" rx="80" ry="9" fill="#0002"/>
    <path d="M40 150 Q0 160 6 120 Q30 140 60 130 Z" fill="#e0842a"/>
    <ellipse cx="110" cy="145" rx="62" ry="52" fill="${C.orange}"/>
    <ellipse cx="112" cy="160" rx="36" ry="32" fill="#ffd9a8"/>
    <rect x="72" y="182" width="24" height="26" rx="10" fill="#e0842a"/><rect x="124" y="182" width="24" height="26" rx="10" fill="#e0842a"/>
    <path d="M150 130 q14 4 16 16" stroke="#e0842a" stroke-width="9" stroke-linecap="round" fill="none"/>
    <path d="M120 110 Q120 30 190 36 Q236 42 230 84 Q226 110 176 112 Z" fill="${C.orange}"/>
    <path d="M150 34 l6 -14 l8 14 l8 -14 l8 14 l8 -12 l6 14" fill="#e0842a"/>
    <path d="M176 96 Q204 104 226 92" stroke="${C.ink}" stroke-width="4" fill="none"/>
    <path d="M184 99 l3 7 l4 -6 l4 7 l4 -7 l4 6" stroke="${C.white}" stroke-width="3" fill="none"/>
    ${eyes(168, 196, 62, 6, mood)}
    ${mood === 'surprised' ? `<ellipse cx="206" cy="98" rx="8" ry="6" fill="${C.ink}"/>` : ''}
    <path d="M150 20 l10 -14 l10 12 l10 -14 l10 14 l10 -12 l4 16 Z" fill="${C.yellow}" stroke="#c89b00" stroke-width="2"/>`, 'char giga');
}

export const roach = () => svg('0 0 200 200', `
  <ellipse cx="100" cy="186" rx="56" ry="7" fill="#0002"/>
  <path d="M60 140 l-26 30 M140 140 l26 30 M58 116 l-34 -4 M142 116 l34 -4" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="100" cy="132" rx="48" ry="50" fill="${C.brown}"/>
  <path d="M60 112 h80 M56 132 h88 M60 152 h80" stroke="${C.white}" stroke-width="7" opacity=".85"/>
  <circle cx="100" cy="70" r="38" fill="#a8714b"/>
  <path d="M84 36 q-20 -40 -50 -30 M116 36 q20 -40 50 -30" stroke="${C.ink}" stroke-width="4" fill="none"/>
  ${banditMask(100, 66, 70)}${eyes(86, 114, 66, 5, 'happy')}${mouth(100, 86, 'sneaky')}`, 'char roach');

export const mosquito = () => svg('0 0 200 200', `
  <ellipse cx="60" cy="80" rx="34" ry="18" fill="#cfe8ff" opacity=".8" transform="rotate(-25 60 80)"/>
  <ellipse cx="140" cy="80" rx="34" ry="18" fill="#cfe8ff" opacity=".8" transform="rotate(25 140 80)"/>
  <path d="M84 140 l-30 44 M116 140 l30 44 M92 146 l-6 48 M108 146 l6 48" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="100" cy="124" rx="22" ry="34" fill="${C.grey}"/>
  <path d="M80 116 h40 M80 132 h40" stroke="${C.white}" stroke-width="4"/>
  <circle cx="100" cy="74" r="26" fill="#98a3b1"/>
  <path d="M100 84 L100 120" stroke="${C.ink}" stroke-width="3" transform="rotate(-60 100 84)"/>
  ${banditMask(100, 70, 50)}${eyes(91, 109, 70, 4, 'happy')}`, 'char mosquito');

export const CHARACTERS = {
  bug: mood => sergeantBug(mood),
  giga: mood => giga(mood),
  roach: () => roach(),
  mosquito: () => mosquito(),
};

// ---------- kid helper (generic child figure) ----------
const kid = pose => {
  const head = `<circle cx="100" cy="52" r="24" fill="${C.skin}"/><path d="M76 46 q24 -30 48 0 q-24 -14 -48 0" fill="${C.brown}"/>
    <circle cx="92" cy="52" r="3" fill="${C.ink}"/><circle cx="108" cy="52" r="3" fill="${C.ink}"/>
    <path d="M92 62 q8 6 16 0" stroke="${C.ink}" stroke-width="3" fill="none"/>`;
  const body = `<rect x="82" y="76" width="36" height="50" rx="12" fill="${C.blue}"/>`;
  const poses = {
    stand: `<path d="M90 126 v44 M110 126 v44" stroke="#3b5a80" stroke-width="12" stroke-linecap="round"/>
      <path d="M82 88 l-20 30 M118 88 l20 30" stroke="${C.skin}" stroke-width="10" stroke-linecap="round"/>`,
    wave: `<path d="M90 126 v44 M110 126 v44" stroke="#3b5a80" stroke-width="12" stroke-linecap="round"/>
      <path d="M82 88 l-20 30" stroke="${C.skin}" stroke-width="10" stroke-linecap="round"/>
      <path d="M118 88 l22 -36" stroke="${C.skin}" stroke-width="10" stroke-linecap="round"/>
      <path d="M150 34 q8 8 0 16 M160 28 q12 14 0 28" stroke="${C.ink}" stroke-width="3" fill="none"/>`,
    run: `<path d="M92 124 l-26 26 l-12 -6 M108 124 l18 30 l18 -4" stroke="#3b5a80" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M84 90 l-26 -10 M116 90 l24 18" stroke="${C.skin}" stroke-width="10" stroke-linecap="round"/>
      <path d="M30 80 h24 M24 100 h28 M34 120 h18" stroke="${C.silverDark}" stroke-width="5" stroke-linecap="round"/>`,
    sit: `<rect x="60" y="120" width="80" height="12" rx="4" fill="${C.brown}"/>
      <path d="M66 132 v40 M134 132 v40 M138 70 v62" stroke="${C.brown}" stroke-width="8"/>
      <path d="M92 124 h28 v42 M104 124 h28 v42" stroke="#3b5a80" stroke-width="12" stroke-linecap="round" fill="none"/>
      <path d="M82 92 l-10 26 M118 92 l10 26" stroke="${C.skin}" stroke-width="10" stroke-linecap="round"/>`,
  };
  return head + body + (poses[pose] || poses.stand);
};

// ---------- pictures (200×200) ----------

const P = {
  wave: () => kid('wave'),
  badge: () => `<polygon points="100,16 122,64 176,70 136,108 148,162 100,136 52,162 64,108 24,70 78,64" fill="${C.yellow}" stroke="#c89b00" stroke-width="6"/>
    <circle cx="100" cy="96" r="28" fill="${C.blue}"/><text x="100" y="106" font-size="28" font-family="Arial Black" fill="${C.white}" text-anchor="middle">★</text>`,
  car: () => `<g transform="translate(4 52) scale(.6)">${carBody()}</g>`,
  stopSign: () => `<polygon points="70,20 130,20 172,62 172,122 130,164 70,164 28,122 28,62" fill="${C.red}" stroke="${C.white}" stroke-width="6"/>
    <text x="100" y="108" font-size="40" font-family="Arial Black" font-weight="900" fill="${C.white}" text-anchor="middle">STOP</text>
    <rect x="94" y="164" width="12" height="32" fill="${C.grey}"/>`,
  greenLight: () => `<rect x="66" y="10" width="68" height="160" rx="16" fill="${C.ink}"/>
    <circle cx="100" cy="42" r="20" fill="#5a2a2a"/><circle cx="100" cy="90" r="20" fill="#5a5020"/>
    <circle cx="100" cy="138" r="22" fill="#4dff8f"/><circle cx="100" cy="138" r="30" fill="#4dff8f" opacity=".25"/>
    <rect x="94" y="170" width="12" height="28" fill="${C.grey}"/>`,
  n1: () => numberPic(1), n2: () => numberPic(2), n3: () => numberPic(3),
  run: () => kid('run'),
  look: () => `<g transform="rotate(-8 100 100)"><rect x="34" y="70" width="56" height="70" rx="22" fill="${C.ink}"/>
    <rect x="110" y="70" width="56" height="70" rx="22" fill="${C.ink}"/><rect x="84" y="86" width="32" height="26" fill="${C.grey}"/>
    <circle cx="62" cy="140" r="26" fill="#7fc8ff" stroke="${C.ink}" stroke-width="8"/>
    <circle cx="138" cy="140" r="26" fill="#7fc8ff" stroke="${C.ink}" stroke-width="8"/>
    <circle cx="54" cy="132" r="7" fill="${C.white}"/><circle cx="130" cy="132" r="7" fill="${C.white}"/></g>`,
  bug: () => `<path d="M60 70 l-24 -20 M140 70 l24 -20 M50 110 l-30 0 M150 110 l30 0 M56 148 l-24 22 M144 148 l24 22" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="100" cy="64" r="26" fill="${C.ink}"/><ellipse cx="100" cy="118" rx="56" ry="58" fill="${C.red}"/>
    <path d="M100 62 V176" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="76" cy="100" r="11" fill="${C.ink}"/><circle cx="124" cy="100" r="11" fill="${C.ink}"/>
    <circle cx="72" cy="140" r="9" fill="${C.ink}"/><circle cx="128" cy="140" r="9" fill="${C.ink}"/>
    <circle cx="92" cy="58" r="5" fill="${C.white}"/><circle cx="108" cy="58" r="5" fill="${C.white}"/>`,
  ant: () => `<path d="M80 120 l-24 40 M100 124 l0 46 M120 120 l24 40 M70 66 q-10 -30 -30 -36 M86 62 q0 -30 14 -40" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" fill="none"/>
    <circle cx="74" cy="80" r="24" fill="#4a2b1d"/><ellipse cx="110" cy="112" rx="18" ry="16" fill="#4a2b1d"/>
    <ellipse cx="150" cy="122" rx="32" ry="26" fill="#4a2b1d"/>
    <circle cx="66" cy="76" r="6" fill="${C.white}"/><circle cx="67" cy="77" r="3" fill="${C.ink}"/>
    <ellipse cx="62" cy="92" rx="6" ry="8" fill="${C.ink}"/>`,
  dino: () => dinoPic(1),
  big: () => `${dinoPic(1.1)}<path d="M178 180 V30 M168 44 l10 -16 l10 16 M168 166 l10 16 l10 -16" stroke="${C.blue}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  small: () => `<g transform="translate(70 120) scale(.3)">${P.ant()}</g>
    <path d="M60 150 h80 M70 140 l-10 10 l10 10 M130 140 l10 10 l-10 10" stroke="${C.blue}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="100" cy="140" r="44" fill="none" stroke="${C.yellow}" stroke-width="5" stroke-dasharray="10 8"/>`,
  sit: () => kid('sit'),
  waterTap: () => `<rect x="30" y="56" width="40" height="40" rx="8" fill="${C.silverDark}"/>
    <path d="M70 66 H130 Q150 66 150 90 V108" stroke="${C.silver}" stroke-width="24" fill="none" stroke-linecap="round"/>
    <rect x="88" y="36" width="24" height="30" fill="${C.silverDark}"/><rect x="70" y="26" width="60" height="14" rx="7" fill="${C.red}"/>
    <path d="M150 128 q-12 18 0 26 q12 -8 0 -26" fill="#58b4ff"/><path d="M150 166 q-10 14 0 20 q10 -6 0 -20" fill="#58b4ff"/>`,
  sip: () => `<path d="M62 70 H138 L128 176 H72 Z" fill="${C.pink}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M66 96 H134" stroke="${C.white}" stroke-width="6"/>
    <path d="M112 74 L130 18 H154" stroke="${C.red}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cx="90" cy="130" r="7" fill="${C.white}" opacity=".7"/>`,
  nap: () => `<rect x="20" y="120" width="160" height="40" rx="10" fill="${C.blue}"/><rect x="20" y="160" width="12" height="24" fill="${C.brown}"/><rect x="168" y="160" width="12" height="24" fill="${C.brown}"/>
    <ellipse cx="54" cy="112" rx="26" ry="14" fill="${C.white}"/><circle cx="62" cy="98" r="20" fill="${C.skin}"/>
    <path d="M54 98 q4 4 8 0 M66 98 q4 4 8 0" stroke="${C.ink}" stroke-width="3" fill="none"/>
    <rect x="80" y="104" width="100" height="24" rx="10" fill="${C.yellow}"/>
    <text x="110" y="70" font-size="30" font-family="Arial Black" fill="${C.blue}">z</text><text x="134" y="46" font-size="40" font-family="Arial Black" fill="${C.blue}">Z</text>`,
  pin: () => `<path d="M100 120 L100 190" stroke="${C.grey}" stroke-width="7" stroke-linecap="round"/>
    <path d="M60 120 H140 L120 92 V44 L132 26 H68 L80 44 V92 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M90 40 V88" stroke="${C.white}" stroke-width="6" opacity=".6"/>`,
  tin: () => `<ellipse cx="100" cy="44" rx="54" ry="16" fill="${C.silver}" stroke="${C.silverDark}" stroke-width="5"/>
    <path d="M46 44 V160 Q100 188 154 160 V44" fill="${C.silver}" stroke="${C.silverDark}" stroke-width="5"/>
    <rect x="46" y="80" width="108" height="50" fill="${C.green}"/><circle cx="100" cy="105" r="16" fill="${C.yellow}"/>
    <ellipse cx="100" cy="44" rx="40" ry="10" fill="${C.silverDark}"/>`,
  pan: () => `<ellipse cx="86" cy="110" rx="66" ry="54" fill="${C.ink}"/><ellipse cx="86" cy="104" rx="52" ry="40" fill="#4a5566"/>
    <rect x="146" y="98" width="52" height="16" rx="8" fill="${C.brown}" transform="rotate(-12 150 106)"/>
    <ellipse cx="80" cy="100" rx="22" ry="18" fill="${C.white}"/><circle cx="84" cy="100" r="10" fill="${C.yellow}"/>`,
  flatTyre: () => `<ellipse cx="80" cy="132" rx="62" ry="50" fill="${C.ink}"/><ellipse cx="80" cy="132" rx="26" ry="22" fill="${C.silver}"/>
    <path d="M20 176 h120" stroke="${C.ink}" stroke-width="14" stroke-linecap="round"/>
    <text x="140" y="70" font-size="40" font-family="Arial Black" fill="${C.blue}" text-anchor="middle" transform="rotate(-12 140 70)">sss</text>
    <path d="M130 110 q16 -8 30 0 M136 126 q18 -6 34 4" stroke="${C.silverDark}" stroke-width="4" fill="none"/>`,
  knock: () => `<rect x="14" y="20" width="120" height="150" rx="14" fill="#3b5a80" stroke="${C.silverDark}" stroke-width="8"/>
    <path d="M34 40 l30 0 M34 52 l18 0" stroke="${C.white}" stroke-width="5" opacity=".5"/>
    <rect x="120" y="80" width="60" height="50" rx="20" fill="${C.skin}"/><path d="M136 86 v38 M150 86 v38 M164 86 v38" stroke="#d9a77a" stroke-width="3"/>
    <text x="150" y="58" font-size="34" font-family="Arial Black" fill="${C.red}" text-anchor="middle">t-t-t</text>`,
  bubble: () => `<circle cx="100" cy="100" r="58" fill="${C.pink}" opacity=".85"/><circle cx="78" cy="78" r="14" fill="${C.white}" opacity=".7"/>
    <path d="M100 18 v-12 M164 46 l10 -10 M178 100 h14 M36 46 l-10 -10 M22 100 h-14 M164 154 l10 10 M36 154 l-10 10" stroke="${C.yellow}" stroke-width="6" stroke-linecap="round"/>
    <text x="100" y="196" font-size="36" font-family="Arial Black" fill="${C.red}" text-anchor="middle">POP!</text>`,
  mosquito: () => mosquito().replace(/^<svg[^>]*>|<\/svg>$/g, ''),
  engine: () => `<g transform="translate(4 60) scale(.55)">${carBody()}</g>
    <text x="150" y="52" font-size="40" font-family="Arial Black" fill="${C.blue}" text-anchor="middle">nnn</text>
    <path d="M150 64 q-10 6 0 12 q10 6 0 12" stroke="${C.blue}" stroke-width="4" fill="none"/>`,
  siren: () => `<rect x="40" y="130" width="120" height="30" rx="8" fill="${C.silverDark}"/>
    <path d="M56 130 Q56 50 100 50 Q144 50 144 130 Z" fill="${C.red}"/>
    <path d="M78 120 Q78 76 100 70" stroke="${C.white}" stroke-width="8" fill="none" opacity=".6" stroke-linecap="round"/>
    <path d="M20 60 l-14 -10 M18 90 h-16 M180 60 l14 -10 M182 90 h16 M100 30 v-20" stroke="${C.yellow}" stroke-width="7" stroke-linecap="round"/>`,
  magnifier: () => `<circle cx="84" cy="84" r="52" fill="#bfe3ff" stroke="${C.ink}" stroke-width="12"/>
    <path d="M122 122 L176 176" stroke="${C.brown}" stroke-width="22" stroke-linecap="round"/>
    <path d="M60 64 q14 -16 34 -14" stroke="${C.white}" stroke-width="8" fill="none" stroke-linecap="round"/>`,
};

function numberPic(n) {
  const dots = Array.from({ length: n }, (_, i) =>
    `<circle cx="${100 + (i - (n - 1) / 2) * 44}" cy="164" r="16" fill="${[C.red, C.blue, C.green][i]}"/>`).join('');
  return `<text x="100" y="128" font-size="120" font-family="Arial Black" font-weight="900" fill="${C.ink}" text-anchor="middle">${n}</text>${dots}`;
}

function dinoPic(s) {
  return `<g transform="translate(${100 - 100 * s} ${100 - 100 * s}) scale(${s})">
    <path d="M30 150 Q0 150 10 120 Q30 140 50 134 Z" fill="${C.green}"/>
    <ellipse cx="86" cy="140" rx="54" ry="40" fill="${C.green}"/>
    <rect x="56" y="164" width="20" height="26" rx="8" fill="#1f8a52"/><rect x="100" y="164" width="20" height="26" rx="8" fill="#1f8a52"/>
    <path d="M100 116 Q100 40 150 44 Q190 48 186 80 Q182 100 140 104 Z" fill="${C.green}"/>
    <circle cx="156" cy="66" r="9" fill="${C.white}"/><circle cx="158" cy="67" r="5" fill="${C.ink}"/>
    <path d="M150 88 q16 8 32 -4" stroke="${C.ink}" stroke-width="4" fill="none"/>
    <path d="M70 104 l8 -14 l8 12 l8 -14 l8 12" fill="#1f8a52"/></g>`;
}

export const hasPicture = key => Object.hasOwn(P, key);

export function picture(key) {
  const draw = P[key] || (() => `<circle cx="100" cy="100" r="60" fill="${C.silver}"/><text x="100" y="120" font-size="60" text-anchor="middle" fill="${C.white}">?</text>`);
  return svg('0 0 200 200', draw(), `pic pic-${key}`);
}

// ---------- letters ----------

export function letterCard(letter) {
  return svg('0 0 200 200', `
    <rect x="8" y="8" width="184" height="184" rx="30" fill="${C.white}" stroke="${C.blue}" stroke-width="8"/>
    <text x="100" y="140" font-size="120" font-family="ui-rounded, 'Arial Rounded MT Bold', Arial" font-weight="700" fill="${C.ink}" text-anchor="middle">${letter}</text>
    <text x="168" y="46" font-size="30" font-family="ui-rounded, 'Arial Rounded MT Bold', Arial" font-weight="700" fill="${C.blue}" text-anchor="middle">${letter.toUpperCase()}</text>`, 'letter-card');
}

// ---------- scenes (800×450 backdrops) ----------

const SCENES = {
  museum: `<rect width="800" height="450" fill="#ffe9c7"/>
    <rect y="360" width="800" height="90" fill="#9aa5b4"/>
    <polygon points="200,90 400,20 600,90" fill="#f4f4f4" stroke="#c8c8c8" stroke-width="4"/>
    <rect x="210" y="90" width="380" height="270" fill="#f4f4f4" stroke="#c8c8c8" stroke-width="4"/>
    ${[240, 320, 400, 480, 560].map(x => `<rect x="${x - 14}" y="110" width="28" height="240" fill="#e2e2e2"/>`).join('')}
    <text x="400" y="78" font-size="26" font-family="Arial Black" fill="${C.ink}" text-anchor="middle">LETTER MUSEUM</text>
    <circle cx="640" cy="80" r="26" fill="${C.red}" class="blink"/><circle cx="160" cy="80" r="26" fill="${C.blue}" class="blink2"/>`,
  city: `<rect width="800" height="450" fill="${C.sky}"/>
    ${[[30, 150, 110, '#a7b7d1'], [150, 90, 90, '#8ea3c4'], [260, 180, 120, '#b9c6db'], [400, 60, 100, '#8ea3c4'], [520, 140, 130, '#a7b7d1'], [670, 100, 110, '#b9c6db']]
      .map(([x, y, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${330 - y}" fill="${c}"/>` +
        Array.from({ length: Math.floor((300 - y) / 40) }, (_, r) => `<rect x="${x + 16}" y="${y + 18 + r * 40}" width="${w - 32}" height="16" fill="#ffffffaa"/>`).join('')).join('')}
    <rect y="330" width="800" height="120" fill="#4a5566"/>
    <path d="M0 392 H800" stroke="${C.white}" stroke-width="8" stroke-dasharray="50 40"/>`,
  garden: `<rect width="800" height="450" fill="#cdf3d0"/>
    <circle cx="680" cy="80" r="50" fill="${C.yellow}"/>
    ${[60, 190, 330, 470, 610, 740].map((x, i) => `<path d="M${x} 450 Q${x - 40} ${260 - (i % 2) * 60} ${x + 10} ${150 + (i % 3) * 40} Q${x + 60} ${280} ${x + 20} 450 Z" fill="${i % 2 ? C.leaf : '#3fa65a'}"/>`).join('')}
    ${[120, 400, 650].map(x => `<circle cx="${x}" cy="230" r="22" fill="${C.pink}"/><circle cx="${x}" cy="230" r="9" fill="${C.yellow}"/>`).join('')}
    <rect y="390" width="800" height="60" fill="#7a5a3a"/>`,
};

export const scene = key => svg('0 0 800 450', SCENES[key] || SCENES.city, `scene scene-${key}`);
