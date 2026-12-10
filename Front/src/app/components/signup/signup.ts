import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { AuthService } from '../../services/auth';
import { SignUpPayload, User } from '../../models/user';
import { AuthState } from '../../store/auth/auth.state';

@Component({
  selector: 'app-signup',
  imports: [FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SignupComponent {
  private authService = inject(AuthService);
  private store = inject(Store);

  readonly isAuthenticated = this.store.selectSignal(AuthState.isAuthenticated);

  users = signal<User[]>([]);
  isLoading = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  formData: SignUpPayload = {
    username: '',
    email: '',
    password: ''
  };
  confirmPassword = '';

  get passwordsMismatch(): boolean {
    return this.confirmPassword.length > 0 && this.formData.password !== this.confirmPassword;
  }

  constructor() {
    effect(() => {
      if (this.isAuthenticated()) {
        this.loadUsers();
      } else {
        this.users.set([]);
      }
    });
  }

  loadUsers(): void {
    if (!this.isAuthenticated()) {
      return;
    }

    this.authService.getUsers().subscribe({
      next: (data) => this.users.set(data),
      error: (err) => console.error('Erreur lors du chargement des utilisateurs :', err)
    });
  }

  onSubmit(form: NgForm): void {
    if (form.invalid || this.formData.password !== this.confirmPassword) {
      return;
    }

    this.isLoading.set(true);
    this.successMessage.set('');
    this.errorMessage.set('');

    this.authService.signUp(this.formData).subscribe({
      next: (createdUser) => {
        this.isLoading.set(false);
        this.successMessage.set(`Inscription réussie ! Bienvenue ${createdUser.username}.`);
        form.resetForm();
        this.confirmPassword = '';
        if (this.isAuthenticated()) {
          this.loadUsers();
        }
      },
      error: (error) => {
        this.isLoading.set(false);
        this.errorMessage.set(
          error?.error?.message || "Une erreur est survenue lors de l'inscription."
        );
        console.error('Erreur API :', error);
      }
    });
  }

  onDeleteUser(id: number | undefined): void {
    if (!this.isAuthenticated() || id === undefined) {
      return;
    }

    if (confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) {
      this.authService.deleteUser(id).subscribe({
        next: () => {
          this.users.update((list) => list.filter((u) => u.id !== id));
        },
        error: (err) => {
          console.error('Erreur lors de la suppression :', err);
          this.errorMessage.set('Impossible de supprimer cet utilisateur.');
        }
      });
    }
  }
}
