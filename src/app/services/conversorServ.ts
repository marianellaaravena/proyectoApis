import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ConversorServ{
  private apiUrl = 'https://open.er-api.com/v6/latest/USD';

  constructor(private http: HttpClient) { }

  ObtenerTasasCambio(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
}