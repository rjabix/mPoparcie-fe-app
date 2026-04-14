import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Petition } from '../models/petition';
import { Status } from '../models/status';
import {BaseAppUrl} from './constants';

type PetitionDto = {
  id: string;
  status: keyof typeof Status | number;
  title: string;
  description: string;
  organizationId: string;
  organizationName: string;
  dueDate: string; // usually ISO string from backend
  supportersCount: number;
  neededSupportersCount: number;
};

@Injectable({ providedIn: 'root' })
export class PetitionsService {
  constructor(private http: HttpClient) {}

  loadPetitions(): Observable<Petition[]> {
    return this.http.get<PetitionDto[]>(BaseAppUrl + 'petitions').pipe(
      map((items) =>
        items.map(
          (x) =>
            new Petition(
              x.id,
              typeof x.status === 'number' ? x.status : Status[x.status],
              x.title,
              x.description,
              x.organizationId,
              x.organizationName,
              new Date(x.dueDate),
              x.supportersCount,
              x.neededSupportersCount
            )
        )
      )
    );
  }
}
