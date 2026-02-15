import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ClienteService } from '../services/cliente.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cliente',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './cliente.html',
  styleUrl: './cliente.css'
})
export class Cliente implements OnInit {

  listaclientes = signal<any[]>([]);

  constructor(private readonly clienteService: ClienteService) { }

  ngOnInit(): void {
    this.cargarlista();
  }

  // Cargar lista de clientes
  cargarlista() {
    this.clienteService.todos().subscribe(
      lista => {
        console.table(lista);
        this.listaclientes.set(Array.isArray(lista) ? lista : []);
      },
      error => console.error('Error al cargar clientes:', error)
    );
  }

  // Obtener un cliente (no se usa ahora)
  uno(idcliente: number) {
    this.clienteService.uno(idcliente).subscribe(
      cliente => {
        // Aquí podrías enviar el cliente al componente NuevoCliente si quieres precargar
      },
      error => console.error('Error al obtener cliente:', error)
    );
  }

  // Eliminar cliente
  eliminar(id: number) {
    if (!confirm('¿Está seguro que desea eliminar este cliente?')) return;

    this.clienteService.eliminar(id).subscribe(
      () => {
        alert('Cliente eliminado con éxito');
        this.cargarlista();
      },
      error => {
        console.error('Error al eliminar cliente:', error);
        alert('Ocurrió un error al eliminar el cliente.');
      }
    );
  }
}
