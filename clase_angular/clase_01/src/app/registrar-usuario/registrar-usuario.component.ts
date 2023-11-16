import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registrar-usuario',
  templateUrl: './registrar-usuario.component.html',
  styleUrls: ['./registrar-usuario.component.css']
})
export class RegistrarUsuarioComponent {
  usuarios = JSON.parse(localStorage.getItem("listaUsuarios") || "[]")
  usuario: String = '';
  password: String = '';
  router: any;

  comprobarUsuarioExistente(){
    for (let i = 0; i < this.usuarios.length; i++) {
      if (this.usuarios[i].usuario === this.usuario  && this.usuarios[i].password === this.password) {
        return true
      }
    }
    return false
  }

  OnSubmit() {
    // Registrar el nuevo usuario
    this.usuarios.push({
      usuario: this.usuario,
      password: this.password
    });
  
    // Verificar si el usuario existe después del registro
    if (!this.agregarUsuario()) {
      alert('Usuario Registrado');
      this.router.navigate(['login']);
    } else {
      alert('Usuario ya existe');
    }
  }
  
  agregarUsuario(): Boolean {
    // Verificar si el usuario ya existe en el array de usuarios
    for (let i = 0; i < this.usuarios.length; i++) {
      if (this.usuarios[i].password === this.password) {
        return true;
      }
    }
  
    // Si el usuario no existe, se agrega al array de usuarios
    this.usuarios.push({
      usuario: this.usuario,
      password: this.password
    });
  
    return false;
  }
}
