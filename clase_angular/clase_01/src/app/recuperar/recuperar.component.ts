import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recuperar',
  templateUrl: './recuperar.component.html',
  styleUrls: ['./recuperar.component.css']
})
export class RecuperarComponent {
  usuarios = JSON.parse(localStorage.getItem("listaUsuarios") || "[]")
  usuario: String = '';
  password: String = '';
  password2: String = '';


  comprobarUsuarioExistente(){
    for (let i = 0; i < this.usuarios.length; i++) {
      if (this.usuarios[i].usuario === this.usuario  && this.usuarios[i].password === this.password) {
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
  if (this.comprobarUsuarioExistente()) {
    alert('Crendeciales Correctas')
    this.router.navigate(['dashboard']);
  }else{
    alert('Credenciales Incorrectas')
  }
}
}
