import { useCallback, useEffect, useRef, useState } from 'react';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private volume = 0.65;
  private muted = false;
  private musicPlaying = false;
  private musicTimer: number | null = null;
  private musicStep = 0;

  private getCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AC) {
        this.ctx = new AC();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
  }

  public getVolume() {
    return this.volume;
  }

  public setMuted(m: boolean) {
    this.muted = m;
    if (m && this.musicPlaying) {
      this.stopMusic();
    }
  }

  public isMuted() {
    return this.muted;
  }

  public isMusicPlaying() {
    return this.musicPlaying;
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainLevel = 0.25,
    delay = 0,
    endFreq?: number
  ) {
    if (this.muted || this.volume <= 0.01) return;
    const ctx = this.getCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    const peak = Math.max(0.001, gainLevel * this.volume);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + Math.min(0.02, duration * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  private noise(duration: number, gainLevel = 0.2, delay = 0, filterFreq = 1200, filterType: BiquadFilterType = 'bandpass') {
    if (this.muted || this.volume <= 0.01) return;
    const ctx = this.getCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, now);

    const gain = ctx.createGain();
    const peak = Math.max(0.001, gainLevel * this.volume);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peak, now + Math.min(0.05, duration * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + duration + 0.02);
  }

  public startMusic() {
    if (this.muted || this.musicPlaying) return;
    this.musicPlaying = true;
    const notes = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 293.66, 349.23, 440.0, 349.23, 392.0, 493.88];
    const playStep = () => {
      if (!this.musicPlaying || this.muted) return;
      const n = notes[this.musicStep % notes.length];
      this.tone(n, 0.24, 'triangle', 0.055, 0);
      if (this.musicStep % 4 === 0) {
        this.tone(n / 2, 0.35, 'sine', 0.05, 0);
      }
      this.musicStep++;
    };
    playStep();
    this.musicTimer = window.setInterval(playStep, 310);
  }

  public stopMusic() {
    this.musicPlaying = false;
    if (this.musicTimer !== null) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public toggleMusic(): boolean {
    if (this.musicPlaying) {
      this.stopMusic();
    } else {
      this.startMusic();
    }
    return this.musicPlaying;
  }

  public playClick() {
    this.tone(680, 0.05, 'sine', 0.12);
  }

  public playCountdown(step: number) {
    if (step > 0) {
      this.tone(520, 0.16, 'triangle', 0.26);
    } else {
      this.tone(880, 0.12, 'triangle', 0.3, 0);
      this.tone(1174.66, 0.28, 'triangle', 0.32, 0.09);
    }
  }

  public playCorrect() {
    this.tone(523.25, 0.12, 'triangle', 0.28, 0);
    this.tone(659.25, 0.12, 'triangle', 0.28, 0.08);
    this.tone(783.99, 0.24, 'triangle', 0.32, 0.16);
  }

  public playWrong() {
    this.tone(240, 0.18, 'sawtooth', 0.16, 0, 170);
    this.tone(165, 0.22, 'sawtooth', 0.14, 0.14, 130);
  }

  public playWarningTick() {
    this.tone(920, 0.07, 'square', 0.14);
  }

  public playTimeUp() {
    this.tone(440, 0.18, 'sawtooth', 0.22, 0, 310);
    this.tone(310, 0.18, 'sawtooth', 0.22, 0.18, 220);
    this.tone(220, 0.45, 'sawtooth', 0.22, 0.36, 150);
  }

  public playBonus() {
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((f, idx) => this.tone(f, 0.22, 'sine', 0.24, idx * 0.06));
  }

  public playBoxOpen() {
    [440, 554.37, 659.25, 880, 1108.73].forEach((f, i) =>
      this.tone(f, 0.22, 'triangle', 0.22, i * 0.055)
    );
  }

  public playWheelTick() {
    this.tone(760, 0.035, 'triangle', 0.18);
  }

  public playApplause() {
    for (let i = 0; i < 12; i++) {
      this.noise(0.14, 0.13, i * 0.09, 1100 + Math.random() * 1400, 'bandpass');
    }
    this.tone(523.25, 0.18, 'triangle', 0.24, 0);
    this.tone(659.25, 0.18, 'triangle', 0.24, 0.14);
    this.tone(783.99, 0.18, 'triangle', 0.26, 0.28);
    this.tone(1046.5, 0.45, 'triangle', 0.3, 0.42);
  }

  public playFinalFanfare() {
    const notes = [
      [523.25, 0, 0.16],
      [523.25, 0.18, 0.12],
      [659.25, 0.32, 0.18],
      [783.99, 0.52, 0.2],
      [1046.5, 0.75, 0.55],
    ];
    notes.forEach(([f, d, len]) => this.tone(f, len, 'triangle', 0.3, d));
  }

  // 30 recognizable synthesized quiz sounds for Game 9
  public playQuizSound(key: string) {
    switch (key) {
      case 'perro': // Dog bark
        this.tone(240, 0.11, 'sawtooth', 0.28, 0, 420);
        this.tone(420, 0.1, 'sawtooth', 0.22, 0.09, 160);
        this.tone(260, 0.11, 'sawtooth', 0.28, 0.28, 450);
        this.tone(440, 0.11, 'sawtooth', 0.22, 0.37, 150);
        break;
      case 'lluvia': // Rain
        this.noise(1.4, 0.22, 0, 2600, 'bandpass');
        this.noise(1.2, 0.14, 0.2, 4200, 'highpass');
        break;
      case 'avion': // Airplane jet
        this.noise(1.6, 0.25, 0, 480, 'lowpass');
        this.tone(110, 1.5, 'sawtooth', 0.12, 0, 210);
        break;
      case 'aplausos': // Applause
        for (let i = 0; i < 16; i++) {
          this.noise(0.09, 0.18, i * 0.075, 1300 + (i % 4) * 450, 'bandpass');
        }
        break;
      case 'telefono': // Telephone ring
        for (let i = 0; i < 6; i++) {
          this.tone(880, 0.06, 'sine', 0.24, i * 0.11);
          this.tone(1100, 0.06, 'sine', 0.22, i * 0.11 + 0.05);
        }
        break;
      case 'estadio': // Stadium whistle + crowd cheer
        this.noise(1.3, 0.22, 0.2, 900, 'bandpass');
        this.tone(2850, 0.28, 'sine', 0.25, 0, 2950);
        this.tone(2900, 0.22, 'sine', 0.24, 0.35, 2700);
        break;
      case 'tren': // Train horn + chug
        this.tone(311, 0.65, 'sawtooth', 0.16, 0);
        this.tone(392, 0.65, 'sawtooth', 0.16, 0);
        for (let i = 0; i < 6; i++) {
          this.noise(0.08, 0.16, 0.72 + i * 0.16, 700, 'lowpass');
        }
        break;
      case 'mar': // Ocean waves
        this.noise(1.5, 0.24, 0, 550, 'lowpass');
        this.noise(1.2, 0.16, 0.45, 350, 'lowpass');
        break;
      case 'guitarra': // Guitar chord strum
        [196, 246.94, 293.66, 392, 493.88, 587.33].forEach((f, i) => {
          this.tone(f, 0.85, 'triangle', 0.18, i * 0.045);
        });
        break;
      case 'puerta': // Door knock + creak
        this.tone(130, 0.08, 'triangle', 0.35, 0, 70);
        this.tone(130, 0.08, 'triangle', 0.35, 0.18, 70);
        this.tone(130, 0.08, 'triangle', 0.35, 0.36, 70);
        this.tone(420, 0.45, 'sawtooth', 0.09, 0.6, 680);
        break;
      case 'coche': // Car horn + engine
        this.tone(95, 0.7, 'sawtooth', 0.15, 0, 145);
        this.tone(415, 0.22, 'sawtooth', 0.2, 0.45);
        this.tone(523, 0.22, 'sawtooth', 0.2, 0.45);
        this.tone(415, 0.3, 'sawtooth', 0.2, 0.76);
        this.tone(523, 0.3, 'sawtooth', 0.2, 0.76);
        break;
      case 'despertador': // Alarm clock
        for (let i = 0; i < 8; i++) {
          this.tone(1450, 0.07, 'square', 0.18, i * 0.14);
        }
        break;
      case 'gato': // Cat meow
        this.tone(520, 0.25, 'triangle', 0.26, 0, 820);
        this.tone(820, 0.38, 'triangle', 0.26, 0.23, 460);
        break;
      case 'piano': // Piano arpeggio
        [261.63, 329.63, 392, 523.25, 659.25, 523.25].forEach((f, i) => {
          this.tone(f, 0.45, 'sine', 0.25, i * 0.16);
        });
        break;
      case 'pajaro': // Bird chirp
        this.tone(1800, 0.11, 'sine', 0.24, 0, 2900);
        this.tone(2600, 0.1, 'sine', 0.22, 0.13, 1900);
        this.tone(1950, 0.12, 'sine', 0.24, 0.34, 3100);
        this.tone(2800, 0.12, 'sine', 0.22, 0.48, 2100);
        break;
      case 'trueno': // Thunder
        this.noise(1.5, 0.38, 0, 180, 'lowpass');
        this.tone(75, 1.2, 'sawtooth', 0.22, 0.05, 36);
        break;
      case 'policia': // Police siren
        this.tone(620, 0.35, 'sine', 0.24, 0, 1180);
        this.tone(1180, 0.35, 'sine', 0.24, 0.35, 620);
        this.tone(620, 0.35, 'sine', 0.24, 0.7, 1180);
        break;
      case 'campana': // Bell
        this.tone(880, 1.1, 'sine', 0.26, 0);
        this.tone(1760, 0.75, 'sine', 0.12, 0);
        this.tone(880, 1.0, 'sine', 0.24, 0.55);
        break;
      case 'tambor': // Drum beat
        for (let i = 0; i < 6; i++) {
          this.tone(150, 0.12, 'sine', 0.35, i * 0.22, 52);
          if (i % 2 === 1) this.noise(0.08, 0.2, i * 0.22, 1800, 'highpass');
        }
        break;
      case 'corazon': // Heartbeat
        [0, 0.65].forEach((offset) => {
          this.tone(95, 0.12, 'sine', 0.38, offset, 45);
          this.tone(85, 0.12, 'sine', 0.28, offset + 0.18, 42);
        });
        break;
      case 'viento': // Wind
        this.noise(1.5, 0.22, 0, 650, 'bandpass');
        this.tone(320, 1.3, 'sine', 0.07, 0.1, 480);
        break;
      case 'camara': // Camera shutter
        this.noise(0.04, 0.32, 0, 3200, 'highpass');
        this.tone(1100, 0.05, 'triangle', 0.2, 0.06, 650);
        this.noise(0.05, 0.28, 0.14, 2800, 'highpass');
        break;
      case 'fuegos': // Fireworks
        this.tone(380, 0.45, 'sine', 0.18, 0, 1400);
        this.noise(0.55, 0.32, 0.48, 800, 'lowpass');
        this.noise(0.45, 0.2, 0.58, 3000, 'highpass');
        break;
      case 'timbre': // School / house doorbell
        this.tone(659.25, 0.35, 'sine', 0.28, 0);
        this.tone(523.25, 0.55, 'sine', 0.28, 0.32);
        break;
      case 'bicicleta': // Bicycle bell
        this.tone(2200, 0.25, 'sine', 0.22, 0);
        this.tone(2650, 0.22, 'sine', 0.18, 0.08);
        this.tone(2200, 0.32, 'sine', 0.22, 0.22);
        break;
      case 'microondas': // Microwave beep
        this.tone(1850, 0.25, 'sine', 0.24, 0);
        this.tone(1850, 0.25, 'sine', 0.24, 0.36);
        this.tone(1850, 0.35, 'sine', 0.24, 0.72);
        break;
      case 'reloj': // Clock ticking
        for (let i = 0; i < 6; i++) {
          this.tone(i % 2 === 0 ? 1100 : 880, 0.03, 'triangle', 0.24, i * 0.24);
        }
        break;
      case 'trompeta': // Trumpet fanfare
        this.tone(523.25, 0.16, 'sawtooth', 0.18, 0);
        this.tone(659.25, 0.16, 'sawtooth', 0.18, 0.18);
        this.tone(783.99, 0.16, 'sawtooth', 0.18, 0.36);
        this.tone(1046.5, 0.48, 'sawtooth', 0.2, 0.54);
        break;
      case 'helicoptero': // Helicopter rotor
        for (let i = 0; i < 10; i++) {
          this.noise(0.07, 0.24, i * 0.11, 260, 'lowpass');
        }
        break;
      case 'rana': // Frog ribbit
        this.tone(210, 0.12, 'sawtooth', 0.22, 0, 520);
        this.tone(220, 0.12, 'sawtooth', 0.22, 0.22, 540);
        this.tone(210, 0.14, 'sawtooth', 0.22, 0.52, 500);
        break;
      default:
        this.tone(523.25, 0.25, 'triangle', 0.24);
    }
  }
}

export const soundEngine = new SoundEngine();

export function speakSpanish(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'es-ES';
    utter.rate = 0.96;
    const voices = window.speechSynthesis.getVoices();
    const esVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith('es-es')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('es'));
    if (esVoice) utter.voice = esVoice;
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore speech synthesis errors gracefully
  }
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function useSpanishVoice() {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (SR) {
      setSupported(true);
      const rec = new SR();
      rec.lang = 'es-ES';
      rec.continuous = true;
      rec.interimResults = true;
      rec.onresult = (event) => {
        let full = '';
        for (let i = 0; i < event.results.length; i++) {
          full += event.results[i][0].transcript + ' ';
        }
        setTranscript(full.trim());
      };
      rec.onerror = () => setListening(false);
      rec.onend = () => setListening(false);
      recRef.current = rec;
    }
    return () => {
      try {
        recRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, []);

  const toggleListening = useCallback(() => {
    if (!recRef.current) return;
    if (listening) {
      try {
        recRef.current.stop();
      } catch {
        // ignore
      }
      setListening(false);
    } else {
      try {
        setTranscript('');
        recRef.current.start();
        setListening(true);
      } catch {
        setListening(false);
      }
    }
  }, [listening]);

  const stopListening = useCallback(() => {
    if (!recRef.current) return;
    try {
      recRef.current.stop();
    } catch {
      // ignore
    }
    setListening(false);
  }, []);

  const clearTranscript = useCallback(() => setTranscript(''), []);

  return {
    supported,
    listening,
    transcript,
    toggleListening,
    stopListening,
    clearTranscript,
  };
}

export function normalizeSpanish(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¡!¿?.,;:«»"'()-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
