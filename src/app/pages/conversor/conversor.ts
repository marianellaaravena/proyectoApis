import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConversorServ } from '../../services/conversorServ';

@Component({
  selector: 'app-conversor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './conversor.html',
  styleUrls: ['./conversor.css']
})
export class Conversor implements OnInit {
  montoIngresado: number = 100;
  monedaOrigen: string = 'USD';
  monedaDestino: string = 'ARS'; 
  
  resultadoCalculado: number = 0;
  tasasDeCambio: { [key: string]: number } = {};
  listaMonedas: string[] = [];
  cargando: boolean = false;

  constructor(
    private cambioService: ConversorServ,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarDatosDivisas();
  }

  cargarDatosDivisas(): void {
    this.cargando = true;
    this.cambioService.ObtenerTasasCambio().subscribe({
      next: (data) => {
        this.tasasDeCambio = data.rates;
        this.listaMonedas = Object.keys(data.rates);
        
        this.calcularConversion();
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al traer divisas:', err);
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  calcularConversion(): void {
    if (!this.montoIngresado || this.montoIngresado <= 0) {
      this.resultadoCalculado = 0;
      return;
    }

    const montoEnUSD = this.montoIngresado / this.tasasDeCambio[this.monedaOrigen];
    this.resultadoCalculado = montoEnUSD * this.tasasDeCambio[this.monedaDestino];
    
    this.cdr.detectChanges();
  }
}