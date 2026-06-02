import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterOutlet } from '@angular/router';
import { Servidor } from '../../Servidor/servidor';
import Swal from 'sweetalert2';
import { Domesticos } from '../../Entidades/domesticos';

@Component({
  selector: 'app-listar',
  imports: [FormsModule, CommonModule],
  templateUrl: './listar.html',
  styleUrl: './listar.css'
})
export class Listar {
  constructor(
    private router: Router,
    private service: Servidor
  ) {}

  domestico: Domesticos = new Domesticos();
  domesticos!: Domesticos[];

  ngOnInit(): void {
    this.listar();
  }

  listar() {

    this.service.listar().subscribe({
      next: (data: any) => {
        this.domesticos = data;
      },
      error: () => {
        Swal.fire({
          title: 'Oops',
          text: 'No se pudieron cargar los domésticos',
          icon: 'error',
          confirmButtonText: 'Aceptar',
        });
      },
      complete: () => {
        console.log('La petición de listar ha finalizado');
      }
    });
  }

  editar(domestico: Domesticos) {
    Swal.fire({
      title: 'Datos cargados',
      text: 'Los datos del doméstico se cargaron con éxito',
      icon: 'success',
      showConfirmButton: false,
      timer: 3000,
    }).then(() => {

      localStorage.setItem(
        'domestico_key',
        JSON.stringify(domestico)
      );
      this.router.navigate(['editar']);

    });

  }

  eliminar(domestico: Domesticos) {

    Swal.fire({
      title: 'Deseas eliminar el articulo',
      text: 'No se revierten cambios o las eliminaciones',
      icon: 'warning',
      showCancelButton: true,
      cancelButtonColor: '#e71919',
      confirmButtonColor: '#2fd345',
      confirmButtonText: 'si elimínar'
    }).then((resultado) => {

      if (resultado.isConfirmed) {
        this.service.eliminar(domestico.idDomestico).subscribe(() => {
          Swal.fire({
            title: 'Eliminado',
            text: 'El doméstico se eliminó correctamente',
            icon: 'success',
          });
          this.listar();
        });
      }
    });
  }
}