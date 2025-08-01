import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-customers',
  templateUrl: './manage-customers.component.html',
  styleUrls: ['./manage-customers.component.css'],
  imports: [CommonModule, FormsModule],
})
export class ManageCustomersComponent {
  name = '';
  customers: any[] = [];
  message = '';

  constructor(private http: HttpClient) {}

  search() {
    this.http
      .get<any[]>(`http://localhost:8080/api/user/search?name=${this.name}`)
      .subscribe({
        next: (res) => {
          this.customers = res;
          if (res.length === 0) this.message = 'Customer not found';
          else this.message = '';
        },
        error: (err) => (this.message = err.error),
      });
  }
}
