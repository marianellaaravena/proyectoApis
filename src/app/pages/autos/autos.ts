import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AutosServ} from '../../services/autosServ';

@Component({
  selector: 'app-autos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './autos.html',
  styleUrls: ['./autos.css']
})
export class Autos implements OnInit {
  listaMarcas: any[] = [];
  listaModelos: any[] = [];
  marcaSeleccionada: string = '';
  cargandoModelos: boolean = false;

  constructor(
    private autosService: AutosServ,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.cargarMarcas();
  }

  cargarMarcas(): void {
    this.autosService.getMakes().subscribe({
      next: (res) => {
        this.listaMarcas = res.data || res || [];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al conectar con la API de marcas:', err);
      }
    });
  }

  seleccionarMarca(marca: any): void {
    this.marcaSeleccionada = marca.name;
    this.listaModelos = [];
    this.cargandoModelos = true;
    this.cdr.detectChanges();

    this.autosService.getModelsByMake(marca.id).subscribe({
      next: (res) => {
        this.listaModelos = res.data || res || [];
        this.cargandoModelos = false;
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        console.error('Error al traer modelos de la API:', err);
        this.cargandoModelos = false;
        this.cdr.detectChanges();
      }
    });
  }
}