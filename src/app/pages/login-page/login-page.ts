import {Component, inject} from '@angular/core';
import {LoginService} from '../../../services/login-service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-login-page',
  imports: [],
  templateUrl: './login-page.html',
  styles: '',
})
export class LoginPage {
  readonly loginService = inject(LoginService)
  readonly router = inject(Router);

  login(){
    this.loginService.login()
    this.router.navigateByUrl('/home', { replaceUrl: true });
  }
}
