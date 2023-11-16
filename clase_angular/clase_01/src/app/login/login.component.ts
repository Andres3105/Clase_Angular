import { Component } from '@angular/core';
import { Router } from '@angular/router';

if (!localStorage.getItem("listaUsuarios")) {
  localStorage.setItem("listaUsuarios", JSON.stringify([{
    usuario: "edwin@gmail.com",
    password : "123"
  }])
  )
}

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})

export class LoginComponent {
  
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
