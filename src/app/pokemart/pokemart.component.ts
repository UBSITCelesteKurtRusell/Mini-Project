import { Component, inject } from '@angular/core';
import { favPokemonService } from '../favpokemon.service';

@Component({
  selector: 'app-pokemart',
  standalone: true,
  templateUrl: './pokemart.component.html'
})
export class PokemartComponent {

  service = inject(favPokemonService);

}