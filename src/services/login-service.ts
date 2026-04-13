import { Injectable, computed, signal } from '@angular/core';
import {User} from '../models/user';

@Injectable({ providedIn: 'root' })
export class LoginService {
  private readonly STORAGE_KEY = 'auth_user';

  private readonly _user = signal<User | null>(this.loadUser());
  readonly user = this._user.asReadonly();
  readonly isLoggedIn = computed(() => this._user() !== null);

  login(): boolean {
    let user = new User("1", "test@email.com", "UpoWikman")
    this._user.set(user);
    sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));

    return true;
  }

  logout(): void {
    this._user.set(null);
    sessionStorage.removeItem(this.STORAGE_KEY);
  }

  private loadUser(): User | null {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    if (!raw) return null;

    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  }
}
