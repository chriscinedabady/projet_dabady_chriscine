import { ChangeDetectionStrategy, Component, inject, input, numberAttribute } from '@angular/core';
import { DatePipe } from '@angular/common';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { PollutionService } from '../../services/pollution';
import { Pollution } from '../../models/pollution.model';
import { PollutionLevelPipe } from '../../pipes/pollution-level-pipe';
import { HighlightPollution } from '../../directives/highlight-pollution';
import { ToggleFavorite } from '../../store/favorites/favorites.actions';
import { FavoritesState } from '../../store/favorites/favorites.state';

@Component({
  selector: 'app-pollution-detail',
  imports: [RouterLink, DatePipe, PollutionLevelPipe, HighlightPollution],
  templateUrl: './pollution-detail.html',
  styleUrl: './pollution-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PollutionDetailComponent {
  private pollutionService = inject(PollutionService);
  private store = inject(Store);

  private isFavoriteFn = this.store.selectSignal(FavoritesState.isFavorite);

  readonly id = input.required<number, string | number>({ transform: numberAttribute });

  readonly pollutionResource = rxResource({
    params: () => this.id(),
    stream: ({ params: id }) => this.pollutionService.getPollutionById(id)
  });

  isFavorite(id: number | undefined): boolean {
    return this.isFavoriteFn()(id);
  }

  onToggleFavorite(pollution: Pollution): void {
    this.store.dispatch(new ToggleFavorite(pollution));
  }
}