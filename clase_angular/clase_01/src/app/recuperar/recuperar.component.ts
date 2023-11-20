import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recuperar',
  templateUrl: './recuperar.component.html',
  styleUrls: ['./recuperar.component.css']
})
export class RecuperarComponent {
  usuarios: any[] = JSON.parse(localStorage.getItem("listaUsuarios") || "[]");
  usuario: string = '';
  nuevaPassword: string = '';
  password2: string = '';
  
  cambiarContraseña() {
    const usuarioIndex = this.usuarios.findIndex((usr: any) => usr.usuario === this.usuario);
    if (usuarioIndex !== -1) {
      this.usuarios[usuarioIndex].password = this.nuevaPassword;
      localStorage.setItem("listaUsuarios", JSON.stringify(this.usuarios));
      return true;
    }
    return false;
  }

  constructor(private router: Router) {}

  OnSubmit() {
    console.log('Usuarios:', this.usuarios);
    console.log('Correo:', this.usuario); 
    console.log('Usuarios:', this.usuarios.map(usr => usr.usuario));
    if (this.nuevaPassword === this.password2) {
      if (this.cambiarContraseña()) {
        alert('Contraseña cambiada exitosamente');
        this.router.navigate(['login']);
      } else {
        alert('No se encontró el correo electrónico');
      }
    } else {
      alert('Las nuevas contraseñas no coinciden');
    }
  }
}