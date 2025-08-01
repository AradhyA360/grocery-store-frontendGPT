import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [CommonModule, FormsModule],
  standalone: true, // This allows the component to be used without being declared in a module
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.auth.login(this.email, this.password).subscribe({
      next: () => {
        const user: { email: string; role?: string } = { email: this.email };
        // Admin shortcut
        if (this.email === 'admin@gmail.com') {
          user.role = 'ADMIN';
          this.auth.setUserSession(user);
          this.router.navigate(['/admin/dashboard']);
        } else {
          user.role = 'USER';
          this.auth.setUserSession(user);
          this.router.navigate(['/user/dashboard']);
        }
      },
      error: () => {
        this.error = 'Please Enter Correct UserName and Password';
      },
    });
  }
}
