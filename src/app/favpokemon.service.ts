import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class favPokemonService {

  kanto = signal([
    {
      name: 'Pikachu',
      type: 'Electric',
      item: 'Light Ball',
      description: 'A fast electric mouse Pokemon.'
    },
    {
      name: 'Charizard',
      type: 'Fire/Flying',
      item: 'Charcoal',
      description: 'A powerful fire dragon.'
    }
  ]);

  johto = signal([
    {
      name: 'Totodile',
      type: 'Water',
      item: 'Mystic Water',
      description: 'A playful crocodile Pokemon.'
    }
  ]);

  hoenn = signal([
    {
      name: 'Treecko',
      type: 'Grass',
      item: 'Miracle Seed',
      description: 'A calm forest Pokemon.'
    }
  ]);

  pokemart = signal([
    {name:'Potion', price:300},
    {name:'Super Potion', price:700},
    {name:'Hyper Potion', price:1200},
    {name:'Revive', price:1500},
    {name:'Antidote', price:100},
    {name:'Burn Heal', price:250},
    {name:'Ice Heal', price:250},
    {name:'Paralyze Heal', price:200},
    {name:'Full Heal', price:600},
    {name:'Poke Ball', price:200}
  ]);

  cart = signal<any[]>([]);

addToCart(item: any){
  this.cart.set([...this.cart(), item]);
}

}