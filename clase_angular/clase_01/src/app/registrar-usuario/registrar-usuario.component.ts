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

  comprobarUsuarioExistente(){
    for (let i = 0; i < this.usuarios.length; i++) {
      if (this.usuarios[i].usuario === this.usuario  && this.usuarios[i].password === this.password) {
        return true
      }
    }
    return false
  }

  agregarUsuario(): Boolean{
    for (let i = 0; i < this.usuarios.length; i++) {
      if (this.usuarios[i].usuario === this.usuario  && this.usuarios[i].password === this.password){
        return true
      }
    }
    return false
  }

 constructor(private router:Router){
 }
 ngOnInit(): void{
 }

OnSubmit(){
  if (!this.comprobarUsuarioExistente()) {
    alert('Usuario Registrado')
    this.router.navigate(['login']);
  }else{
    alert('Usuario No Registrado')
  }
 }
}
