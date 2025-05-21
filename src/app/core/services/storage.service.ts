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

  setPlayerRole(value: 'host' | 'player'): void {
    localStorage.setItem('role', value);
  }
  removePlayerRole() {
    localStorage.removeItem('role');
  }

  getPlayerRole(): 'host' | 'player' | null {
    const role = localStorage.getItem('role');
    return role === 'host' || role === 'player' ? role : null;
  }

  storeHostEpisodeId(value: string): void {
    localStorage.setItem('hostEpisodeId', value);
  }
  removeHostEpisodeId() {
    localStorage.removeItem('hostEpisodeId');
  }

  getHostEpisodeId(): string | null {
    return localStorage.getItem('hostEpisodeId');
  }
  storePlayerEpisodeId(value: string): void {
    localStorage.setItem('playerEpisodeId', value);
  }
  removePlayerEpisodeId() {
    localStorage.removeItem('playerEpisodeId');
  }

  getPlayerEpisodeId(): string | null {
    return localStorage.getItem('playerEpisodeId');
  }

  storeSoundPlayedKey(key: string, value: string): void {
    localStorage.setItem(key, value);
  }
  removeSoundPlayedKey(key: string) {
    localStorage.removeItem(key);
  }

  getSoundPlayedKey(key: string): string | null {
    return localStorage.getItem(key);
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

  isLoggedIn() {
    const token = this.getTokenLocal();
    return token ? true : false;
  }

  clearStorage() {
    localStorage.clear();
  }
}
