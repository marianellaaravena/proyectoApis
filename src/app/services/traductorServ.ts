import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TraductorServ {
private apiUrl = 'https://deep-translate1.p.rapidapi.com/language/translate/v2';
  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'content-type': 'application/json',
      'x-rapidapi-key': 'ade53ce5a4msh5433f5662f3559cp1ba72djsn7b00c93718d7', 
      'x-rapidapi-host': 'deep-translate1.p.rapidapi.com'
    });
  }

  traducirTexto(textoIngles: string): Observable<any> {
    const body = {
      q: textoIngles,
      source: 'en',
      target: 'es'
    };
    return this.http.post<any>(this.apiUrl, body, { headers: this.getHeaders() });
  }
}