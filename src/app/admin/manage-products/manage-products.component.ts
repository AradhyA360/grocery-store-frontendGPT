import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-products',
  templateUrl: './manage-products.component.html',
  styleUrls: ['./manage-products.component.css'],
  imports: [CommonModule, FormsModule],
})
export class ManageProductsComponent implements OnInit {
  products: any[] = [];
  newProduct = { name: '', price: 0, quantity: 0 };
  message = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.http
      .get<any[]>('http://localhost:8080/api/user/products/all')
      .subscribe((res) => (this.products = res));
  }

  addProduct() {
    this.http
      .post('http://localhost:8080/api/admin/product', this.newProduct)
      .subscribe({
        next: () => {
          this.message = 'Product added!';
          this.loadProducts();
        },
        error: (err) => (this.message = 'Error: ' + err.error),
      });
  }

  deleteProduct(id: number) {
    this.http
      .delete(`http://localhost:8080/api/admin/product/${id}`)
      .subscribe(() => this.loadProducts());
  }
}
