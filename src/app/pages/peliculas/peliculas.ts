import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PeliculasService } from '../../services/peliculas';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-peliculas',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './peliculas.html',
  styleUrls: ['./peliculas.css']
})
export class Peliculas implements OnInit {

  listaPeliculas: any[] = [];
busqueda: string = 'batman';
loading: boolean = false;
  constructor(
    private peliculasService: PeliculasService,
    private cdr: ChangeDetectorRef
  ) {}

 ngOnInit(): void {
  this.buscarPeliculas();
}
buscarPeliculas(): void {
  console.log('Buscando:', this.busqueda);

  if (!this.busqueda.trim()) return;

  this.loading = true;

  this.peliculasService.getPeliculas(this.busqueda).subscribe({
    next: (data) => {
      console.log('Respuesta recibida:', data);
      this.listaPeliculas = data.Search || [];
      this.loading = false;
      console.log('Cantidad:', this.listaPeliculas.length);
      
      this.cdr.detectChanges();
    },
    error: (err) => {
      console.error('Error:', err);
      this.loading = false;
      
      this.cdr.detectChanges();
    }
  });
}
}