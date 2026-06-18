import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class QrServ {
  private apiUrl = 'https://api.qrserver.com/v1/create-qr-code/';

  constructor(private http: HttpClient) { }

  generarCodigoQR(texto: string): Observable<Blob> {
    const url = `${this.apiUrl}?size=300x300&data=${encodeURIComponent(texto)}`;
    return this.http.get(url, { responseType: 'blob' });
  }
}