import { Routes } from '@angular/router';
import { Listar } from './Componentes/listar/listar';
import { Guardar } from './Componentes/guardar/guardar';
import { Buscar } from './Componentes/buscar/buscar';
import { Eliminar } from './Componentes/eliminar/eliminar';

export const routes: Routes = [

  {
    path: 'listar',
    component: Listar
  },

  {
    path: 'guardar',
    component: Guardar
  },

  {
    path: 'buscar',
    component: Buscar
  },

  {
    path: 'eliminar',
    component: Eliminar
  },

  {
    path: '',
    redirectTo: 'listar',
    pathMatch: 'full'
  }

];