import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RegistrarUsuarioComponent } from './registrar-usuario/registrar-usuario.component';
import { PaginaNoEncontradaComponent } from './pagina-no-encontrada/pagina-no-encontrada.component';

export const routes: Routes = [
    {
        path:'',
        component: LoginComponent
    },
    {
        path:'dashboard',
        component: DashboardComponent
    },
    {
        path: 'registrar',
        component: RegistrarUsuarioComponent
    },
    {
        path: 'pageNoFound',
        component: PaginaNoEncontradaComponent
    }
];
