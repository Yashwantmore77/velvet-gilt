/**
 * Simple Web Audio API utility to generate high-fidelity, crystalline brand chimes.
 */

class AudioEngine {
  private ctx: AudioContext | null = null;

  private init() {
    if (!this.ctx && typeof window !== 'undefined') {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return this.ctx;
  }

  /**
   * Plays a crystalline, high-frequency Sine chime with a soft decay.
   * Perfect for 'Success', 'Add to Bag', or 'Reveal'.
   */
  public playChime(frequency: number = 880, volume: number = 0.05) {
    const ctx = this.init();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(frequency / 2, ctx.currentTime + 0.5);

    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 1);
  }

  /**
   * Plays a lower, warmer Sine chime for 'Confirmation'.
   */
  public playConfirm() {
    this.playChime(440, 0.03);
  }

  /**
   * Plays a double 'twinkle' chime for 'Luxury Revelations'.
   */
  public playTwinkle() {
    this.playChime(1760, 0.02);
    setTimeout(() => this.playChime(2200, 0.01), 100);
  }
}

export const audio = new AudioEngine();
