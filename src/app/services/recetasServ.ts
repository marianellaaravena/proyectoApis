import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecetasServ {
private apiUrl = 'https://low-carb-recipes.p.rapidapi.com/search';
  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'x-rapidapi-key': 'ade53ce5a4msh5433f5662f3559cp1ba72djsn7b00c93718d7', 
      'x-rapidapi-host': 'low-carb-recipes.p.rapidapi.com'
    });
  }

  buscarRecetas(nombre: string): Observable<any> {
    const params = new HttpParams().set('name', nombre);
    return this.http.get<any>(this.apiUrl, { headers: this.getHeaders(), params: params });
  }
}