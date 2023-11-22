import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegistrarUsuarioComponent } from './registrar-usuario/registrar-usuario.component';
import { RecuperarComponent } from './recuperar/recuperar.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { PokeDetailComponent } from './components/poke-detail/poke-detail.component';
import { PokeTableComponent } from './components/poke-table/poke-table.component';

const routes: Routes = [
  {path: "", component: LoginComponent},
  {path: "registrar", component: RegistrarUsuarioComponent},
  {path: "recuperar", component: RecuperarComponent},
  {path: "dashboard", component: DashboardComponent},
  {path: "home", component: PokeTableComponent},
  {path: "pokeDetail/:id", component: PokeDetailComponent},
  {path: "", pathMatch:"full", redirectTo: "home"},
  {path: "**", pathMatch:"full", redirectTo: "home"}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
