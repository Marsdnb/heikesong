import './actors.css'

// 角色以脚底为原点。王阳明站姿取中间一列，行走图每帧宽 543。
export const wangActor = `
    <svg class="wang-idle" x="-54" y="-272" width="108" height="272" viewBox="560 0 400 1012" overflow="hidden">
      <image href="/art/chapter2/wang-standing.png" width="1536" height="1024"/>
    </svg>
    <svg class="wang-walk" x="-70" y="-272" width="140" height="272" viewBox="108 0 364 706" overflow="hidden">
      <image href="/art/chapter2/wang-walk.png" width="2172" height="724"/>
    </svg>`

export function mountActors(scene) {
  scene.querySelector('.wang-actor').innerHTML = wangActor

  // 三视图左列是许成安的正面站姿。裁出人物并保留双手与身体之间的空隙。
  const clip = scene.id + '-xu-front'
  scene.querySelector('.xu-actor').innerHTML = `
    <svg x="-40" y="-250" width="80" height="250" viewBox="142 9 320 1000" overflow="hidden">
      <clipPath id="${clip}">
        <path d="M276 62 C260 15 333 -5 338 43 Q338 55 333 63 L355 86 354 111 347 123
          Q358 133 343 157 L362 190 353 199 348 174 347 204 338 197 335 157
          324 178 321 201 386 247 Q415 321 448 380 L432 403 457 474 448 485
          453 514 439 525 451 610 422 669 418 664 430 623 428 599 422 630
          Q413 645 416 611 L416 586 426 565 417 535 400 535 389 506 379 503
          375 444 358 439 360 417 398 345 355 407 358 443 353 443 355 462
          361 482 366 481 368 504 Q413 580 388 611 L380 618 394 670
          383 677 415 867 381 918 373 920 369 955 373 967 405 984 405 1002
          Q365 1008 328 1001 L328 984 334 962 330 954 325 923 306 903 309 894
          304 775 298 698 287 798 289 893 266 925 266 954 262 958
          Q270 981 266 1002 Q223 1009 192 1002 L192 986 221 968 227 955
          223 953 221 923 213 919 180 865 213 667 201 654 221 563
          244 496 250 462 252 441 250 440 248 395 226 364 245 438
          231 444 226 503 217 507 210 534 192 533 184 564 194 591 193 631
          Q187 645 182 606 L178 599 177 620 190 665 185 669 159 611 171 527
          157 515 159 493 147 478 170 411 149 381 Q190 316 217 243
          L271 213 281 195 285 195 281 179 269 155 Q251 136 255 120
          L249 88 Q258 72 276 62Z"/>
      </clipPath>
      <image href="/art/chapter2/xu-standing.jpg" width="1536" height="1024" clip-path="url(#${clip})"/>
    </svg>`
}
