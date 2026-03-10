import { Component, inject } from '@angular/core';
import { favPokemonService } from '../favpokemon.service';

@Component({
  selector: 'app-kanto',
  standalone: true,
  imports: [],
  templateUrl: './kanto-region.component.html',
  styleUrl: './kanto-region.component.css'
})
export class KantoRegion {

  favpokemonService = inject(favPokemonService);

  trainers = this.favpokemonService.kanto.asReadonly();

}