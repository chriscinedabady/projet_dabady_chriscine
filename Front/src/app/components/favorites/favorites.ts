import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { ClearFavorites, RemoveFavorite } from '../../store/favorites/favorites.actions';
import { FavoritesState } from '../../store/favorites/favorites.state';

@Component({
  selector: 'app-favorites',
  imports: [RouterLink, DatePipe],
  templateUrl: './favorites.html',
  styleUrl: './favorites.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class FavoritesComponent {
  private store = inject(Store);

  readonly favorites = this.store.selectSignal(FavoritesState.getFavorites);
  readonly favoritesCount = this.store.selectSignal(FavoritesState.countFavorites);

  onRemoveFavorite(id: number | undefined): void {
    if (id === undefined) return;
    this.store.dispatch(new RemoveFavorite(id));
  }

  onClearFavorites(): void {
    if (confirm('Voulez-vous vraiment vider tous vos favoris ?')) {
      this.store.dispatch(new ClearFavorites());
    }
  }
}
