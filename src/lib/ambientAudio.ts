import type { TimePeriod } from '../data/dayCycle'

type SoundConfig = {
  root: number
  chord: number[]
  filter: number
  noise: number
  pulse: number
  chirps: boolean
}

const soundConfig: Record<TimePeriod, SoundConfig> = {
  morning: { root: 196, chord: [1, 1.25, 1.5], filter: 900, noise: 0.05, pulse: 0, chirps: true },
  afternoon: { root: 220, chord: [1, 1.2, 1.5], filter: 1400, noise: 0.075, pulse: 0, chirps: false },
  evening: { root: 174.6, chord: [1, 1.125, 1.5], filter: 650, noise: 0.055, pulse: 0, chirps: false },
  night: { root: 110, chord: [1, 1.5, 2], filter: 420, noise: 0.085, pulse: 0.35, chirps: false },
}

function noiseBuffer(context: AudioContext) {
  const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate)
  const data = buffer.getChannelData(0)
  for (let index = 0; index < data.length; index += 1) {
    data[index] = (Math.random() * 2 - 1) * 0.6
  }
  return buffer
}

/**
 * A tiny synthesized ambience bed. No audio files, no network requests.
 * It is intentionally quiet and only starts after an explicit user gesture.
 */
export class AmbientAudioEngine {
  private context: AudioContext | null = null
  private master: GainNode | null = null
  private nodes: AudioNode[] = []
  private timers: number[] = []
  private period: TimePeriod = 'night'
  private volume = 0.16

  private ensureContext() {
    if (!this.context) {
      this.context = new AudioContext()
      this.master = this.context.createGain()
      this.master.gain.value = 0
      this.master.connect(this.context.destination)
    }
    return this.context
  }

  async start(period: TimePeriod) {
    const context = this.ensureContext()
    this.period = period
    if (context.state === 'suspended') await context.resume()
    this.rebuild(period)
  }

  setPeriod(period: TimePeriod) {
    this.period = period
    if (!this.context) return
    this.rebuild(period)
  }

  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume))
    if (this.master && this.context) {
      this.master.gain.setTargetAtTime(this.volume, this.context.currentTime, 0.4)
    }
  }

  private clearNodes() {
    this.timers.forEach((timer) => window.clearInterval(timer))
    this.timers = []
    this.nodes.forEach((node) => {
      try { (node as OscillatorNode & { stop?: () => void }).stop?.() } catch { /* already stopped */ }
      try { node.disconnect() } catch { /* already disconnected */ }
    })
    this.nodes = []
  }

  private rebuild(period: TimePeriod) {
    const context = this.context
    const master = this.master
    if (!context || !master) return
    this.clearNodes()
    const config = soundConfig[period]

    const pad = context.createGain()
    pad.gain.value = 0
    pad.connect(master)
    config.chord.forEach((multiplier, index) => {
      const oscillator = context.createOscillator()
      oscillator.type = index === 0 ? 'sine' : 'triangle'
      oscillator.frequency.value = config.root * multiplier
      const voice = context.createGain()
      voice.gain.value = index === 0 ? 0.14 : 0.055
      oscillator.connect(voice)
      voice.connect(pad)
      oscillator.start()
      this.nodes.push(oscillator, voice)
    })
    pad.gain.setTargetAtTime(0.55, context.currentTime, 1.4)

    const lfo = context.createOscillator()
    lfo.frequency.value = 0.06
    const lfoDepth = context.createGain()
    lfoDepth.gain.value = 0.16
    lfo.connect(lfoDepth)
    lfoDepth.connect(pad.gain)
    lfo.start()
    this.nodes.push(lfo, lfoDepth, pad)

    const noise = context.createBufferSource()
    noise.buffer = noiseBuffer(context)
    noise.loop = true
    const filter = context.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = config.filter
    filter.Q.value = 0.55
    const noiseGain = context.createGain()
    noiseGain.gain.value = config.noise
    noise.connect(filter)
    filter.connect(noiseGain)
    noiseGain.connect(master)
    noise.start()
    this.nodes.push(noise, filter, noiseGain)

    if (config.pulse > 0) {
      const pulse = context.createOscillator()
      pulse.type = 'sine'
      pulse.frequency.value = config.root / 2
      const pulseGain = context.createGain()
      pulseGain.gain.value = config.pulse
      const pulseLfo = context.createOscillator()
      pulseLfo.frequency.value = 0.22
      const pulseDepth = context.createGain()
      pulseDepth.gain.value = config.pulse
      pulseLfo.connect(pulseDepth)
      pulseDepth.connect(pulseGain.gain)
      pulse.connect(pulseGain)
      pulseGain.connect(master)
      pulse.start()
      pulseLfo.start()
      this.nodes.push(pulse, pulseGain, pulseLfo, pulseDepth)
    }

    if (config.chirps) {
      const timer = window.setInterval(() => {
        if (!this.context || this.context.state !== 'running') return
        const t = this.context.currentTime
        const chirp = this.context.createOscillator()
        const gain = this.context.createGain()
        chirp.type = 'sine'
        chirp.frequency.setValueAtTime(1900 + Math.random() * 1400, t)
        chirp.frequency.exponentialRampToValueAtTime(2600 + Math.random() * 900, t + 0.14)
        gain.gain.setValueAtTime(0, t)
        gain.gain.linearRampToValueAtTime(0.035, t + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22)
        chirp.connect(gain)
        gain.connect(master)
        chirp.start(t)
        chirp.stop(t + 0.25)
      }, 3800)
      this.timers.push(timer)
    }

    master.gain.setTargetAtTime(this.volume, context.currentTime, 0.6)
  }

  stop() {
    this.clearNodes()
    if (this.context && this.master) {
      this.master.gain.setTargetAtTime(0, this.context.currentTime, 0.3)
    }
  }

  dispose() {
    this.stop()
    if (this.context) {
      void this.context.close()
      this.context = null
      this.master = null
    }
  }

  get currentPeriod() {
    return this.period
  }
}
