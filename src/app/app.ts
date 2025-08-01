// src/app/app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [CommonModule, RouterModule], // ✅ Must use RouterModule, not manual import from node_modules
})
export class AppComponent {
  title = 'Online Grocery Store';

  constructor(public auth: AuthService) {}

  logout() {
    this.auth.logout();
  }
}
