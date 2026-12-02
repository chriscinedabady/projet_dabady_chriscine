import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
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
  private store = inject(Store);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  readonly returnUrl = input<string | undefined>();

  readonly isAuthenticated = this.store.selectSignal(AuthState.isAuthenticated);
  readonly username = this.store.selectSignal(AuthState.username);

  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    nom: ['', Validators.required]
  });

  get f() {
    return this.loginForm.controls;
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, nom } = this.loginForm.getRawValue();
    this.store.dispatch(new Login({ email, nom }));

    const target = this.returnUrl() || '/pollutions';
    this.router.navigateByUrl(target);
  }

  onLogout(): void {
    this.store.dispatch(new Logout());
  }
}
