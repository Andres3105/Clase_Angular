import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registrar-usuario',
  templateUrl: './registrar-usuario.component.html',
  styleUrls: ['./registrar-usuario.component.css']
})
export class RegistrarUsuarioComponent {
  usuarios: { usuario: string; password: string }[] = [];
  usuario: string = '';
  password: string = '';

  constructor(private router: Router) {
    const storedUsuarios = localStorage.getItem('listaUsuarios');
    if (storedUsuarios) {
      this.usuarios = JSON.parse(storedUsuarios);
    }
  }

  OnSubmit() {
    if (this.usuario.trim() === '' || this.password.trim() === '') {
      alert('Por favor, completa todos los campos.');
      return; // Detener el proceso si algún campo está vacío
    }
  
    // Verificar si el usuario ya existe antes de agregarlo
    if (!this.usuarioExistente()) {
      this.usuarios.push({
        usuario: this.usuario,
        password: this.password
      });
  
      // Actualizar el almacenamiento local con la lista actualizada de usuarios
      localStorage.setItem('listaUsuarios', JSON.stringify(this.usuarios));

      alert('Usuario Registrado');
      this.router.navigate(['login']);
    } else {
      alert('Usuario ya existe');
    }
  }
  
  usuarioExistente(): boolean {
    // Verificar si el usuario ya existe en el array de usuarios
    return this.usuarios.some((user) => user.usuario === this.usuario);
  }  
}