import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Servidor } from '../../Servidor/servidor';
import Swal from 'sweetalert2';
import { Domesticos } from '../../Entidades/domesticos';

@Component({
  selector: 'app-guardar',
  imports: [FormsModule],
  templateUrl: './guardar.html',
  styleUrl: './guardar.css',
})
export class Guardar {

  constructor(
    private router: Router,
    private service: Servidor
  ) {}

  domestico: Domesticos = new Domesticos();

  guardar() {

    this.service.guardar(this.domestico).subscribe({

      next: (response: any) => {

        Swal.fire({
          title: 'GUARDADO',
          text: 'Doméstico guardado correctamente',
          icon: 'success',
          showConfirmButton: false,
          timer: 3000,
        });

        this.router.navigate(['listar']);

      },

      error: (error) => {

        Swal.fire({
          title: 'ERROR',
          text: JSON.stringify(error.error),
          icon: 'error',
        });

      },

      complete: () => {

        console.log('Petición guardar completada');

      }
    });

  }

  cancelar() {

    Swal.fire({
      title: 'Cancelado',
      text: 'Se ha cancelado el registro',
      icon: 'warning',
    });

    this.router.navigate(['listar']);

  }

}