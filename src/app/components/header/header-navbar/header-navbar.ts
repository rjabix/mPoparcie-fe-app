import { Component } from '@angular/core';
import {NgOptimizedImage} from '@angular/common';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-header-navbar',
  imports: [
    NgOptimizedImage,
    RouterLink
  ],
  templateUrl: './header-navbar.html',
  styleUrl: './header-navbar.css',
})
export class HeaderNavbar {}
