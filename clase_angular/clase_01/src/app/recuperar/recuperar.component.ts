import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface Usuario {
  correo: string;
  password: string;
}

@Component({
  selector: 'app-recuperar',
  templateUrl: './recuperar.component.html',
  styleUrls: ['./recuperar.component.css']
})
export class RecuperarComponent {
  usuarios: Usuario[] = JSON.parse(localStorage.getItem("listaUsuarios") || "[]");
  correo: string = '';
  nuevaPassword: string = '';
  password2: string = '';

  cambiarContraseña() {
    const usuarioIndex = this.usuarios.findIndex((usuario: Usuario) => usuario.correo === this.correo);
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
    console.log('Correo:', this.correo); 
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