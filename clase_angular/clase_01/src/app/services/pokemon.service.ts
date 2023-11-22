import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {

  baseUrl = "https://pokeapi.co/api/v2/"

  constructor() { }
}
