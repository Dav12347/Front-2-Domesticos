import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Servidor {

  url = 'http://localhost:8001/domesticos';

  constructor(private http: HttpClient) { }

  guardar(domestico: any) {
    return this.http.post(
      this.url + '/guardar',
      domestico
    );
  }

  listar() {
    return this.http.get(
      this.url + '/listar'
    );
  }

  editar(domestico: any) {
    return this.http.put(
      this.url + '/editar',
      domestico
    );
  }

  eliminar(id: number) {
    return this.http.delete(
      this.url + '/eliminar/' + id
    );
  }

  buscar(id: number) {
    return this.http.get(
      this.url + '/buscar/' + id
    );
   }
  }
