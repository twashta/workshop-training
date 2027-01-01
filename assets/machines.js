/* Drawings of the machines, used on the home page. Original artwork for this site; light comes from the top left.
   Every drawing stands on y = 360 in a 360 x 400 frame, so they line up on one bench. */
const ART = {
  laser: `
    <path d="M18 360h324v10H18z" fill="#00000030"/>
    <path d="M40 232h280l16 30v98H24v-98z" fill="#eef3f9"/><path d="M24 262h312v98H24z" fill="#dbe4ef"/><path d="M200 262h136v98H200z" fill="#c3cfde"/>
    <path d="M46 244h268l10 18H36z" fill="#22304a"/><path d="M84 248h150l4 12H78z" fill="#8fb4ea"/>
    <path d="M58 92h244a10 10 0 0 1 10 10l6 128H42l6-128a10 10 0 0 1 10-10z" fill="#b9cdf0" opacity=".45"/><path d="M58 92h244a10 10 0 0 1 10 10v8H48v-8a10 10 0 0 1 10-10z" fill="#fff"/>
    <path d="M62 120l-8 100M76 120l-8 100" stroke="#fff" stroke-width="5" opacity=".6"/>
    <path d="M50 168h262" stroke="#22304a" stroke-width="10"/><path d="M50 165h262" stroke="#54688c" stroke-width="3"/>
    <path d="M148 148h46v42l-12 14h-22l-12-14z" fill="#22304a"/><path d="M148 148h14v56h-2l-12-14z" fill="#3c4f72"/>
    <path d="M171 204v49" stroke="#ff2a3c" stroke-width="4"/><circle cx="171" cy="254" r="8" fill="#ff2a3c"/><circle cx="171" cy="254" r="3.5" fill="#fff"/>
    <rect x="44" y="286" width="92" height="44" rx="5" fill="#22304a"/><path d="M54 300h48M54 312h30" stroke="#8fb4ea" stroke-width="5" stroke-linecap="round"/>
    <circle cx="296" cy="308" r="20" fill="#ffd84d"/><circle cx="296" cy="308" r="13" fill="#d3132a"/><path d="M287 302a11 11 0 0 1 12-5" stroke="#ff8d98" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  a1: `
    <path d="M6 360h348v10H6z" fill="#00000030"/>
    <path d="M250 205C240 70 150 60 122 180M262 300C262 40 160 40 126 180M322 300C330 20 172 20 130 180M326 205C320 0 172 0 134 180" fill="none" stroke="#fff" stroke-width="5" opacity=".75"/>
    <path d="M250 205C240 70 150 60 122 180" fill="none" stroke="#ff4b3e" stroke-width="2.4"/><path d="M262 300C262 40 160 40 126 180" fill="none" stroke="#ffd21f" stroke-width="2.4"/><path d="M322 300C330 20 172 20 130 180" fill="none" stroke="#2f8dff" stroke-width="2.4"/><path d="M326 205C320 0 172 0 134 180" fill="none" stroke="#fff" stroke-width="2.4"/>
    <rect x="26" y="120" width="186" height="20" rx="7" fill="#f4f6f7"/><path d="M26 132h186v2a6 6 0 0 1-6 6H32a6 6 0 0 1-6-6z" fill="#cdd5d9"/>
    <path d="M30 134h20v196H30zM188 134h20v196h-20z" fill="#eceff1"/><path d="M42 140h8v190h-8zM200 140h8v190h-8z" fill="#c8d0d5"/>
    <rect x="16" y="222" width="206" height="11" rx="3" fill="#39444b"/><path d="M18 224h202" stroke="#6d7c85" stroke-width="2"/>
    <rect x="206" y="206" width="26" height="42" rx="4" fill="#e3e8ea"/><path d="M222 206h6a4 4 0 0 1 4 4v34a4 4 0 0 1-4 4h-6z" fill="#bcc6cc"/>
    <path d="M110 178h34v8h6v66l-8 10h-30l-8-10v-66h6z" fill="#f7f9fa"/><path d="M134 178h10v8h6v66l-8 10h-8z" fill="#cfd7db"/><rect x="112" y="206" width="30" height="30" rx="4" fill="#2a3338"/><circle cx="127" cy="221" r="9" fill="#4b5960"/><path d="M122 262h10l-3 9h-4z" fill="#c99a45"/>
    <path d="M98 316c0-10 8-14 8-22 0-8-4-12-4-18h50c0 6-4 10-4 18 0 8 8 12 8 22z" fill="#2f8dff"/><path d="M98 316c0-10 8-14 8-22h42c0 8 8 12 8 22z" fill="#ffd21f"/><path d="M138 276h14c0 6-4 10-4 18 0 8 8 12 8 22h-20c4-12 2-28 2-40z" fill="#00000026"/>
    <rect x="42" y="316" width="164" height="7" rx="2" fill="#a77a38"/><rect x="48" y="323" width="152" height="8" fill="#6d7c85"/>
    <rect x="22" y="330" width="196" height="30" rx="7" fill="#e9edef"/><path d="M22 346h196v7a7 7 0 0 1-7 7H29a7 7 0 0 1-7-7z" fill="#bcc6cc"/><rect x="164" y="318" width="46" height="30" rx="4" fill="#20282c"/><rect x="169" y="323" width="36" height="20" rx="2" fill="#0fae52"/>
    <path d="M281 180h14v160h24l10 20h-82l10-20h24z" fill="#eceff1"/><path d="M288 180h7v160h24l10 20h-41z" fill="#c8d0d5"/>
    ${[[254, 222, '#ff4b3e'], [322, 222, '#f4f6f7'], [254, 302, '#ffd21f'], [322, 302, '#2f8dff']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="33" fill="#20282c"/><circle cx="${x}" cy="${y}" r="28" fill="${c}"/><path d="M${x} ${y - 28}a28 28 0 0 1 0 56z" fill="#0000001f"/><circle cx="${x}" cy="${y}" r="13" fill="#dfe5e8"/><circle cx="${x}" cy="${y}" r="5" fill="#20282c"/>`).join('')}`,
  laptop: `
    <path d="M10 360h340v10H10z" fill="#00000050"/>
    <rect x="42" y="118" width="276" height="196" rx="12" fill="#c9d0d6"/><rect x="42" y="118" width="276" height="192" rx="12" fill="#eef1f3"/><rect x="53" y="129" width="254" height="172" rx="4" fill="#2b332f"/>
    <rect x="53" y="129" width="254" height="15" fill="#3a443f"/><rect x="58" y="133" width="44" height="7" rx="2" fill="#0fae52"/><rect x="108" y="133" width="34" height="7" rx="2" fill="#5d6a64"/><rect x="262" y="132" width="40" height="9" rx="2" fill="#ff7d38"/>
    <path d="M53 144h62v157H53z" fill="#37413c"/>${[156, 176, 196, 222, 242, 262].map((y, i) => `<rect x="60" y="${y}" width="${[46, 38, 46, 32, 46, 40][i]}" height="9" rx="2" fill="#5d6a64"/>`).join('')}
    <path d="M128 288l40-14h110l18 14z" fill="#4a5650"/>
    ${Array.from({ length: 15 }, (_, i) => { const w = [62, 62, 61, 60, 58, 54, 46, 36, 30, 27, 26, 26, 28, 32, 36][i], y = 280 - i * 8; return `<rect x="${212 - w / 1.25}" y="${y}" width="${w * 1.6}" height="7" rx="3.5" fill="#ff7d38"/><rect x="${212 - w / 1.25 + 7}" y="${y + 1}" width="${w * 1.6 - 14}" height="5" fill="#ffe64d"/>${w > 30 ? `<path d="M${212 - w / 1.25 + 16} ${y + 3.5}h${w * 1.6 - 32}" stroke="#c23a30" stroke-width="5" stroke-dasharray="5 7" stroke-dashoffset="${i % 2 * 6}"/>` : ''}`; }).join('')}
    <path d="M42 314h276l26 40a6 6 0 0 1-5 6H21a6 6 0 0 1-5-6z" fill="#dde2e6"/><path d="M16 354h328a6 6 0 0 1-5 6H21a6 6 0 0 1-5-6z" fill="#a9b3ba"/><path d="M62 320h236l14 22H48z" fill="#39444b"/><path d="M146 345h68l3 7h-74z" fill="#b9c2c9"/>`,
  photon: `
    <path d="M62 360h236v10H62z" fill="#00000030"/>
    <path d="M84 64a14 14 0 0 1 14-14h164a14 14 0 0 1 14 14v202H84z" fill="#3a2a10" opacity=".34"/><path d="M98 50h164a14 14 0 0 1 14 14v6H84v-6a14 14 0 0 1 14-14z" fill="#3a2a10" opacity=".4"/>
    <path d="M166 66h28v200h-28z" fill="#5d666d"/><path d="M166 66h9v200h-9z" fill="#8b959c"/><path d="M180 66v200" stroke="#d5dbdf" stroke-width="5" stroke-dasharray="3 3"/>
    <path d="M150 104h60v26h-60z" fill="#2b3237"/><circle cx="180" cy="98" r="9" fill="#454f56"/><path d="M118 130h124l12 12H106z" fill="#dfe4e7"/><path d="M180 130h62l12 12h-74z" fill="#b4bdc3"/>
    <path d="M146 158v-16M163 158v-16M180 158v-16M197 158v-16M214 158v-16" stroke="#8fa0b3" stroke-width="3"/>
    <path d="M138 156h84v13h-84zM150 169h60l-9 36h-42zM142 205h76v14h-76zM142 219h17v11h-17zM171.500 219h17v11h-17zM201 219h17v11h-17z" fill="#9db0c5"/><path d="M180 156h42v13h-12l-9 36h17v25h-17v-11h-12.500v11H180z" fill="#6f839a"/>
    <path d="M98 232h164v36H98z" fill="#23292d"/><path d="M104 238h152v24H104z" fill="#7d8ea2" opacity=".55"/><path d="M98 232h164v6H98z" fill="#434c53"/>
    <path d="M72 266h216a8 8 0 0 1 8 8v78a8 8 0 0 1-8 8H72a8 8 0 0 1-8-8v-78a8 8 0 0 1 8-8z" fill="#2d3439"/><path d="M180 266h108a8 8 0 0 1 8 8v78a8 8 0 0 1-8 8H180z" fill="#21272b"/><path d="M64 274a8 8 0 0 1 8-8h216a8 8 0 0 1 8 8z" fill="#4b555c"/>
    <rect x="144" y="282" width="72" height="50" rx="5" fill="#0c0f11"/><path d="M158 295h44M158 307h44M158 319h44" stroke="#ffd48f" stroke-width="6" stroke-linecap="round"/><path d="M84 344h192" stroke="#ff5a2a" stroke-width="4"/>`,
};
const artOf = (name, attrs = '') => `<svg viewBox="0 0 360 400" aria-hidden="true" ${attrs}>${ART[name] || ''}</svg>`;
