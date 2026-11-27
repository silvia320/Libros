import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Libro } from '../models/libros';
import { Lookup } from '../models/lookup';

@Injectable({ providedIn: 'root' })
export class LibroService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/api/libros`;

  list(filter?: Record<string, string | number>): Observable<Libro[]> {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filter ?? {})) { params = params.set(key, String(value)); }
    return this.http.get<Libro[]>(this.url, { params });
  }

  get(id: number): Observable<Libro> { return this.http.get<Libro>(`${this.url}/${id}`); }
  create(item: Libro): Observable<Libro> { return this.http.post<Libro>(this.url, item); }
  update(id: number, item: Libro): Observable<Libro> { return this.http.put<Libro>(`${this.url}/${id}`, item); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.url}/${id}`); }
  lookup(): Observable<Lookup[]> { return this.http.get<Lookup[]>(`${this.url}/lookup`); }
}