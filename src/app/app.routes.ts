// src/app/app.routes.ts
import { Routes } from '@angular/router';

import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { UserDashboardComponent } from './user/dashboard/user-dashboard.component';
import { ProfileComponent } from './user/profile/profile.component';
import { OrdersComponent } from './user/orders/orders.component';
import { AdminDashboardComponent } from './admin/dashboard/admin-dashboard.component';
import { ManageProductsComponent } from './admin/manage-products/manage-products.component';
import { ManageCustomersComponent } from './admin/manage-customers/manage-customers.component';

import { AuthGuard } from './guards/auth.guard';
import { AdminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  {
    path: 'user/dashboard',
    component: UserDashboardComponent,
    canActivate: [AuthGuard],
  },
  {
    path: 'user/profile',
    component: ProfileComponent,
    canActivate: [AuthGuard],
  },
  { path: 'user/orders', component: OrdersComponent, canActivate: [AuthGuard] },

  {
    path: 'admin/dashboard',
    component: AdminDashboardComponent,
    canActivate: [AdminGuard],
  },
  {
    path: 'admin/products',
    component: ManageProductsComponent,
    canActivate: [AdminGuard],
  },
  {
    path: 'admin/customers',
    component: ManageCustomersComponent,
    canActivate: [AdminGuard],
  },

  { path: '**', redirectTo: '' },
];
