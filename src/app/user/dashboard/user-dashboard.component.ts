import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css'],
  imports: [CommonModule, FormsModule],
})
export class UserDashboardComponent {
  products: any[] = [];
  searchTerm = '';
  error = '';

  constructor(private http: HttpClient) {}

  search() {
    this.http
      .get<any[]>(
        `http://localhost:8080/api/user/products?name=${this.searchTerm}`
      )
      .subscribe({
        next: (res) => {
          this.products = res;
          this.error = '';
        },
        error: () => {
          this.products = [];
          this.error = 'Product not found';
        },
      });
  }

  viewAll() {
    this.http
      .get<any[]>(`http://localhost:8080/api/user/products/all`)
      .subscribe((res) => (this.products = res));
  }
}
