import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
  imports: [CommonModule, FormsModule],
})
export class ProfileComponent implements OnInit {
  profile: any = {};
  message = '';

  constructor(private http: HttpClient, private auth: AuthService) {}

  ngOnInit(): void {
    this.getProfile();
  }

  getProfile() {
    this.http
      .get('http://localhost:8080/api/user/profile')
      .subscribe((res) => (this.profile = res));
  }

  updateProfile() {
    this.http
      .put(
        `http://localhost:8080/api/user/update/${this.profile.id}`,
        this.profile
      )
      .subscribe({
        next: () => (this.message = 'Profile updated successfully!'),
        error: (err) => (this.message = 'Error: ' + err.error),
      });
  }

  logout() {
    this.auth.logout();
  }
}
