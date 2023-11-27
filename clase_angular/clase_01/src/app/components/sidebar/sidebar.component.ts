import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  @Output() typeSelected = new EventEmitter<string>();

  pokemonTypes: string[] = ['normal', 'fire', 'water', 'grass', 'electric', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'ghost', 'rock', 'dragon', 'fairy']; // Amplía la lista según los tipos disponibles

  constructor() {}

  selectType(type: string) {
    this.typeSelected.emit(type.toLowerCase()); // Envía el tipo en minúsculas
  }
}