import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { email } from '@angular/forms/signals';
import { ILogin } from '../interfaces/login.interfaz';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loading = false;
  errorMsg = '';
  form: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    contrasenia: new FormControl('', [Validators.required])
  });

  constructor(private fb: FormBuilder, private loginServicio: AuthService, private rutas: Router) {
  }

  /*grabar() {
    this.errorMsg = '';
    this.loading = true;
    const usuario: ILogin = this.form.getRawValue()

    this.loginServicio.login(usuario).subscribe(
      dato => {
        console.log(dato)
      }
    )
  }*/

  grabar() {
    this.errorMsg = '';
    this.loading = true;

    const usuario: ILogin = this.form.getRawValue();

    this.loginServicio.login(usuario).subscribe({
      next: (dato) => {
        console.log(dato);

        // Guardamos en localStorage
        localStorage.setItem("user", dato.nombre);
        localStorage.setItem("email", dato.email);
        localStorage.setItem("id", dato.id);

        this.loading = false;

        // Redirigir después de login
        this.rutas.navigate(['/alumnos']);
      },
      error: (err) => {
        this.errorMsg = "Usuario o contraseña incorrectos";
        this.loading = false;
      }
    });
  }


}
