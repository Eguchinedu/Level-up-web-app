import { Component } from '@angular/core';
import { StorageService } from '../../../core/services/storage.service';
import { Clipboard } from '@angular/cdk/clipboard';


@Component({
  selector: 'app-wrapper',
  templateUrl: './wrapper.component.html',
  styleUrl: './wrapper.component.css',
})
export class WrapperComponent {
  copySuccess = false;
  episodeId!: string | null;
  errorMsg!: string;

  constructor(
    private _storageService: StorageService,
    private clipboard: Clipboard
  ) {
    this.episodeId = this._storageService.getHostEpisodeId();
  }
  copyToClipboard() {
    if (this.episodeId) {
      const url = `https://level-up-web-app.web.app/player/join-quiz/${this.episodeId}`;
      this.clipboard.copy(url);
      this.copySuccess = true;

      setTimeout(() => {
        this.copySuccess = false;
      }, 3000);
    } else {
      this.errorMsg = 'No URL available to copy.';
    }
  }
}
