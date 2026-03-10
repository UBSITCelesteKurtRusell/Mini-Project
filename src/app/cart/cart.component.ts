import { Component,inject} from '@angular/core';
import { favPokemonService } from '../favpokemon.service';
@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
 service = inject(favPokemonService);
}
