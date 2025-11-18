import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({ providedIn: 'root' })
export class TutoriasService {
  private base = 'http://localhost:4000/api/tutorias';
  constructor(private http: HttpClient) {}
  obtenerTutorias() { return this.http.get(this.base); }
  crearTutoria(data: any) { return this.http.post(this.base, data); }
  unirseTutoria(id: number) { return this.http.post(`${this.base}/unirse/${id}`, {}); }
}
