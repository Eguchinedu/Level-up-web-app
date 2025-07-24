import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { StorageService } from '../../../core/services/storage.service';
import { SoundService } from '../../../core/services/sound.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginForm!: FormGroup;
  submitted: boolean = false;
  isLoading: boolean = false;
  errorMsg!: string;
  passwordVisible: boolean = false;


  // testing area

  
  // showEndShowConfirmModal: boolean = false;
  // showEndShowModal: boolean = false;

  // closeEndShowConfirmModal() {
  //   this.showEndShowConfirmModal = false;
  //   this.showEndShowModal = true;
  // }
  // logout() {
  //   this.showEndShowConfirmModal = false;
  //   this.showEndShowModal = false;
  //   this._authService.logout();
  // }

  // closeEndShowModal() {
  //   this.showEndShowModal = false;
  // }

  // testing area

  constructor(
    private fb: FormBuilder,
    private router: Router,

    private _authService: AuthService,
    private _storageService: StorageService,
    private _soundService: SoundService
  ) {
    this.loginForm = this.fb.group({
      email: [
        '',
        [
          Validators.required,
          Validators.pattern(
            /^(?![_.-])((?![_.-][_.-])[a-zA-Z\d_.-]){0,63}[a-zA-Z\d]@((?!-)((?!--)[a-zA-Z\d-]){0,63}[a-zA-Z\d]\.){1,2}([a-zA-Z]{2,14}\.)?[a-zA-Z]{2,14}$/
          ),
        ],
      ],
      password: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this._storageService.setPlayerRole('host');
  }

  togglePasswordVisibility() {
    this.passwordVisible = !this.passwordVisible;
  }

  submitForm() {
    this.submitted = true;
    if (this.loginForm.valid) {
      this.isLoading = true;
      const form = this.loginForm.value;
      this._authService.login(form).subscribe({
        next: (response) => {
          // this.user = this._storageService.getUserInfo(response.token);
          if (response.success === true) {
            this._storageService.storeTokenLocal(response.token);

            this.router.navigate(['/host/welcome']);
            this._soundService.playBackgroundMusic('gameStart');

            this.isLoading = false;
          } else {
            this.errorMsg = response.errorReason;
            this.isLoading = false;
          }
        },
        error: (error: Error) => {
          this.errorMsg = 'Failed to login';
          this.isLoading = false;
        },
      });
    } else {
      this.errorMsg = 'Form is Invalid';
      this.isLoading = false;
      return;
    }
  }
}
