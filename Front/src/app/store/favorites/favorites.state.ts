import { Injectable, inject } from '@angular/core';
import { Action, Selector, State, StateContext } from '@ngxs/store';
import { Pollution } from '../../models/pollution.model';
import { ToastService } from '../../services/toast';
import {
  AddFavorite,
  ClearFavorites,
  RemoveFavorite,
  ToggleFavorite
} from './favorites.actions';

export interface FavoritesStateModel {
  items: Pollution[];
}

@State<FavoritesStateModel>({
  name: 'favorites',
  defaults: {
    items: []
  }
})

@Injectable()
export class FavoritesState {
  private toast = inject(ToastService);

  @Selector()
  static getFavorites(state: FavoritesStateModel): Pollution[] {
    return state.items;
  }

  @Selector()
  static countFavorites(state: FavoritesStateModel): number {
    return state.items.length;
  }

  @Selector()
  static isFavorite(state: FavoritesStateModel) {
    return (id: number | string | undefined): boolean =>
      id !== undefined && state.items.some((p) => p.id === id);
  }

  @Action(AddFavorite)
  add(ctx: StateContext<FavoritesStateModel>, action: AddFavorite): void {
    const state = ctx.getState();
    const exists = state.items.some((p) => p.id === action.payload.id);

    if (!exists) {
      ctx.patchState({
        items: [...state.items, action.payload]
      });
      this.toast.show(`« ${action.payload.titre} » ajouté aux favoris ★`);
    }
  }

  @Action(RemoveFavorite)
  remove(ctx: StateContext<FavoritesStateModel>, action: RemoveFavorite): void {
    const state = ctx.getState();
    ctx.patchState({
      items: state.items.filter((p) => p.id !== action.payloadId)
    });
    this.toast.show('Pollution retirée des favoris');
  }

  @Action(ClearFavorites)
  clear(ctx: StateContext<FavoritesStateModel>): void {
    ctx.patchState({
      items: []
    });
    this.toast.show('Tous les favoris ont été vidés');
  }

  @Action(ToggleFavorite)
  toggle(ctx: StateContext<FavoritesStateModel>, action: ToggleFavorite): void {
    const state = ctx.getState();
    const exists = state.items.some((p) => p.id === action.payload.id);

    if (exists) {
      ctx.patchState({
        items: state.items.filter((p) => p.id !== action.payload.id)
      });
      this.toast.show(`« ${action.payload.titre} » retiré des favoris`);
    } else {
      ctx.patchState({
        items: [...state.items, action.payload]
      });
      this.toast.show(`« ${action.payload.titre} » ajouté aux favoris ★`);
    }
  }
}
