import { wangActor } from '../actors.js'
import { innInterior, lowTable } from './inn.js'

// 西湖远景、沿岸建筑和水光共用同一组舞台坐标。
const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('')

function lake(day) {
  return `<defs>
    <linearGradient id="c3-sky" x2="0" y2="1">
      <stop stop-color="${day ? '#edc48a' : '#102535'}"/>
      <stop offset="1" stop-color="${day ? '#fff1cb' : '#8ca49b'}"/>
    </linearGradient>
    <linearGradient id="c3-water" x2="0" y2="1">
      <stop stop-color="${day ? '#c1c3a2' : '#466368'}"/>
      <stop offset="1" stop-color="${day ? '#79928c' : '#10222b'}"/>
    </linearGradient>
    <radialGradient id="c3-fire"><stop stop-color="#ffe4a0" stop-opacity=".85"/><stop offset="1" stop-color="#efa240" stop-opacity="0"/></radialGradient>
    <g id="c3-mist" fill="#ecdfbb" stroke="#fbe1ad" stroke-width="1">
      <path d="M0 50Q68 48 142 30T298 26Q341 31 353 22C364 11 301 14 330 4S431 -5 495 0Q365 1 373 14C407 32 355 42 284 35S176 31 125 43Q66 55 0 50"/>
      <path d="M69 61Q151 54 191 43T295 42Q232 38 196 48T69 61"/>
    </g>
    <g id="c3-roof" stroke="#cead74" stroke-width="2.5" fill="#202c2b">
      <path d="M-284 -35Q-215 -9 -153 -80H153Q215 -9 284 -35L251 -5Q175 15 0 14T-251 -5Z"/>
      <path d="M-284 -35Q-224 -7 0 -7T284 -35M-172 -87Q-142 -73 0 -76T172 -87" fill="none" stroke-width="6"/>
      ${repeat(29,i=>`<path d="M${(i-14)*10} -73L${(i-14)*15} -15" opacity=".23"/>`)}
    </g>
    <g id="c3-tree" fill="#273c37" stroke="#c3a474" stroke-width="1.5">
      <path d="M-18 0Q8 -61 -52 -117L-9 -94L19 -200L6 -112L63 -142L11 -81L8 0Z"/>
      ${repeat(6,i=>`<path transform="translate(${[-65,42,-5,40,-30,10][i]} ${-100-i*19}) scale(${1-i*.07})" d="M-83 0Q-76 -25 -47 -20Q-32 -52 -6 -37Q17 -66 43 -28Q83 -31 89 -4Q34 10 -83 0"/>`)}
    </g>
  </defs>
  <rect width="1600" height="450" fill="url(#c3-sky)"/>
  <circle cx="950" cy="188" r="118" fill="url(#c3-fire)" opacity=".46"/>
  <circle cx="950" cy="188" r="62" fill="#ffeabc"/>
  <g opacity=".43"><use href="#c3-mist" transform="translate(200 118) scale(1.3)"/><use href="#c3-mist" x="897" y="146"/><use href="#c3-mist" x="624" y="218"/></g>
  <g stroke="#cbb281" stroke-width="1.4">
    <path d="M0 214L305 272 426 180 543 227 606 209 795 295 897 249 1043 290 1320 163 1600 249V433H0Z" fill="${day?'#a6aa91':'#556e72'}"/>
    <path d="M0 218Q180 140 315 228T593 295Q679 270 764 320T1080 304T1382 285L1600 210V432H0Z" fill="${day?'#7b9482':'#36535c'}"/>
    <path d="M0 258Q155 177 334 285T630 354Q777 299 918 354T1260 320L1600 354V410H0Z" fill="${day?'#536e65':'#243e45'}"/>
  </g>
  <use href="#c3-mist" transform="translate(324 281) scale(1.48 .82)" opacity=".23"/>
  <g transform="translate(744 344)" stroke="#d7bb89">
    <path d="M0 -98V-132" stroke-width="3"/><circle cy="-116" r="4" fill="#f3cb7c"/>
    ${repeat(5,i=>`<g transform="translate(0 ${-83+i*20}) scale(${.095+i*.014} .16)">
      <rect x="-140" width="280" height="135" fill="#222f31"/>
      <path d="M-80 32v60M0 32v60M80 32v60" stroke="#ffd387" stroke-width="28"/>
      <use href="#c3-roof"/></g>`)}
  </g>
  <path d="M0 404Q267 350 620 372Q737 302 826 368Q950 405 1255 350T1600 386V414H0Z" fill="#1d3537"/>
  <rect y="405" width="1600" height="495" fill="url(#c3-water)"/>
  <g stroke="#ffdfa3">${repeat(86,i=>`<path d="M${(i*571)%1580} ${410+(i*61)%345}h${24+i*33%115}" opacity=".28"/>`)}
    ${repeat(32,i=>`<path d="M${946+Math.sin(i*9)*i*1.35-i} ${410+i*7}h${17+i*17%58}" opacity=".6" stroke-width="2"/>`)}
  </g>`
}

function visitor(zhang) {
  const robe = zhang ? '#24474c' : '#3a515c'
  return `<g stroke="#dfb677" stroke-width="3" stroke-linejoin="round" fill="${robe}">
    <path d="M-75 105Q-165 167 -189 341L-257 501H357L284 258Q267 170 128 120L60 79Z"/>
    <path fill="#d89c6b" stroke="#291d1b" d="M-99 -82L-31 -103L70 -47L52 98L-69 132L-70 86Q-118 92 -117 74L-117 51L-122 43L-119 26L-138 22L-107 -27Z"/>
    <path fill="#f3c18e" stroke="none" d="M-97 -74L-15 -57L-45 33L-79 74L-114 77L-115 53L-120 43L-116 24L-135 21L-105 -27Z"/>
    <path fill="#171c1e" stroke="#161c1d" d="M-110 -69L17 -28L2 25L22 7Q56 25 52 79Q98 31 100 -29L58 -108Z"/>
    <path d="M21 7Q40 -29 56 1Q61 21 28 33L16 20" fill="#eab07b" stroke="#3b241b"/>
    <path d="M30 7Q50 -9 44 12L33 18" fill="none" stroke="#935235" stroke-width="2"/>
    <path d="M-106 -28L-65 -43L-49 -38L-73 -36Z M-103 -15L-62 -18L-89 -10Z" fill="#171919" stroke="#18181a" stroke-width="2"/>
    <circle cx="-94" cy="-13" r="4" fill="#151817" stroke="none"/>
    <path d="M-118 44L-93 41M-115 50L-104 50M-120 25L-110 24" fill="none" stroke="#642d22" stroke-width="2.3"/>
    <path d="M-93 86L-62 81L-35 63" fill="none" stroke="#86452e" stroke-width="2"/>
    ${zhang ? `<path d="M-74 -9l18 11m-49 32 19 24M-108 -53l33 -7" stroke="#97583e" fill="none" stroke-width="2"/>
      <path d="M-120 -73L-124 -181Q-12 -241 111 -193L124 -34L80 27L27 -43Z" fill="#141c1f"/>
      <path d="M-118 -90L-64 -148Q39 -154 99 -113L80 -27L41 -27L-77 -79Z" fill="#25292b"/>
      <path d="M62 -90L189 -64L207 -50L71 -63Z" fill="#191f22"/>`
    : `<path d="M-119 -66L-79 -146Q42 -182 110 -114L97 -20L187 210L114 177L73 13L22 -37Z" fill="#1d262b"/>
      <path d="M56 -58L209 -11L221 18L68 -33Z" fill="#191f22"/>`}
    <path d="M-120 -100Q-58 -104 82 -40L78 -1Q-32 -68 -119 -65Z" fill="#161c20"/>
    <path d="M-101 -100L-67 -96L-72 -66L-107 -69Z" fill="#bd7935"/><circle cx="-87" cy="-83" r="5" fill="#f3d9a1"/>
    <path d="M-73 95L-90 111L-44 245L100 109L63 70L-55 151Z" fill="#ffe5c0" stroke="#221c19"/>
    <path d="M-143 184L-83 107L-50 183L84 86L142 131L-119 358L-69 237Z" fill="#18292c"/>
    <path d="M-54 207L107 103M-59 212L-90 125" fill="none"/>
    <path d="M134 165Q53 147 17 251L-115 355L-26 488H305Q262 172 134 165Z"/>
    <path d="M233 322Q107 216 27 287L-170 310L-120 422L216 430" fill="none"/>
    ${zhang ? '<path d="M118 216q-1 -24 27 -21q22 -45 66 8q29 -6 33 19h-96q-22 -13 16 -14m-30 27h76" stroke-width="2" fill="none"/>' : ''}
    <g class="c3-letter">
      <path fill="#dec28a" stroke="#452b22" d="M-363 197L-180 170L-120 230L-314 254Z"/>
      <path d="M-363 197L-314 247L-120 224M-230 185L-188 227" stroke="#992f21" fill="none" stroke-width="5"/>
      <path d="M-143 228L-231 241L-288 239L-282 249L-227 270L-142 267Z" fill="#f1bc86" stroke="#532f26"/>
      <path d="M-88 212Q-148 192 -162 233L-182 358L-76 424Z" fill="#f9e5c7"/>
      <path d="M171 298L-117 203Q-167 267 -139 479H191"/>
      <path d="M-93 213Q-123 273 -104 447" fill="none" stroke-width="6"/>
    </g>
  </g>`
}

function guest(zhang) {
  const color = zhang ? '#24474c' : '#3a515c'
  return `<g stroke="#dfb677" stroke-width="3" fill="${color}">
    <g class="c3-legs">
      <path d="M-210 775L-258 823H-84V775ZM87 775L28 823H202V775Z" fill="#171c1e"/>
      <path d="M-250 488L-280 775H328L320 481Z"/>
      <path d="M-145 488L-182 775M226 488L269 775" fill="none"/>
    </g>
    <path class="c3-folded-robe" d="M-261 479Q-371 484 -340 574H367L324 462Z"/>
    ${visitor(zhang)}
  </g>`
}

function lodge() {
  return `
    ${innInterior(lake(false))}
    <g class="c3-aide" transform="translate(214 283) scale(-.39 .39)">${guest(false)}</g>
    <g class="c3-wang c3-at-desk">
      <path d="M429 476Q372 537 398 586H642Q673 516 555 477Z" fill="#902f20" stroke="#e1ae62" stroke-width="3"/>
      <image href="/art/chapter2/wang-portrait.png" x="378" y="185" width="246" height="376"/>
    </g>
    <g class="c3-guest">
      <g transform="translate(994 261) scale(.42)">
        <g class="c3-messenger">${guest(false)}</g>
        <g class="c3-zhang">${guest(true)}</g>
      </g>
    </g>
    ${lowTable()}`
}

function paintedScene(shot) {
  const background = { order: 'inn-order', visit: 'inn-visit', lake: 'inn-window', retreat: 'retreat-street' }[shot]
  const image = `<image href="/art/chapter3/${background}.png" width="1600" height="900" preserveAspectRatio="none"/>`
  if (shot !== 'lake') return image
  return `${image}
    <g class="c3-ripples" fill="none" stroke="#ffe0a0" stroke-width="2">
      <ellipse cx="1378" cy="537" rx="87" ry="12"/>
      <ellipse cx="1378" cy="537" rx="87" ry="12"/>
    </g>
    <g transform="translate(1174 804)">
      <g class="c3-crossing">
        <ellipse cy="-2" rx="94" ry="11" fill="#200e09" opacity=".48"/>
        <g transform="scale(1.94)">${wangActor}</g>
      </g>
    </g>`
}

export function paint(shot) {
  return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
    ${shot === 'lodge' ? lodge() : paintedScene(shot)}
  </svg>`
}
