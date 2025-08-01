import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = 'http://localhost:8080/api/public';

  constructor(private http: HttpClient, private router: Router) {}

  login(email: string, password: string) {
    return this.http.post(
      '/login',
      { username: email, password },
      { responseType: 'text' }
    );
  }

  register(data: any) {
    return this.http.post(`${this.baseUrl}/register`, data, {
      responseType: 'text',
    });
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/']);
  }

  setUserSession(user: any) {
    localStorage.setItem('user', JSON.stringify(user));
  }

  getUser() {
    return JSON.parse(localStorage.getItem('user') || '{}');
  }

  isAdmin(): boolean {
    return this.getUser().role === 'ADMIN';
  }

  isLoggedIn(): boolean {
    const user = this.getUser();
    return !!user && !!user.role;
  }
}
