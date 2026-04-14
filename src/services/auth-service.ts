import { Injectable } from '@angular/core';
import {User} from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  public async login(): Promise<User> {
    return new User("1", "test@email.com", "UpoWikman");
  }

  public async logout(): Promise<void> {
    return;
  }
}
