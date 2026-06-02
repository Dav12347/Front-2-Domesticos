import { Component } from '@angular/core';
import { Servidor } from '../../Servidor/servidor';
import Swal from 'sweetalert2';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-eliminar',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './eliminar.html',
  styleUrl: './eliminar.css'
})
export class Eliminar {

  idDomestico: number | null = null;

  constructor(private service: Servidor) {}

  eliminar() {

    if (!this.idDomestico) {
      Swal.fire('Error', 'Ingresa un ID válido', 'error');
      return;
    }

    this.service.eliminar(this.idDomestico).subscribe({
      next: () => {
        Swal.fire('Eliminado', 'Registro eliminado correctamente', 'success');
        this.idDomestico = null;
      },
      error: () => {
        Swal.fire('Error', 'No se pudo eliminar el registro', 'error');
      }
    });

  }
}