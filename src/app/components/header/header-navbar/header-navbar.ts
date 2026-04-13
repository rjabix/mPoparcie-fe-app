import {Component, inject} from '@angular/core';
import {NgOptimizedImage} from '@angular/common';
import {RouterLink} from '@angular/router';
import {LoginService} from '../../../../services/login-service';

@Component({
  selector: 'app-header-navbar',
  imports: [
    NgOptimizedImage,
    RouterLink
  ],
  templateUrl: './header-navbar.html',
  styleUrl: './header-navbar.css',
})
export class HeaderNavbar {
  readonly loginService = inject(LoginService)
}
