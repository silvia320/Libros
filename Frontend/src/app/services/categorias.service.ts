import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Categoria } from '../models/categorias';
import { Lookup } from '../models/lookup';

@Injectable({ providedIn: 'root' })
export class CategoriaService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/api/categorias`;

  list(filter?: Record<string, string | number>): Observable<Categoria[]> {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filter ?? {})) { params = params.set(key, String(value)); }
    return this.http.get<Categoria[]>(this.url, { params });
  }

  get(id: number): Observable<Categoria> { return this.http.get<Categoria>(`${this.url}/${id}`); }
  create(item: Categoria): Observable<Categoria> { return this.http.post<Categoria>(this.url, item); }
  update(id: number, item: Categoria): Observable<Categoria> { return this.http.put<Categoria>(`${this.url}/${id}`, item); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.url}/${id}`); }
  lookup(): Observable<Lookup[]> { return this.http.get<Lookup[]>(`${this.url}/lookup`); }
}