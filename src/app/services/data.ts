import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, of, map, switchMap, catchError, throwError } from 'rxjs';
import { Digimon, DigimonResponse, DigimonDetail } from '../models/digimon.model';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private apiUrl = 'https://digi-api.com/api/v1/digimon';

  constructor(private http: HttpClient) {}

  // Trae la lista y completa el nivel de cada Digimon en paralelo
  getDigimons(): Observable<Digimon[]> {
    return this.http.get<DigimonResponse>(`${this.apiUrl}?pageSize=50`).pipe(
      switchMap((res) => {
        const lista = res.content || [];
        if (lista.length === 0) return of([]);
        // Petición de detalle por cada uno, en paralelo
        const peticiones = lista.map((d) =>
          this.http.get<DigimonDetail>(`${this.apiUrl}/${d.id}`).pipe(
            map((detalle) => ({
              ...d,
              level: detalle.levels[0]?.level || 'Desconocido',
            })),
            catchError(() => of({ ...d, level: 'Desconocido' }))
          )
        );
        return forkJoin(peticiones);
      }),
      catchError((error) => {
        console.error('Error al obtener la lista:', error);
        return throwError(() => error);
      })
    );
  }

  getDigimonById(id: number): Observable<DigimonDetail> {
    return this.http.get<DigimonDetail>(`${this.apiUrl}/${id}`).pipe(
      catchError((error) => {
        console.error('Error al obtener el detalle:', error);
        return throwError(() => error);
      })
    );
  }
}