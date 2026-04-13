import {Component, inject} from '@angular/core';
import {LoginService} from '../../../services/login-service';

@Component({
  selector: 'app-home-page',
  imports: [],
  templateUrl: './home-page.html',
  styles: '',
})
export class HomePage {
  protected readonly loginService = inject(LoginService);

  protected GetUsersFirstName(): string {
    return this.loginService.user()?.FullName
      .split(' ')[0] ?? '';
  }
}
