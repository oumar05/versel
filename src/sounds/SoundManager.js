// Gestionnaire de sons pour Cookie Cauchemar
// Génère des sons via Web Audio API (pas besoin de fichiers audio)

class SoundManager {
  constructor() {
    this.audioContext = null
    this.isEnabled = true
    this.init()
  }

  init() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)()
    } catch (e) {
      console.warn('Web Audio API non supportée:', e)
      this.isEnabled = false
    }
  }

  // Résume le contexte audio si suspendu (requis par les navigateurs)
  async resume() {
    if (this.audioContext && this.audioContext.state === 'suspended') {
      await this.audioContext.resume()
    }
  }

  // Son de clic normal
  playClickSound() {
    if (!this.isEnabled) return
    this.resume()
    
    const oscillator = this.audioContext.createOscillator()
    const gainNode = this.audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(this.audioContext.destination)
    
    oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(400, this.audioContext.currentTime + 0.1)
    
    gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1)
    
    oscillator.start(this.audioContext.currentTime)
    oscillator.stop(this.audioContext.currentTime + 0.1)
  }

  // Son de transition (plus inquiétant)
  playTransitionSound() {
    if (!this.isEnabled) return
    this.resume()
    
    const oscillator = this.audioContext.createOscillator()
    const gainNode = this.audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(this.audioContext.destination)
    
    oscillator.frequency.setValueAtTime(600, this.audioContext.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(200, this.audioContext.currentTime + 0.3)
    
    gainNode.gain.setValueAtTime(0.08, this.audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3)
    
    oscillator.type = 'sawtooth'
    oscillator.start(this.audioContext.currentTime)
    oscillator.stop(this.audioContext.currentTime + 0.3)
  }

  // Son de chaos (glitch)
  playChaosSound() {
    if (!this.isEnabled) return
    this.resume()
    
    for (let i = 0; i < 3; i++) {
      const oscillator = this.audioContext.createOscillator()
      const gainNode = this.audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(this.audioContext.destination)
      
      const freq = 100 + Math.random() * 500
      oscillator.frequency.setValueAtTime(freq, this.audioContext.currentTime + i * 0.05)
      
      gainNode.gain.setValueAtTime(0.05, this.audioContext.currentTime + i * 0.05)
      gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + i * 0.05 + 0.1)
      
      oscillator.type = 'square'
      oscillator.start(this.audioContext.currentTime + i * 0.05)
      oscillator.stop(this.audioContext.currentTime + i * 0.05 + 0.1)
    }
  }

  // Son de cauchemar (très effrayant)
  playNightmareSound() {
    if (!this.isEnabled) return
    this.resume()
    
    // Bruit blanc pour l'effet "static"
    const bufferSize = this.audioContext.sampleRate * 0.5 // 0.5 secondes
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate)
    const data = buffer.getChannelData(0)
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.1
    }
    
    const noise = this.audioContext.createBufferSource()
    const gainNode = this.audioContext.createGain()
    
    noise.buffer = buffer
    noise.connect(gainNode)
    gainNode.connect(this.audioContext.destination)
    
    gainNode.gain.setValueAtTime(0.03, this.audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5)
    
    noise.start(this.audioContext.currentTime)
    
    // Ajout d'une fréquence basse inquiétante
    const lowOsc = this.audioContext.createOscillator()
    const lowGain = this.audioContext.createGain()
    
    lowOsc.connect(lowGain)
    lowGain.connect(this.audioContext.destination)
    
    lowOsc.frequency.setValueAtTime(60, this.audioContext.currentTime)
    lowOsc.frequency.exponentialRampToValueAtTime(30, this.audioContext.currentTime + 1)
    
    lowGain.gain.setValueAtTime(0.08, this.audioContext.currentTime)
    lowGain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 1)
    
    lowOsc.type = 'sine'
    lowOsc.start(this.audioContext.currentTime)
    lowOsc.stop(this.audioContext.currentTime + 1)
  }

  // Son de perte de points (négatif)
  playLoseSound() {
    if (!this.isEnabled) return
    this.resume()
    
    const oscillator = this.audioContext.createOscillator()
    const gainNode = this.audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(this.audioContext.destination)
    
    oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(100, this.audioContext.currentTime + 0.4)
    
    gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.4)
    
    oscillator.type = 'triangle'
    oscillator.start(this.audioContext.currentTime)
    oscillator.stop(this.audioContext.currentTime + 0.4)
  }

  // Active/désactive le son
  toggleSound() {
    this.isEnabled = !this.isEnabled
    return this.isEnabled
  }

  // Nettoie les ressources
  dispose() {
    if (this.audioContext) {
      this.audioContext.close()
    }
  }
}

export default SoundManager
