// 只在玩家主动进入本章后创建钟声音源，离开时释放。
export function createBell(settings) {
  const volume = settings.master * settings.effects
  if (settings.mute || !volume || !window.AudioContext) return null
  const ctx = new AudioContext()
  ctx.resume().catch(() => {})
  return {
    bell() {
      const now = ctx.currentTime
      for (const [frequency, strength, length] of [[147, .18, 7], [149, .08, 6], [302, .07, 4], [418, .04, 3], [697, .02, 2]]) {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.frequency.value = frequency
        gain.gain.setValueAtTime(0, now)
        gain.gain.linearRampToValueAtTime(strength * volume, now + .035)
        gain.gain.exponentialRampToValueAtTime(.0001, now + length)
        osc.connect(gain).connect(ctx.destination)
        osc.start(now)
        osc.stop(now + length)
      }
    },
    close: () => ctx.close(),
  }
}
