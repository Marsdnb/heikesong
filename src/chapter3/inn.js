// 杭州驿馆横版原型。人物脚底与矮案同在 y=610，窗外的湖景独立裁切。
const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('')

function windowView(lake) {
  return `
    <svg x="1172" y="146" width="370" height="312" overflow="hidden">
      <g transform="translate(-217 -24) scale(.54)">${lake}</g>
      <g class="c3-rain" stroke="#d4e4de" stroke-width="1.5">
        ${repeat(90,i=>`<path opacity="${.22+i%5*.08}" d="M${(i*137)%410} ${(i*79)%430-108}l-6 32"/>`)}
      </g>
    </svg>
    <g fill="#281e1b" stroke="#bd9159" stroke-width="2">
      <path d="M1155 132H1559V472H1155Z M1172 146V458H1542V146Z" fill-rule="evenodd"/>
      ${repeat(2,i=>`<g transform="translate(${i?1542:1172} 146) scale(${i?-1:1} 1)">
        <path d="M0 0H82V9H51V38H21V74H0V66H13V30H43V9H0Z"/>
        <path d="M0 312H82V303H51V274H21V238H0V246H13V282H43V303H0Z"/>
        <path d="M7 8h26v12H7ZM7 304h26V292H7Z"/>
      </g>`)}
      <path d="M1142 463H1572V479H1142Z" fill="#593524"/>
    </g>`
}

function partition() {
  return `
    <rect x="390" y="103" width="708" height="466" fill="url(#inn-paper)"/>
    <g fill="#786347" opacity=".48">
      <path d="M390 308L515 218 553 260 590 244 696 340 810 260 871 273 976 189 1098 279V449H390Z"/>
      <path d="M390 250L510 331 571 309 708 378 784 333 880 356 1030 266 1098 311V430H390Z"/>
      <use href="#c3-mist" x="473" y="276"/>
    </g>
    <g fill="#35251e" stroke="#bc905e" stroke-width="2">
      ${repeat(5,i=>`<path d="M${394+173*i} 107h10v353h-10Z"/>`)}
      <path d="M382 440H1110V574H382Z"/>
      ${repeat(4,i=>`<path d="M${404+173*i} 452h151v104h-151Z" fill="#482b21"/>`)}
      <path d="M369 86H1118V151H369Z"/>
      ${repeat(12,i=>`<path d="M${400+58*i} 124l22 -19 22 19 -22 18Z" fill="#633a23"/>`)}
    </g>
    <g transform="translate(740 122)">
      <path d="M-78 0H78V244H-78Z" fill="#3c4842" stroke="#e0b679" stroke-width="3"/>
      <path d="M-62 24H62V218H-62Z" fill="#e1c08b"/>
      <circle cy="79" r="30" fill="#a9472a"/>
      <path d="M-62 151L-28 109 -11 136 12 96 62 165V192H-62Z" fill="#798070"/>
      <path d="M-62 128L-13 171 11 150 62 133V206H-62Z" fill="#49554d"/>
      <path d="M-62 180Q-22 146 16 179L62 158V218H-62Z" fill="#2b3734"/>
      <path d="M-90 0H90M-90 244H90" stroke="#291f19" stroke-width="9"/>
      <path d="M-95 0H-81M81 0H95M-95 244H-81M81 244H95" stroke="#dcaa63" stroke-width="10"/>
    </g>`
}

export function innInterior(lake) {
  return `
    <defs>
      <radialGradient id="inn-paper" cy="82%" r="80%">
        <stop stop-color="#ffe4a1"/><stop offset="1" stop-color="#956d46"/>
      </radialGradient>
      <linearGradient id="inn-floor" x2="0" y2="1">
        <stop stop-color="#684332"/><stop offset="1" stop-color="#251b1b"/>
      </linearGradient>
      <pattern id="inn-lattice" width="48" height="72" patternUnits="userSpaceOnUse">
        <rect width="48" height="72" fill="#53402d"/>
        <path d="M0 0H48V72H0ZM24 0V72M0 36H48" stroke="#291f1d" stroke-width="6" fill="none"/>
      </pattern>
    </defs>
    <rect width="1600" height="900" fill="#30231f"/>
    <rect x="1142" y="106" width="430" height="464" fill="#60422e"/>
    ${windowView(lake)}
    ${partition()}
    <g stroke="#ad7e4f" stroke-width="2">
      <path d="M28 119H345V573H28Z" fill="url(#inn-lattice)"/>
      <path d="M28 402H345V573H28ZM171 119H193V573H171Z" fill="#30201d"/>
      <circle cx="153" cy="382" r="10" fill="#261b19"/>
      <circle cx="211" cy="382" r="10" fill="#261b19"/>
      <path d="M0 0H344Q292 200 104 284Q168 398 120 567H0Z" fill="#632c26"/>
      <path d="M91 0Q153 144 98 273Q101 410 62 565M244 0Q213 168 104 276M0 274H111V291H0" fill="none"/>
      <path d="M0 48H1600V105H0ZM0 551H1600V576H0Z" fill="#211c1b"/>
      <path d="M0 88H1600M0 96H1600"/>
      ${[2,334,1098,1561].map(x=>`<g transform="translate(${x} 61)">
        <path d="M0 0H42V515H0Z" fill="#562b21"/>
        <path d="M8 0V515M-7 32H49V47H-7ZM-5 476H47V515H-5Z" fill="#261d1b"/>
      </g>`).join('')}
    </g>
    <rect y="576" width="1600" height="324" fill="url(#inn-floor)"/>
    ${repeat(6,i=>`<path d="M0 ${590+i*48}h1600m${-1510+i%2*192} 0v48m435 0v-48m435 0v48m435 0v-48" stroke="#33231d" stroke-width="3"/>`)}
    <g stroke="#c59859">
      <path d="M345 579H1160L1205 654H300Z" fill="#682e23" stroke-width="3"/>
      <path d="M360 586H1146L1178 646H328Z" fill="none"/>
    </g>
    <ellipse cx="751" cy="612" rx="383" ry="22" fill="#261915" opacity=".65"/>
    ${[504,993].map(x=>`<rect x="${x-113}" y="580" width="226" height="31" rx="16" stroke="#dcaa63" stroke-width="3" fill="#344342"/>`).join('')}`
}

export function lowTable() {
  return `
    <g stroke="#d4a364" stroke-width="2.5" stroke-linejoin="round" fill="#36201a">
      <path d="M529 502H974V542H929L906 559H597L574 542H529Z"/>
      ${repeat(2,i=>`<g transform="translate(${i?951:552} 534) scale(${i?-1:1} 1)">
        <path d="M-15 0H19V64L28 73V83H-24V73L-15 64Z"/>
        <path d="M19 11H85V23H50V37H19ZM-14 65H19" fill="none"/>
      </g>`)}
      <path d="M535 477H969L993 503H511Z" fill="#9c5d36"/>
      <path d="M511 503H993V524H511Z" fill="#542d21"/>
      <path d="M519 511H985M620 542H885"/>
      <path d="M564 485H667V499H564Z" fill="#ffe1a3"/>
      <path d="M564 485L576 466H671L667 485Z" fill="#284042"/>
      <path d="M586 468L579 485M584 494H655" fill="none"/>
      <path d="M723 477H864L882 498H717Z" fill="#ffe1a3"/>
      ${repeat(9,i=>`<path d="M${793+i*8} 481l4 12" stroke="#75543c" stroke-dasharray="2 2"/>`)}
      <path d="M885 491V474H922V491ZM899 474Q892 450 912 459V474Z" fill="#a33725"/>
      <g transform="translate(699 489)">
        <path d="M-29 0H29L6 -11V-53L29 -70H-29L-6 -53V-11Z" fill="#503521"/>
        <path d="M-8 -70V-109H8V-70Z" fill="#c74a29"/>
        <g class="c3-flame">
          <circle cy="-123" r="141" fill="url(#c3-fire)" stroke="none"/>
          <path d="M0 -108Q-16 -119 3 -144Q2 -135 7 -127Q12 -115 0 -108" fill="#fff3cd"/>
        </g>
      </g>
    </g>`
}
