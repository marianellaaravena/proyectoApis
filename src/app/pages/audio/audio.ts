import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-audio',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './audio.html',
  styleUrls: ['./audio.css']
})
export class Audio implements OnInit {
  textoUsuario: string = 'Hola, este es un texto de prueba usando la API nativa del navegador.';
  cargando: boolean = false;
  reproduciendo: boolean = false;
  
  listaVoces: SpeechSynthesisVoice[] = [];
  vozSeleccionadaName: string = '';

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.cargarVoces();
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = () => {
        this.cargarVoces();
      };
    }
  }

  cargarVoces(): void {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      const todasLasVoces = window.speechSynthesis.getVoices();
      this.listaVoces = todasLasVoces.filter(voz => 
        voz.lang.startsWith('es') || voz.lang.startsWith('en')
      );

      if (this.listaVoces.length > 0 && !this.vozSeleccionadaName) {
        const vozEspañol = this.listaVoces.find(v => v.lang.startsWith('es'));
        this.vozSeleccionadaName = vozEspañol ? vozEspañol.name : this.listaVoces[0].name;
      }
      this.cdr.detectChanges();
    }
  }

  procesarTexto(): void {
    if (!this.textoUsuario.trim() || !window.speechSynthesis) return;

    window.speechSynthesis.cancel();

    this.cargando = true;
    this.cdr.detectChanges();

    const utterance = new SpeechSynthesisUtterance(this.textoUsuario);
    
    const vozElegida = this.listaVoces.find(v => v.name === this.vozSeleccionadaName);
    if (vozElegida) {
      utterance.voice = vozElegida;
    }

    utterance.onstart = () => {
      this.cargando = false;
      this.reproduciendo = true;
      this.cdr.detectChanges();
    };

    utterance.onend = () => {
      this.reproduciendo = false;
      this.cdr.detectChanges();
    };

    utterance.onerror = () => {
      this.cargando = false;
      this.reproduciendo = false;
      this.cdr.detectChanges();
    };

    window.speechSynthesis.speak(utterance);
  }

  detenerAudio(): void {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      this.reproduciendo = false;
      this.cdr.detectChanges();
    }
  }
}