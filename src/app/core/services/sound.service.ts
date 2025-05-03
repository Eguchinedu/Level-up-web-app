import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root',
})
export class SoundService {
  private basePath = 'assets/sounds/';
  private isMuted = false;

  private activeEffectAudio?: HTMLAudioElement;
  private currentKey?: string; // Track which sound is active

  private soundMap: Record<string, { file: string; loop?: boolean }> = {
    gameStart: { file: 'game-start.wav', loop: true },
    introMessage: { file: 'LNGS_v2.mp3', loop: true },
    outroMessage: { file: 'LNGS_outroMessage.mp3', loop: true },
    congratulations: { file: 'LNGS_congratulations.mp3', loop: true },
    fiveBelow: { file: 'LNGS_fivebelow.mp3'},
    fiveFive: { file: 'LNGS_fivefive.mp3'},

    correct: { file: 'LNGS_correct.mp3' },
    wrong: { file: 'LNGS_notcorrect.mp3' },
    pickNumber: { file: 'LNGS_pickaNumber.mp3' },
    priceSelect: { file: 'LNGS_priceSelection.mp3' },
    randomSelect: { file: 'LNGS_randomSelection.mp3' },
    sound1k: { file: 'LNGS_1k.mp3' },
    sound2k: { file: 'LNGS_2k.mp3' },
    sound5k: { file: 'LNGS_5k.mp3' },
    sound10k: { file: 'LNGS_10k.mp3' },
  };

  setMute(mute: boolean): void {
    this.isMuted = mute;

    if (mute) {
      this.activeEffectAudio?.pause();
    } else {
      this.activeEffectAudio?.play().catch((err) => this.handlePlayError(err));
    }
  }

  toggleMute(): void {
    this.setMute(!this.isMuted);
  }

  isSoundMuted(): boolean {
    return this.isMuted;
  }

  play(key: string): void {
    const config = this.soundMap[key];
    if (!config) {
      console.warn(`Sound key "${key}" not found.`);
      return;
    }

    const { file, loop = false } = config;

    // Avoid stopping/starting the same sound again
    if (
      this.currentKey === key &&
      this.activeEffectAudio &&
      !this.activeEffectAudio.paused
    ) {
      return;
    }

    this.stopAllAudio();

    const audio = new Audio(`${this.basePath}${file}`);
    audio.loop = loop;

    this.activeEffectAudio = audio;
    this.currentKey = key;

    if (!this.isMuted) {
      audio.play().catch((err) => this.handlePlayError(err));
    }
  }

  private handlePlayError(err: any): void {
    console.warn('Sound play error:', err);
  }

  pauseAudio(): void {
    this.activeEffectAudio?.pause();
  }

  stopAllAudio(): void {
    if (this.activeEffectAudio) {
      this.activeEffectAudio.pause();
      this.activeEffectAudio.currentTime = 0;
    }
    this.activeEffectAudio = undefined;
    this.currentKey = undefined;
  }
}
