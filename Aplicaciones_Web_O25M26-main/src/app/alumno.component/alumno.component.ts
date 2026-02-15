import { Component, OnInit, signal } from '@angular/core';
import { AlumnoInterface } from '../interfaces/alumno.interface';
import { AlumnoService } from '../services/alumno.service';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-alumno.component',
  imports: [RouterLink, FormsModule],
  templateUrl: './alumno.component.html',
  styleUrl: './alumno.component.css',
})
export class AlumnoComponent implements OnInit {
  listaalumnos = signal<AlumnoInterface[]>([])

  constructor(private alumnoService: AlumnoService) { }

  ngOnInit(): void {
    this.cargalista()
  }

  cargalista() {
    this.alumnoService.todos().subscribe(lista => {
      this.listaalumnos.set(Array.isArray(lista) ? lista : [])
    })
  }

  eliminar(id: number) {
    if (confirm("¿Está seguro de eliminar este alumno?")) {
      this.alumnoService.eliminar(id).subscribe(() => {
        alert("Alumno eliminado correctamente");
        this.cargalista();
      });
    }
  }
}
