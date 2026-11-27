import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Autor } from '../models/autores';
import { Lookup } from '../models/lookup';

@Injectable({ providedIn: 'root' })
export class AutorService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/api/autores`;

  list(filter?: Record<string, string | number>): Observable<Autor[]> {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filter ?? {})) { params = params.set(key, String(value)); }
    return this.http.get<Autor[]>(this.url, { params });
  }

  get(id: number): Observable<Autor> { return this.http.get<Autor>(`${this.url}/${id}`); }
  create(item: Autor): Observable<Autor> { return this.http.post<Autor>(this.url, item); }
  update(id: number, item: Autor): Observable<Autor> { return this.http.put<Autor>(`${this.url}/${id}`, item); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.url}/${id}`); }
  lookup(): Observable<Lookup[]> { return this.http.get<Lookup[]>(`${this.url}/lookup`); }
}