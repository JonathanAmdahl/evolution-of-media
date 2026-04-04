import { useEffect, useRef } from 'react'
import { usePresentationStore } from '@/stores/presentationStore'

type EraSound = {
  nodes: AudioNode[]
  gains: GainNode[]
}

/**
 * Creates a white noise buffer for use as noise source.
 */
function createNoiseBuffer(ctx: AudioContext, duration = 2): AudioBuffer {
  const sampleRate = ctx.sampleRate
  const length = sampleRate * duration
  const buffer = ctx.createBuffer(1, length, sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1
  }
  return buffer
}

/**
 * Creates a noise source node from a buffer.
 */
function createNoiseSource(ctx: AudioContext, buffer: AudioBuffer): AudioBufferSourceNode {
  const source = ctx.createBufferSource()
  source.buffer = buffer
  source.loop = true
  return source
}

/**
 * Build the ambient sound graph for a given slide index.
 * Returns gain nodes that can be faded in/out, and all nodes for cleanup.
 */
function buildEraSound(ctx: AudioContext, slideIndex: number, noiseBuffer: AudioBuffer): EraSound {
  const masterGain = ctx.createGain()
  masterGain.gain.value = 0
  masterGain.connect(ctx.destination)

  const nodes: AudioNode[] = [masterGain]
  const gains: GainNode[] = [masterGain]

  switch (slideIndex) {
    case 0: {
      // Welcome: very subtle low drone
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.value = 55
      const g = ctx.createGain()
      g.gain.value = 0.03
      osc.connect(g).connect(masterGain)
      osc.start()
      nodes.push(osc, g)
      break
    }

    case 1: {
      // Cave Paintings: deep resonant cave drone
      const osc1 = ctx.createOscillator()
      osc1.type = 'sine'
      osc1.frequency.value = 65
      const osc2 = ctx.createOscillator()
      osc2.type = 'sine'
      osc2.frequency.value = 98
      const g1 = ctx.createGain()
      g1.gain.value = 0.06
      const g2 = ctx.createGain()
      g2.gain.value = 0.03

      // Low-pass filtered noise for cave rumble
      const noise = createNoiseSource(ctx, noiseBuffer)
      const lpf = ctx.createBiquadFilter()
      lpf.type = 'lowpass'
      lpf.frequency.value = 120
      lpf.Q.value = 1
      const ng = ctx.createGain()
      ng.gain.value = 0.04

      osc1.connect(g1).connect(masterGain)
      osc2.connect(g2).connect(masterGain)
      noise.connect(lpf).connect(ng).connect(masterGain)
      osc1.start()
      osc2.start()
      noise.start()
      nodes.push(osc1, osc2, g1, g2, noise, lpf, ng)
      break
    }

    case 2: {
      // Renaissance: reverberant space, soft chord
      const freqs = [220, 277, 330]
      freqs.forEach((f) => {
        const osc = ctx.createOscillator()
        osc.type = 'sine'
        osc.frequency.value = f
        const g = ctx.createGain()
        g.gain.value = 0.015
        osc.connect(g).connect(masterGain)
        osc.start()
        nodes.push(osc, g)
      })
      break
    }

    case 3: {
      // Daguerreotype: mechanical clicking via filtered noise bursts
      const noise = createNoiseSource(ctx, noiseBuffer)
      const bpf = ctx.createBiquadFilter()
      bpf.type = 'bandpass'
      bpf.frequency.value = 2000
      bpf.Q.value = 5
      const ng = ctx.createGain()
      ng.gain.value = 0.04

      // LFO to create clicking rhythm
      const lfo = ctx.createOscillator()
      lfo.type = 'square'
      lfo.frequency.value = 2.5
      const lfoGain = ctx.createGain()
      lfoGain.gain.value = 0.04
      lfo.connect(lfoGain)
      lfoGain.connect(ng.gain)

      noise.connect(bpf).connect(ng).connect(masterGain)
      lfo.start()
      noise.start()
      nodes.push(noise, bpf, ng, lfo, lfoGain)
      break
    }

    case 4: {
      // Motion Pictures: film projector whir
      const noise = createNoiseSource(ctx, noiseBuffer)
      const bpf = ctx.createBiquadFilter()
      bpf.type = 'bandpass'
      bpf.frequency.value = 800
      bpf.Q.value = 3
      const ng = ctx.createGain()
      ng.gain.value = 0.03

      // Rhythmic clicking at ~18fps
      const lfo = ctx.createOscillator()
      lfo.type = 'square'
      lfo.frequency.value = 18
      const lfoGain = ctx.createGain()
      lfoGain.gain.value = 0.03
      lfo.connect(lfoGain)
      lfoGain.connect(ng.gain)

      // Low motor hum
      const motor = ctx.createOscillator()
      motor.type = 'sawtooth'
      motor.frequency.value = 60
      const motorG = ctx.createGain()
      motorG.gain.value = 0.02
      const motorLpf = ctx.createBiquadFilter()
      motorLpf.type = 'lowpass'
      motorLpf.frequency.value = 200

      noise.connect(bpf).connect(ng).connect(masterGain)
      motor.connect(motorLpf).connect(motorG).connect(masterGain)
      lfo.start()
      noise.start()
      motor.start()
      nodes.push(noise, bpf, ng, lfo, lfoGain, motor, motorG, motorLpf)
      break
    }

    case 5: {
      // Color Photography: nature ambience (filtered noise + bird-like tones)
      const noise = createNoiseSource(ctx, noiseBuffer)
      const bpf = ctx.createBiquadFilter()
      bpf.type = 'bandpass'
      bpf.frequency.value = 400
      bpf.Q.value = 0.5
      const ng = ctx.createGain()
      ng.gain.value = 0.025

      // Subtle high sine for birdsong feel
      const bird = ctx.createOscillator()
      bird.type = 'sine'
      bird.frequency.value = 1200
      bird.frequency.setValueAtTime(1200, ctx.currentTime)
      bird.frequency.linearRampToValueAtTime(1800, ctx.currentTime + 2)
      bird.frequency.linearRampToValueAtTime(1200, ctx.currentTime + 4)
      const bg = ctx.createGain()
      bg.gain.value = 0.008

      noise.connect(bpf).connect(ng).connect(masterGain)
      bird.connect(bg).connect(masterGain)
      noise.start()
      bird.start()
      nodes.push(noise, bpf, ng, bird, bg)
      break
    }

    case 6: {
      // Polaroid: camera mechanical + subtle whine
      const osc = ctx.createOscillator()
      osc.type = 'sawtooth'
      osc.frequency.value = 120
      const lpf = ctx.createBiquadFilter()
      lpf.type = 'lowpass'
      lpf.frequency.value = 300
      const g = ctx.createGain()
      g.gain.value = 0.025

      // Motor whine
      const whine = ctx.createOscillator()
      whine.type = 'sine'
      whine.frequency.value = 3200
      const wg = ctx.createGain()
      wg.gain.value = 0.006

      osc.connect(lpf).connect(g).connect(masterGain)
      whine.connect(wg).connect(masterGain)
      osc.start()
      whine.start()
      nodes.push(osc, lpf, g, whine, wg)
      break
    }

    case 7: {
      // Television: TV static hum
      const noise = createNoiseSource(ctx, noiseBuffer)
      const bpf = ctx.createBiquadFilter()
      bpf.type = 'bandpass'
      bpf.frequency.value = 3000
      bpf.Q.value = 2
      const ng = ctx.createGain()
      ng.gain.value = 0.02

      // 60Hz hum
      const hum = ctx.createOscillator()
      hum.type = 'sawtooth'
      hum.frequency.value = 60
      const humLpf = ctx.createBiquadFilter()
      humLpf.type = 'lowpass'
      humLpf.frequency.value = 180
      const hg = ctx.createGain()
      hg.gain.value = 0.03

      noise.connect(bpf).connect(ng).connect(masterGain)
      hum.connect(humLpf).connect(hg).connect(masterGain)
      noise.start()
      hum.start()
      nodes.push(noise, bpf, ng, hum, humLpf, hg)
      break
    }

    case 8: {
      // 3D Cinema: theater ambience (low rumble + subtle crowd murmur)
      const noise = createNoiseSource(ctx, noiseBuffer)
      const lpf = ctx.createBiquadFilter()
      lpf.type = 'lowpass'
      lpf.frequency.value = 200
      const ng = ctx.createGain()
      ng.gain.value = 0.035

      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.value = 80
      const g = ctx.createGain()
      g.gain.value = 0.02

      noise.connect(lpf).connect(ng).connect(masterGain)
      osc.connect(g).connect(masterGain)
      noise.start()
      osc.start()
      nodes.push(noise, lpf, ng, osc, g)
      break
    }

    case 9: {
      // Digital Photography: digital beeps
      const osc1 = ctx.createOscillator()
      osc1.type = 'square'
      osc1.frequency.value = 880
      const g1 = ctx.createGain()
      g1.gain.value = 0.01

      // Pulsing LFO for beep rhythm
      const lfo = ctx.createOscillator()
      lfo.type = 'square'
      lfo.frequency.value = 1.5
      const lfoG = ctx.createGain()
      lfoG.gain.value = 0.01
      lfo.connect(lfoG).connect(g1.gain)

      // Subtle digital hum
      const hum = ctx.createOscillator()
      hum.type = 'sine'
      hum.frequency.value = 440
      const hg = ctx.createGain()
      hg.gain.value = 0.008

      osc1.connect(g1).connect(masterGain)
      hum.connect(hg).connect(masterGain)
      osc1.start()
      lfo.start()
      hum.start()
      nodes.push(osc1, g1, lfo, lfoG, hum, hg)
      break
    }

    case 10: {
      // Phone Camera: notification-like tones
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.value = 1046
      const g = ctx.createGain()
      g.gain.value = 0.008

      const lfo = ctx.createOscillator()
      lfo.type = 'sine'
      lfo.frequency.value = 0.3
      const lfoG = ctx.createGain()
      lfoG.gain.value = 0.008
      lfo.connect(lfoG).connect(g.gain)

      // Subtle buzzy undertone
      const buzz = ctx.createOscillator()
      buzz.type = 'triangle'
      buzz.frequency.value = 220
      const bg = ctx.createGain()
      bg.gain.value = 0.012

      osc.connect(g).connect(masterGain)
      buzz.connect(bg).connect(masterGain)
      lfo.start()
      osc.start()
      buzz.start()
      nodes.push(osc, g, lfo, lfoG, buzz, bg)
      break
    }

    case 11: {
      // Flat Screen: subtle electronic hum
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.value = 120
      const g = ctx.createGain()
      g.gain.value = 0.02

      const osc2 = ctx.createOscillator()
      osc2.type = 'sine'
      osc2.frequency.value = 15720 // horizontal scan freq (subtle)
      const g2 = ctx.createGain()
      g2.gain.value = 0.003

      osc.connect(g).connect(masterGain)
      osc2.connect(g2).connect(masterGain)
      osc.start()
      osc2.start()
      nodes.push(osc, g, osc2, g2)
      break
    }

    case 12: {
      // VR Headset: spatial immersive tone
      const osc1 = ctx.createOscillator()
      osc1.type = 'sine'
      osc1.frequency.value = 110
      const osc2 = ctx.createOscillator()
      osc2.type = 'sine'
      osc2.frequency.value = 113 // slight detune for binaural beat feel
      const g1 = ctx.createGain()
      g1.gain.value = 0.025
      const g2 = ctx.createGain()
      g2.gain.value = 0.025

      // High shimmer
      const shimmer = ctx.createOscillator()
      shimmer.type = 'sine'
      shimmer.frequency.value = 660
      const sg = ctx.createGain()
      sg.gain.value = 0.006
      const sLfo = ctx.createOscillator()
      sLfo.type = 'sine'
      sLfo.frequency.value = 0.2
      const sLfoG = ctx.createGain()
      sLfoG.gain.value = 0.006
      sLfo.connect(sLfoG).connect(sg.gain)

      osc1.connect(g1).connect(masterGain)
      osc2.connect(g2).connect(masterGain)
      shimmer.connect(sg).connect(masterGain)
      osc1.start()
      osc2.start()
      shimmer.start()
      sLfo.start()
      nodes.push(osc1, osc2, g1, g2, shimmer, sg, sLfo, sLfoG)
      break
    }

    case 13: {
      // Volumetric: futuristic synth pad
      const freqs = [130.8, 196, 261.6] // C3 chord
      freqs.forEach((f) => {
        const osc = ctx.createOscillator()
        osc.type = 'triangle'
        osc.frequency.value = f
        const g = ctx.createGain()
        g.gain.value = 0.018
        osc.connect(g).connect(masterGain)
        osc.start()
        nodes.push(osc, g)
      })

      // Shimmer noise
      const noise = createNoiseSource(ctx, noiseBuffer)
      const hpf = ctx.createBiquadFilter()
      hpf.type = 'highpass'
      hpf.frequency.value = 6000
      const ng = ctx.createGain()
      ng.gain.value = 0.008
      noise.connect(hpf).connect(ng).connect(masterGain)
      noise.start()
      nodes.push(noise, hpf, ng)
      break
    }

    case 14: {
      // Closing: fade to silence (very faint tone)
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.value = 110
      const g = ctx.createGain()
      g.gain.value = 0.01
      osc.connect(g).connect(masterGain)
      osc.start()
      nodes.push(osc, g)
      break
    }
  }

  return { nodes, gains }
}

/**
 * Stops all oscillators and disconnects all nodes in an EraSound.
 */
function teardownEraSound(era: EraSound) {
  for (const node of era.nodes) {
    try {
      if (node instanceof OscillatorNode || node instanceof AudioBufferSourceNode) {
        node.stop()
      }
      node.disconnect()
    } catch {
      // Already stopped/disconnected
    }
  }
}

const FADE_DURATION = 0.5

export function useAudioManager() {
  const ctxRef = useRef<AudioContext | null>(null)
  const noiseBufferRef = useRef<AudioBuffer | null>(null)
  const currentSoundRef = useRef<EraSound | null>(null)
  const initializedRef = useRef(false)

  const currentSlide = usePresentationStore((s) => s.currentSlide)
  const audioEnabled = usePresentationStore((s) => s.audioEnabled)
  const isRewinding = usePresentationStore((s) => s.isRewinding)

  // Initialize AudioContext on first user interaction
  useEffect(() => {
    if (initializedRef.current) return

    const initAudio = () => {
      if (initializedRef.current) return
      initializedRef.current = true

      const ctx = new AudioContext()
      ctxRef.current = ctx
      noiseBufferRef.current = createNoiseBuffer(ctx)

      // Remove listeners after init
      window.removeEventListener('click', initAudio)
      window.removeEventListener('keydown', initAudio)
      window.removeEventListener('touchstart', initAudio)
    }

    window.addEventListener('click', initAudio)
    window.addEventListener('keydown', initAudio)
    window.addEventListener('touchstart', initAudio)

    return () => {
      window.removeEventListener('click', initAudio)
      window.removeEventListener('keydown', initAudio)
      window.removeEventListener('touchstart', initAudio)
    }
  }, [])

  // Handle slide changes -- crossfade between era sounds
  useEffect(() => {
    const ctx = ctxRef.current
    if (!ctx || !noiseBufferRef.current) return
    if (!audioEnabled) {
      // If audio disabled, tear down current sound
      if (currentSoundRef.current) {
        const old = currentSoundRef.current
        const masterGain = old.gains[0]
        masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.1)
        setTimeout(() => teardownEraSound(old), 150)
        currentSoundRef.current = null
      }
      return
    }

    // Fade out old sound
    const oldSound = currentSoundRef.current
    if (oldSound) {
      const oldMaster = oldSound.gains[0]
      oldMaster.gain.linearRampToValueAtTime(0, ctx.currentTime + FADE_DURATION)
      // Tear down after fade completes
      setTimeout(() => teardownEraSound(oldSound), FADE_DURATION * 1000 + 100)
    }

    // If rewinding, play projector whir instead of era sound
    const slideToPlay = isRewinding ? 4 : currentSlide

    // Build and fade in new sound
    const newSound = buildEraSound(ctx, slideToPlay, noiseBufferRef.current)
    currentSoundRef.current = newSound

    const newMaster = newSound.gains[0]
    newMaster.gain.setValueAtTime(0, ctx.currentTime)
    newMaster.gain.linearRampToValueAtTime(1, ctx.currentTime + FADE_DURATION)

    return () => {
      // Cleanup handled by the next invocation's fade-out
    }
  }, [currentSlide, audioEnabled, isRewinding])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (currentSoundRef.current) {
        teardownEraSound(currentSoundRef.current)
        currentSoundRef.current = null
      }
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close()
      }
    }
  }, [])
}
