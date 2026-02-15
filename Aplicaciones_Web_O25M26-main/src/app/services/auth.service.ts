import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ILogin } from '../interfaces/login.interfaz';
import { Observable } from 'rxjs';
import { BehaviorSubject } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class AuthService {

  RUTA_API = "http://localhost:5050/api/usuarios"

  constructor(private http: HttpClient) { }

  /*login(login: any): Observable<any> {
    let dato: any = this.http.post<any>(this.RUTA_API + "/login", login)
    this.carga_variable(dato)
    return login
  }*/

  login(login: ILogin): Observable<any> {
    return this.http.post<any>(this.RUTA_API + "/login", login)
  }


  carga_variable(usuario: any) {
    console.log(usuario)
    localStorage.setItem("user", usuario.nombre)
    localStorage.setItem("email", usuario.email)
    localStorage.setItem("id", usuario.id)
  }

  logout() {
    localStorage.removeItem("user")
    localStorage.removeItem("email")
    localStorage.removeItem("id")
  }

  /*estaLogueado(): boolean {
    const id: string = (localStorage.getItem("id")) ?? ""
    if (parseInt(id) != 0) {
      return true
    } else {
      return false
    }
  }*/

  estaLogueado(): boolean {
    return localStorage.getItem("id") !== null;
  }

}
