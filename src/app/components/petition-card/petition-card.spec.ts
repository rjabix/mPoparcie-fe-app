import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PetitionCard } from './petition-card';

describe('PetitionCard', () => {
  let component: PetitionCard;
  let fixture: ComponentFixture<PetitionCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PetitionCard],
    }).compileComponents();

    fixture = TestBed.createComponent(PetitionCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
