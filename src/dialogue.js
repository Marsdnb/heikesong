import './dialogue-ui.css'

// Gamejam 的 VisualNovelDialogue 和 DialogueAdvanceLayer 在原生 DOM 中共用同一个推进回调。
export function createDialogue(host, onAdvance) {
  const clipId = host.closest('section').id + '-wang-outline'
  host.innerHTML = `
    <button type="button" class="dialogue-advance-layer"></button>
    <div class="vn-dialogue" aria-live="polite" aria-atomic="true">
      <svg class="vn-bust vn-bust--young" viewBox="0 0 1199 1312" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <clipPath id="${clipId}">
          <path d="M2 1312 Q6 1223 40 1166 Q63 1030 273 859
            C327 792 395 619 542 516 L574 477 585 450 606 444 Q610 425 599 415
            Q564 392 555 354 Q484 381 425 426 Q414 405 394 393 Q448 357 536 337
            Q369 331 210 380 Q226 318 261 247 Q378 259 521 301
            L345 46 Q461 -14 592 36 L649 137 Q693 145 741 161 L764 210
            L768 210 787 253 790 263 786 261 810 300 809 307 804 306
            Q819 327 836 357 L834 360 816 361 821 369 823 377 819 392 824 409
            Q844 445 850 522 Q822 460 798 436 L769 437 756 481 786 521
            Q847 545 891 575 C945 608 985 762 1043 861 L1040 874 1059 907
            Q1119 932 1138 1019 Q1191 1211 1197 1312 Z"/>
        </clipPath>
        <image href="/art/chapter2/wang-yangming.jpg" width="1199" height="1312" preserveAspectRatio="xMidYMin slice" clip-path="url(#${clipId})"/>
      </svg>
      <img class="vn-bust vn-bust--older" src="/art/chapter2/wang-portrait.png" alt="">
      <div class="vn-box">
        <div class="vn-nameplate"><span class="eyebrow"></span><strong></strong></div>
        <p class="vn-text"></p>
      </div>
      <span class="vn-hint" aria-hidden="true"></span>
    </div>`
  const advance = host.querySelector('button')
  const hintText = host.querySelector('.vn-hint')
  const panel = host.querySelector('.vn-dialogue')
  const location = panel.querySelector('.eyebrow')
  const name = panel.querySelector('strong')
  const body = panel.querySelector('.vn-text')

  advance.addEventListener('click', onAdvance)
  // 窄屏时正文可独立滚动，轻点仍可继续。
  body.addEventListener('click', onAdvance)

  return {
    focus: () => advance.focus({ preventScroll: true }),
    render({ speaker, text, narrator, scene, hint, opening, portrait }) {
      panel.classList.toggle('is-narrator', narrator)
      if (portrait) panel.dataset.portrait = portrait
      else delete panel.dataset.portrait
      panel.classList.toggle('is-opening-line', opening)
      location.textContent = scene
      name.textContent = speaker
      body.textContent = text
      body.scrollTop = 0
      hintText.textContent = hint
      advance.setAttribute('aria-label', hint)
    },
  }
}
