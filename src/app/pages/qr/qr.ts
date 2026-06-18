import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QrServ } from '../../services/qrServ';

@Component({
  selector: 'app-qr',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './qr.html',
  styleUrls: ['./qr.css']
})
export class Qr{
  textoOUrl: string = 'https://github.com'; 
  qrBase64: string | null = null; 
  cargando: boolean = false;

  constructor(
    private qrService: QrServ,
    private cdr: ChangeDetectorRef
  ) {}

  procesarQR(): void {
    if (!this.textoOUrl.trim()) return;

    this.cargando = true;
    this.qrBase64 = null;
    this.cdr.detectChanges(); 

    this.qrService.generarCodigoQR(this.textoOUrl).subscribe({
      next: (blob) => {
        const lector = new FileReader();
        
        lector.onloadend = () => {
          this.qrBase64 = lector.result as string;
          this.cargando = false;
          setTimeout(() => {
            this.cdr.detectChanges();
          }, 0);
        };

        lector.readAsDataURL(blob);
      },
      error: (err) => {
        console.error('Error al generar el QR:', err);
        this.cargando = false;
        this.cdr.detectChanges();
        alert('Ocurrió un error al procesar el código QR.');
      }
    });
  }
}