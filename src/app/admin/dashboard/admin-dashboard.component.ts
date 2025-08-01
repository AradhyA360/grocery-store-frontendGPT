import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-dashboard',
  template: `
    <div class="container">
      <h2>Admin Dashboard</h2>
      <a routerLink="/admin/products">Manage Products</a> |
      <a routerLink="/admin/customers">Manage Customers</a> |
      <button (click)="logout()">Logout</button>
    </div>
  `,
  imports: [CommonModule, FormsModule],
  styleUrls: ['./admin-dashboard.component.css'],
})
export class AdminDashboardComponent {
  constructor(private auth: AuthService) {}
  logout() {
    this.auth.logout();
  }
}
