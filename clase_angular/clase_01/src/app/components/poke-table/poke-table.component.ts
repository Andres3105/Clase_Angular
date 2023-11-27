
import { Component, ElementRef, ViewChild } from '@angular/core';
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
  pomemons = [];

  @ViewChild(MatPaginator, { static: true })
  paginator!: MatPaginator;
  filteredPokemonList: any;
  pokemonList: any;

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
          name: res.name
        }));
        this.dataSource = new MatTableDataSource<any>(pokemonData);
        this.dataSource.paginator = this.paginator;
      },
      err => {
        console.log(err);
      }
    );
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  getRow(row: any){
    console.log(row);
    this.router.navigateByUrl(`pokeDetail/${row.position}`);
  }
}