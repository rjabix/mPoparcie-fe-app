import {Component, inject} from '@angular/core';
import {LoginService} from '../../../services/login-service';
import {PetitionsService} from '../../../services/petitions-service';
import {Observable} from 'rxjs';
import {Petition} from '../../../models/petition';
import {AsyncPipe} from '@angular/common';
import {PetitionCard} from '../../components/petition-card/petition-card';

@Component({
  selector: 'app-home-page',
  imports: [
    AsyncPipe,
    PetitionCard
  ],
  templateUrl: './home-page.html',
  styles: '',
})
export class HomePage {
  protected readonly loginService = inject(LoginService);
  private readonly petitionsService = inject(PetitionsService);

  protected readonly petitions$: Observable<Petition[]> = this.petitionsService.loadPetitions();

  protected GetUsersFirstName(): string {
    return this.loginService.user()?.FullName
      .split(' ')[0] ?? '';
  }
}
