import { Pollution } from '../../models/pollution.model';

export class AddFavorite {
  static readonly type = '[Favorites] Add';
  constructor(public payload: Pollution) {}
}

export class RemoveFavorite {
  static readonly type = '[Favorites] Remove';
  constructor(public payloadId: number | string) {}
}

export class ClearFavorites {
  static readonly type = '[Favorites] Clear';
}

export class ToggleFavorite {
  static readonly type = '[Favorites] Toggle';
  constructor(public payload: Pollution) {}
}
