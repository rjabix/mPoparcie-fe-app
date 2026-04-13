import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {HeaderNavbar} from './components/header/header-navbar/header-navbar';
import {AppFooter} from './components/app-footer/app-footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderNavbar, AppFooter],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('mPoparcie-fe-app');
}
