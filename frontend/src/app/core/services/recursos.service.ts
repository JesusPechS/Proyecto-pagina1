import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({ providedIn: 'root' })
export class RecursosService {
  private base = 'http://localhost:4000/api/recursos';
  constructor(private http: HttpClient) {}
  listar(materia?: string) { const q = materia ? `?materia=${materia}` : ''; return this.http.get(`${this.base}${q}`); }
  subir(formData: FormData) { return this.http.post(this.base, formData); }
}
