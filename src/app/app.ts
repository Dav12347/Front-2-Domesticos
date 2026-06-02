import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  constructor(private router: Router) {}

  listar() {
    this.router.navigate(['listar']);
  }

  guardar() {
    this.router.navigate(['guardar']);
  }

  eliminar() {
    this.router.navigate(['eliminar']);
  }

  buscar() {
    this.router.navigate(['buscar']);
  }

  editar() {
    this.router.navigate(['editar']);
  }
}