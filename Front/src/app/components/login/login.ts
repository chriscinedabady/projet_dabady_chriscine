import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { AuthService } from '../../services/auth';
import { Login, Logout } from '../../store/auth/auth.action';
import { AuthState } from '../../store/auth/auth.state';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  private authService = inject(AuthService);
  private store = inject(Store);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  readonly returnUrl = input<string | undefined>();

  readonly isAuthenticated = this.store.selectSignal(AuthState.isAuthenticated);
  readonly username = this.store.selectSignal(AuthState.username);

  isLoading = signal(false);
  errorMessage = signal('');

  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  get f() {
    return this.loginForm.controls;
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    const { email, password } = this.loginForm.getRawValue();

    this.authService.login({ identifier: email, password }).subscribe({
      next: (user) => {
        this.isLoading.set(false);
        this.store.dispatch(new Login({ email: user.email, nom: user.username }));
        const target = this.returnUrl() || '/pollutions';
        this.router.navigateByUrl(target);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.errorMessage.set(
          err?.error?.message || 'Identifiant ou mot de passe incorrect.'
        );
      }
    });
  }

  onLogout(): void {
    this.authService.logout();
    this.store.dispatch(new Logout());
  }
}
