import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PeliculasService {

  private apiKey = 'ec74e274';

  constructor(private http: HttpClient) {}

 getPeliculas(nombre: string): Observable<any> {
  return this.http.get<any>(
    `https://www.omdbapi.com/?apikey=ec74e274&s=${nombre}`
  );
}
}



