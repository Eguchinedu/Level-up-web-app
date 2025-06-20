import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SoundService {
  private basePath = 'assets/sounds/';
  private isMuted = false;

  private bgAudio?: HTMLAudioElement; // 🔊 Background loop
  private effectAudio?: HTMLAudioElement; // 🔊 Sound effects
  private currentEffectKey?: string;

  private soundMap: Record<string, { file: string; loop?: boolean }> = {
    gameStart: { file: 'game-start.wav', loop: true }, //background sound
    introMessage: { file: 'Intro_New.mp3', loop: true }, //Intro message and instructions
    outroMessage: { file: 'Outro_New.mp3', loop: true }, //exit sound
    congratulations: { file: 'Selected.mp3', loop: true }, //player selected sound and rules
    fiveBelow: { file: 'LNGS_fivebelow.mp3' },// gets below 5 questions correct
    fiveFive: { file: 'LNGS_fivefive.mp3' }, //gets all 5 questions
    correct: { file: 'LNGS_correct.mp3' },// answer is correct
    wrong: { file: 'LNGS_notcorrect.mp3' }, // answer is wrong
    pickNumber: { file: 'LNGS_pickaNumber.mp3' },// pick a number sound
    priceSelect: { file: 'LNGS_priceSelection.mp3' },// Pick your prize
    randomSelect: { file: 'LNGS_randomSelection.mp3' },// spinning wheel sound
    sound1k: { file: 'LNGS_1k.mp3' },// NGN1000 sound
    sound2k: { file: 'LNGS_2k.mp3' },// NGN2000 sound
    sound5k: { file: 'LNGS_5k.mp3' },// NGN5000 sound
    sound10k: { file: 'LNGS_10k.mp3' },// NGN10000 sound
  };

  setMute(mute: boolean): void {
    this.isMuted = mute;

    if (mute) {
      this.bgAudio?.pause();
      this.effectAudio?.pause();
    } else {
      this.bgAudio?.play().catch((err) => this.handlePlayError(err));
      this.effectAudio?.play().catch((err) => this.handlePlayError(err));
    }
  }

  toggleMute(): void {
    this.setMute(!this.isMuted);
  }

  isSoundMuted(): boolean {
    return this.isMuted;
  }

  /** 🔊 Start background loop, default volume = 0.05 */
  playBackgroundMusic(key: string, volume: number = 1.0): void {
    const config = this.soundMap[key];
    if (!config || !config.loop) return;

    if (this.bgAudio) {
      this.bgAudio.pause();
    }

    const audio = new Audio(`${this.basePath}${config.file}`);
    audio.loop = true;
    const isEffectPlaying = this.effectAudio && !this.effectAudio.paused;
    audio.volume = isEffectPlaying ? 0.3 : volume;
    this.bgAudio = audio;
    // this.rememberBackgroundMusic(key, volume);

    if (!this.isMuted) {
      audio.play().catch((err) => this.handlePlayError(err));
    }
  }

  /** 🔊 Play sound effect, lower bg volume during playback */
  play(key: string): void {
    const config = this.soundMap[key];
    if (!config) {
      console.warn(`Sound key "${key}" not found.`);
      return;
    }

    const { file, loop = false } = config;

    // If same effect is playing, ignore
    if (
      this.currentEffectKey === key &&
      this.effectAudio &&
      !this.effectAudio.paused
    ) {
      return;
    }

    // Stop current effect
    this.effectAudio?.pause();
    this.effectAudio = undefined;

    const effect = new Audio(`${this.basePath}${file}`);
    effect.loop = loop;
    effect.volume = 1.0;
    this.effectAudio = effect;
    this.currentEffectKey = key;

    // 🔉 Duck background music while effect plays
    this.duckBackground();

    effect.onended = () => {
      this.restoreBackgroundVolume();
    };

    if (!this.isMuted) {
      effect.play().catch((err) => this.handlePlayError(err));
    }
  }

  pauseAudio(): void {
    this.effectAudio?.pause();
    this.bgAudio?.pause();
  }

  stopEffect(): void {
    if (this.effectAudio) {
      this.effectAudio.pause();
      this.effectAudio.currentTime = 0;
      this.effectAudio = undefined;
      this.currentEffectKey = undefined;
      this.restoreBackgroundVolume();
    }
  }

  stopAllAudio(): void {
    this.effectAudio?.pause();
    this.effectAudio = undefined;

    this.bgAudio?.pause();
    this.bgAudio = undefined;

    this.currentEffectKey = undefined;
  }

  private duckBackground(): void {
    if (this.bgAudio) {
      this.bgAudio.volume = 0.3; // 👈 duck to lower volume
    }
  }

  private restoreBackgroundVolume(): void {
    if (this.bgAudio) {
      this.bgAudio.volume = 1.0; // 👈 restore normal volume
    }
  }

  private handlePlayError(err: any): void {
    console.warn('Sound play error:', err);
  }

  resumeLastBackgroundMusic(): void {
    const key = localStorage.getItem('lastBgMusicKey');
    const volumeStr = localStorage.getItem('lastBgMusicVolume');
    const volume = volumeStr ? parseFloat(volumeStr) : 1.0;

    if (key) {
      this.playBackgroundMusic(key, volume);
    }
  }

  rememberBackgroundMusic(key: string, volume: number): void {
    localStorage.setItem('lastBgMusicKey', key);
    localStorage.setItem('lastBgMusicVolume', volume.toString());
  }
}
