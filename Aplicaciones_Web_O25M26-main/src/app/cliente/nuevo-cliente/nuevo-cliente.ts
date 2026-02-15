import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Route, Router, RouterLink } from '@angular/router';
import { ClienteService } from '../../services/cliente.service';


@Component({
  selector: 'app-nuevo-cliente',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './nuevo-cliente.html',
  styleUrl: './nuevo-cliente.css',
})
export class NuevoCliente {

  titulo = false;
  idcliente = 0;

  frmCliente: FormGroup = new FormGroup({
    id: new FormControl<number | null>(null),
    nombres: new FormControl('', [Validators.required, Validators.maxLength(100)]),
    direccion: new FormControl('', [Validators.required, Validators.maxLength(100)]),
    telefono: new FormControl('', [Validators.required, Validators.maxLength(100)]),
    email: new FormControl('', [Validators.required, Validators.maxLength(100), Validators.email]),
  });
  constructor(private _clienteServicio: ClienteService, private rutas: Router,
    private parametros: ActivatedRoute) {

    this.parametros.paramMap.subscribe(
      valores => {
        const id = Number(valores.get("id"));
        if (id > 0) {
          this.titulo = true
          this._clienteServicio.uno(id).subscribe(
            cliente => {
              this.idcliente = cliente.id
              this.frmCliente.patchValue({
                id: cliente.id,
                nombres: cliente.nombres,
                direccion: cliente.direccion,
                telefono: cliente.telefono,
                email: cliente.email
              })
            }
          );
        }
      }
    )

  }


  guardar() {
    const datosCliente = this.frmCliente.getRawValue();

    const clienteModel = {
      id: datosCliente.id ?? 0,             // mantener id
      Nombres: datosCliente.nombres.trim(), // MAYÚSCULAS exactas
      Direccion: datosCliente.direccion.trim(),
      Telefono: datosCliente.telefono.trim(),
      Email: datosCliente.email.trim(),
    };

    console.log(clienteModel); // <-- revisa que tenga las mayúsculas correctas

    if (this.titulo == true) {
      // Editar
      this._clienteServicio.editar(clienteModel).subscribe((response) => {
        console.log(response)
        alert("Se actualizó con éxito");
        this.rutas.navigate(["/cliente"]);
      }, error => {
        console.error(error);
        alert("Error al actualizar");
      });
    } else {
      // Nuevo
      this._clienteServicio.nuevoCliente(clienteModel).subscribe((response) => {
        console.log(response)
        alert("Se guardó con éxito");
        this.rutas.navigate(["/cliente"]);
      }, error => {
        console.error(error);
        alert("Error al guardar");
      });
    }
  }




}
