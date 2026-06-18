import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AutosServ {
  private apiUrl = 'https://car-specs.p.rapidapi.com/v2/cars';

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'x-rapidapi-key': 'ade53ce5a4msh5433f5662f3559cp1ba72djsn7b00c93718d7',
      'x-rapidapi-host': 'car-specs.p.rapidapi.com'
    });
  }

  getMakes(): Observable<any> {
    return this.http.get(`${this.apiUrl}/makes`, { headers: this.getHeaders() });
  }

 getModelsByMake(makeId: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/makes/${makeId}/models`, { headers: this.getHeaders() });
  }
}
