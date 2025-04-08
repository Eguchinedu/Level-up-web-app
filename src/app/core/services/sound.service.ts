import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SoundService {
  private basePath = 'assets/sounds/';
  private isMuted = false;
  private currentAudio?: HTMLAudioElement;

  setMute(mute: boolean) {
    this.isMuted = mute;
    if (this.currentAudio) {
      this.currentAudio.pause();
    }
  }

  toggleMute() {
    this.setMute(!this.isMuted);
  }

  isSoundMuted(): boolean {
    return this.isMuted;
  }

  private playAudio(file: string, loop: boolean = false) {
    if (this.isMuted) return;

    const audio = new Audio(`${this.basePath}${file}`);
    audio.loop = loop;
    this.currentAudio = audio;
    audio.play().catch((err) => console.warn('Sound play error:', err));
  }

  playCorrectSound() {
    this.playAudio('correct.mp3');
  }

  playWrongSound() {
    this.playAudio('wrong.mp3');
  }

  playTimerSound() {
    this.playAudio('timer.mp3');
  }

  playGameStartSound() {
    this.playAudio('game-start.wav', true);
  }

  pauseAudio() {
    if (this.currentAudio) {
      this.currentAudio.pause();
    }
  }


  stopAudio() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
    }
  }
}
