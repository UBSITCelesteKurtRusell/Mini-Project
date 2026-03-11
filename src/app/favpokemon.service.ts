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
    },
    {
      name: 'Squirtle',
      type: 'Water',
      item: 'Bitter Berry',
      description: 'Small reptilian Pokémon that resembles a light-blue turtle.'
    },
    {
      name: 'Charmander',
      type: 'Fire',
      item: 'Bitter Berry',
      description: 'Reptilian Pokémon with a primarily orange body and blue eyes.'
    },
    {
      name: 'Bulbasaur',
      type: 'Grass/Poison',
      item: 'Bitter Berry',
      description: ' Small, quadrupedal amphibian Pokémon that has blue-green skin with darker patches.'
    },
    {
      name: 'Ninetales',
      type: 'Fire',
      item: 'Rawst Berry',
      description: 'quadrupedal canine Pokémon covered in thick, luxurious golden-white fur. '
    }
    
  ]);

  johto = signal([
    {
      name: 'Totodile',
      type: 'Water',
      item: 'Mystic Water',
      description: 'A playful crocodile Pokemon.'
    },
        {
      name: 'Chikorita',
      type: 'Grass',
      item: 'Berry',
      description: 'It has a pale green body, a large head in proportion to the rest of its body, a pair of large eyes with red irises, and a stubby tail.'
    },
        {
      name: 'Metapod',
      type: 'Bug',
      item: 'Berry',
      description: ' insect Pokémon that resembles a green chrysalis.'
    },
        {
      name: 'Sandslash',
      type: 'Ground',
      item: 'Quick claw',
      description: ' Bipedal, ground-dwelling pholidote Pokémon.'
    },
        {
      name: 'Hoothoot',
      type: 'Flying',
      item: 'N/A',
      description: ' Avian Pokémon that resembles an owl with a round body.'
    },
        {
      name: 'Pidgeot',
      type: 'Flying',
      item: 'Bitter Berry',
      description: ' avian Pokémon with large wings, sharp talons, and a short, hooked beak. '
    }
  ]);

  hoenn = signal([
    {
      name: 'Treecko',
      type: 'Grass',
      item: 'Miracle Seed',
      description: 'A calm forest Pokemon.'
    },
        {
      name: 'Linoone',
      type: 'Normal',
      item: 'Pickup',
      description: 'Linoone is a fast, quadrupedal Normal-type Pokémon.'
    },
        {
      name: 'Wailmer',
      type: 'Water',
      item: 'Tanga Berry',
      description: 'It is known for its spherical, whale-like appearance.'
    },
        {
      name: 'Sharpedo',
      type: 'Water/Dark',
      item: 'DeepSeaTooth',
      description: 'Pokémon covered with tiny, sharp denticles'
    },
        {
      name: 'Voltorb',
      type: 'Electric',
      item: 'Berry',
      description: 'spherical Pokémon that resembles a buttonless Poké Ball with eyes.'
    },
        {
      name: 'Latios',
      type: 'Dragon/Psychic',
      item: 'Soul Dew',
      description: ' Pokémon with a birdlike body stylized after a plane.'
    },
        {
      name: 'Regice',
      type: 'Ice',
      item: 'N/A',
      description: ' blue Pokémon composed of solid Antarctic ice. '
    },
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
removeFromCart(index: number) {
  this.cart.update(c => c.filter((_, i) => i !== index));
}

}