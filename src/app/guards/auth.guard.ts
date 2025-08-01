import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user?.role === 'USER' || user?.role === 'ADMIN') return true;
    this.router.navigate(['/']);
    return false;
  }
}
