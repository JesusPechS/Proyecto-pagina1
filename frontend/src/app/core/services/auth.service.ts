import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
@Injectable({ providedIn: 'root' })
export class AuthService {
  private base = 'http://localhost:4000/api/auth';
  constructor(private http: HttpClient) {}
  registro(data: any) { return this.http.post(`${this.base}/registro`, data); }
  login(data: any) { return this.http.post(`${this.base}/login`, data).pipe(tap((res:any)=>{ if(res.token) localStorage.setItem('token', res.token); })); }
  logout(){ localStorage.removeItem('token'); }
}
