import { Component, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { PokemonService } from 'src/app/services/pokemon.service';
import { forkJoin } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-poke-table',
  templateUrl: './poke-table.component.html',
  styleUrls: ['./poke-table.component.css']
})
export class PokeTableComponent {
  displayedColumns: string[] = ['position', 'image', 'name'];
  dataSource = new MatTableDataSource<any>();
  allPokemonData: any[] = []; // Mantén una copia de todos los datos de Pokémon
  currentFilterType: string | null = null; // Mantén el tipo de filtro actual

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;

  constructor(private pokeService: PokemonService, private router: Router) {}

  ngOnInit(): void {
    this.getPokemons();
  }

  getPokemons() {
    const requests = [];
    for (let i = 1; i <= 150; i++) {
      requests.push(this.pokeService.getPokemons(i));
    }

    forkJoin(requests).subscribe(
      (responses: any[]) => {
        const pokemonData = responses.map((res, index) => ({          
          position: index + 1,
          image: res.sprites.front_default,
          name: res.name,
          types: res.types.map((typeInfo: any) => typeInfo.type.name.toLowerCase())
        }));
        this.allPokemonData = pokemonData;
        this.dataSource = new MatTableDataSource<any>(pokemonData);
        this.dataSource.paginator = this.paginator;
      },
      err => {
        console.log(err);
      }
    );
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value.toLowerCase();
    let filteredPokemon = this.allPokemonData;

    // Aplicar filtro por nombre si hay un valor de filtro actual
    if (filterValue) {
      filteredPokemon = filteredPokemon.filter(pokemon =>
        pokemon.name.toLowerCase().includes(filterValue)
      );
    } else if (this.currentFilterType) { // Si el filtro está vacío y hay un tipo seleccionado, aplicar el filtro por tipo
      filteredPokemon = filteredPokemon.filter(pokemon =>
        pokemon.types.includes(this.currentFilterType)
      );
    }
    this.dataSource = new MatTableDataSource<any>(filteredPokemon);
    this.dataSource.paginator = this.paginator;
    console.log('Pokémon encontrados:', filteredPokemon.length);
  }
  
  getRow(row: any) {
    console.log(row);
    this.router.navigateByUrl(`pokeDetail/${row.position}`);
  }

  filterByType(type: string) {
    console.log('Tipo seleccionado:', type);

    this.currentFilterType = type.toLowerCase(); // Guarda el tipo seleccionado

    const filteredPokemon = this.allPokemonData.filter(pokemon =>
      pokemon.types.includes(this.currentFilterType)
    );

    this.dataSource = new MatTableDataSource<any>(filteredPokemon);
    this.dataSource.paginator = this.paginator;
    console.log('Pokémon encontrados:', filteredPokemon.length);
  }

  resetFilter() {
    this.dataSource = new MatTableDataSource<any>(this.allPokemonData);
    this.dataSource.paginator = this.paginator;
    this.currentFilterType = null; // Restablecer el tipo de filtro actual
  }
}