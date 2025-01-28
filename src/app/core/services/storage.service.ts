import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  constructor() {}

  private encrypt(txt: string): string {
    return CryptoJS.AES.encrypt(txt, environment.cryptoKey).toString();
  }
  private decrypt(txtToDecrypt: string) {
    return CryptoJS.AES.decrypt(txtToDecrypt, environment.cryptoKey).toString(
      CryptoJS.enc.Utf8
    );
  }

  getUserInfo(token: string) {
    if (token) {
      return JSON.parse(atob(token.split('.')[1]));
    }
  }

  storeTokenLocal(tokenValue: string): void {
    localStorage.setItem('accessToken', this.encrypt(tokenValue));
  }

  getTokenLocal(): string | null {
    let data = localStorage.getItem('accessToken');
    if (!data) return null;
    return this.decrypt(data);
  }

  removeTokenLocal() {
    localStorage.removeItem('accessToken');
  }

  storeEpisodeId(value: string): void {
    localStorage.setItem('episodeId', value);
  }
  removeEpisodeId() {
    localStorage.removeItem('episodeId');
  }

  getEpisodeId(): string | null {
    return localStorage.getItem('episodeId');
  }

  storeParticipantId(value: string): void {
    localStorage.setItem('participantId', value);
  }
  removeParticipantId() {
    localStorage.removeItem('participantId');
  }

  getParticipantId(): string | null {
    return localStorage.getItem('participantId');
  }
}
