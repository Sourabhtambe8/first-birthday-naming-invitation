/**
 * Gentle Web Audio API ambient harp/bell synthesizer.
 * Plays a serene pentatonic lullaby chord progression only after explicit user interaction.
 */
class AmbientMusicPlayer {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private step = 0;

  // Gentle C-major pentatonic / Lydian lullaby frequencies (Hz)
  private readonly melody = [
    523.25, // C5
    659.25, // E5
    783.99, // G5
    987.77, // B5
    783.99, // G5
    659.25, // E5
    587.33, // D5
    739.99, // F#5 (dreamy)
    880.0,  // A5
    659.25, // E5
    523.25, // C5
    392.0,  // G4
  ];

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  public start(): void {
    if (this.isPlaying) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.isPlaying = true;
    this.playNextNote();
    this.timerId = window.setInterval(() => {
      this.playNextNote();
    }, 950);
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private playNextNote(): void {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const freq = this.melody[this.step % this.melody.length];
    this.step += 1;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1800, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.15, now);

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 2.5);
    harmonic.stop(now + 2.5);
  }
}

export const ambientPlayer = new AmbientMusicPlayer();
