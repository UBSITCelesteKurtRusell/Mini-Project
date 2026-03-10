import { Component, inject } from '@angular/core';
import { favPokemonService } from '../favpokemon.service';

@Component({
  selector: 'app-johto',
  standalone: true,
  imports: [],
  templateUrl: './johto-region.component.html',
  styleUrl: './johto-region.component.css'
})
export class JohtoRegion{

  favpokemonService = inject(favPokemonService);

  trainers = this.favpokemonService.johto.asReadonly();

}