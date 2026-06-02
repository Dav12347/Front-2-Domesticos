import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

import { Servidor } from '../../Servidor/servidor';
import { Domesticos } from '../../Entidades/domesticos';

@Component({
  selector: 'app-buscar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buscar.html',
  styleUrl: './buscar.css'
})
export class Buscar {

  idDomestico: number | null = null;

  domestico: Domesticos | null = null;

  constructor(private service: Servidor) {}

  buscar() {

    if (!this.idDomestico) {
      Swal.fire('Error', 'Ingresa un ID válido', 'error');
      return;
    }

    this.service.buscar(this.idDomestico).subscribe({

      next: (data: any) => {

  if (!data) {
    Swal.fire('Error', 'No se encontró el doméstico', 'error');
    this.domestico = null;
    return;
  }

  this.domestico = data;

  console.log('DATA RECIBIDA:', data);

  Swal.fire('Éxito', 'Registro encontrado', 'success');
}
    });

  }

}