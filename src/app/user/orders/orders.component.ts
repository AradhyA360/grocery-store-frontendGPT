import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css'],
  imports: [CommonModule, FormsModule],
})
export class OrdersComponent implements OnInit {
  orderHistory: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getOrders();
  }

  getOrders() {
    this.http
      .get<any[]>('http://localhost:8080/api/user/order/history')
      .subscribe((res) => (this.orderHistory = res));
  }
}
