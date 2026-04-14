import {Injectable, computed, signal, inject} from '@angular/core';
import {User} from '../models/user';
import {AuthService} from './auth-service';

@Injectable({ providedIn: 'root' })
export class LoginService {
  private static readonly STORAGE_KEY = 'auth_user';

  private readonly _authService = inject(AuthService);

  private readonly _user = signal<User | null>(this.loadUser());

  public readonly user = this._user.asReadonly();
  public readonly isLoggedIn = computed(() => this._user() !== null);

  public async login(): Promise<boolean> {
    let user = await this._authService.login()
    this._user.set(user);
    sessionStorage.setItem(LoginService.STORAGE_KEY, JSON.stringify(user));

    return true;
  }

  public async logout(): Promise<void> {
    this._user.set(null);
    sessionStorage.removeItem(LoginService.STORAGE_KEY);
    await this._authService.logout();
  }

  private loadUser(): User | null {
    const raw = localStorage.getItem(LoginService.STORAGE_KEY);
    if (!raw) return null;

    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  }
}
