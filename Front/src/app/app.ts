import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Store } from '@ngxs/store';
import { Logout } from './store/auth/auth.action';
import { AuthState } from './store/auth/auth.state';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  private store = inject(Store);
  private router = inject(Router);

  sidebarOpen = signal(false);
  readonly currentUser = this.store.selectSignal(AuthState.user);
  readonly username = this.store.selectSignal(AuthState.username);
  readonly isAuthenticated = this.store.selectSignal(AuthState.isAuthenticated);

  toggleSidebar(): void {
    this.sidebarOpen.update((open) => !open);
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
  }

  onLogout(): void {
    this.store.dispatch(new Logout());
    this.closeSidebar();
    this.router.navigate(['/login']);
  }
}
