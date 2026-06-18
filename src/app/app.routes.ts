import { Routes } from '@angular/router';
import { Peliculas} from './pages/peliculas/peliculas';
import { Autos } from './pages/autos/autos';
import { Conversor } from './pages/conversor/conversor';
import { Audio } from './pages/audio/audio';
import { Qr } from './pages/qr/qr';
import { Recetas } from './pages/recetas/recetas';

export const routes: Routes = [
  { path: '', redirectTo: '/peliculas', pathMatch: 'full' },
  { path: 'peliculas', component: Peliculas },
  { path: 'autos', component: Autos },
  { path: 'conversor', component: Conversor},
  { path: 'audio' , component: Audio},
  { path: 'qr', component: Qr},
  { path: 'recetas', component: Recetas}
];