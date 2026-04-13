import { Routes } from '@angular/router';
import {HomePage} from './pages/home-page/home-page';
import {OrganizationsPage} from './pages/organizations-page/organizations-page';
import {LoginPage} from './pages/login-page/login-page';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // URLs you already know
  { path: 'home', component: HomePage, data: { title: 'Home' } },
  { path: 'organizations', component: OrganizationsPage, data: { title: 'Organizations' } },
  { path: 'login', component: LoginPage, data: { title: 'Login' } },

  // 404 fallback
  { path: '**', redirectTo: 'home' },
];
