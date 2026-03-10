import { TestBed } from '@angular/core/testing';

import { FavpokemonService } from './favpokemon.service';

describe('FavpokemonService', () => {
  let service: FavpokemonService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FavpokemonService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
