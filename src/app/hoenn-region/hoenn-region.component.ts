import { Component, inject } from '@angular/core';
import { favPokemonService } from '../favpokemon.service';

@Component({
  selector: 'app-hoenn',
  standalone: true,
  imports: [],
  templateUrl: './hoenn-region.component.html',
  styleUrl: './hoenn-region.component.css'
})
export class HoennRegion {

  favpokemonService = inject(favPokemonService);

  trainers = this.favpokemonService.hoenn.asReadonly();

}