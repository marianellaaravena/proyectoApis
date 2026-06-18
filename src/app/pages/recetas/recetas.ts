import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RecetasServ } from '../../services/recetasServ';
import { TraductorServ } from '../../services/traductorServ';

@Component({
  selector: 'app-recetas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recetas.html',
  styleUrls: ['./recetas.css']
})
export class Recetas {
  terminoBusqueda: string = '';
  listaRecetas: any[] = [];
  loading: boolean = false;
  errorMensaje: string = '';

  constructor(
    private recetasService: RecetasServ,
    private cdr: ChangeDetectorRef,
   private traductorService: TraductorServ, 
  ) {}
  
  mostrarModal: boolean = false;
textoOriginal: string = '';
textoTraducido: string = '';
traduciendo: boolean = false;

  ejecutarBusqueda(): void {
    if (!this.terminoBusqueda.trim()) return;

    this.loading = true;
    this.errorMensaje = '';
    this.listaRecetas = [];
    this.cdr.detectChanges();

   this.recetasService.buscarRecetas(this.terminoBusqueda).subscribe({
      next: (data) => {
        console.log('Datos crudos de la API de recetas:', data); 
        
        if (Array.isArray(data)) {
          this.listaRecetas = data;
        } else if (data && data.recipes) {
          this.listaRecetas = data.recipes; 
        } else if (data && data.results) {
          this.listaRecetas = data.results;
        } else {
          this.listaRecetas = [];
        }

        this.loading = false;
        
        if (this.listaRecetas.length === 0) {
          this.errorMensaje = 'No se encontraron recetas con ese criterio.';
        }
        
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al traer recetas:', err);
        this.loading = false;
        this.errorMensaje = 'Error de conexión con el servidor de recetas.';
        this.cdr.detectChanges();
      }
    });
  }

  abrirTraduccion(descripcionIngles: string): void {
  if (!descripcionIngles) return;

  this.textoOriginal = descripcionIngles;
  this.textoTraducido = '';
  this.traduciendo = true;
  this.mostrarModal = true; 
  this.cdr.detectChanges();

  this.traductorService.traducirTexto(descripcionIngles).subscribe({
    next: (res) => {
      if (res && res.data && res.data.translations) {
        this.textoTraducido = res.data.translations.translatedText;
      } else {
        this.textoTraducido = 'No se pudo procesar la estructura de la traducción.';
      }
      this.traduciendo = false;
      this.cdr.detectChanges();
    },
    error: (err) => {
      console.error('Error al traducir:', err);
      this.textoTraducido = 'Ocurrió un error al intentar conectar con el servicio de traducción.';
      this.traduciendo = false;
      this.cdr.detectChanges();
    }
  });
}

cerrarModal(): void {
  this.mostrarModal = false;
}
}