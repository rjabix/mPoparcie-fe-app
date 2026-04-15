import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { Petition } from '../models/petition';
import { Status } from '../models/status';
import { BaseAppUrl } from './constants';

type PetitionDto = {
  id: string;
  status: keyof typeof Status | number;
  title: string;
  description: string;
  organizationId: string;
  organizationName: string;
  dueDate: string;
  supportersCount: number;
  neededSupportersCount: number;
  tag: string;
};

@Injectable({ providedIn: 'root' })
export class PetitionsService {
  private petitionsCache: Petition[] | null = null;

  constructor(private http: HttpClient) {}

  loadPetitions(forceRefresh = false): Observable<Petition[]> {
    if (!forceRefresh && this.petitionsCache) {
      return of(this.petitionsCache);
    }

    return this.http.get<PetitionDto[]>(BaseAppUrl + '/petitions').pipe(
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
              x.neededSupportersCount,
              x.tag
            )
        )
      ),
      tap((petitions) => (this.petitionsCache = petitions)),
      catchError((error) => {
        console.error('Failed to load petitions.', error);

        if (this.petitionsCache && this.petitionsCache.length > 0) {
          return of(this.petitionsCache);
        }

        return of(this.getPlaceholderPetitions());
      })
    );
  }

  private getPlaceholderPetitions(): Petition[] {
    return [
      new Petition(
        'tmp-1',
        Status.active,
        'Expand Urban Green Spaces by 30%',
        'A proposal to increase public parks and green corridors across the metropolitan area.',
        'tmp-org-1',
        'Green Future Coalition',
        new Date('2026-06-15'),
        7342,
        10000,
        'Environment'
      ),
      new Petition(
        'tmp-2',
        Status.finished,
        'Title',
        'Description.',
        'tmp-org-1',
        'Green Future Coalition',
        new Date('2026-06-15'),
        2431,
        12000,
        'Tag'
      )
    ];
  }

  clearCache(): void {
    this.petitionsCache = null;
  }
}
