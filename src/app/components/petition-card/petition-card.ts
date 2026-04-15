import { Component, Input } from '@angular/core';
import {DatePipe, DecimalPipe} from '@angular/common';
import { Petition } from '../../../models/petition';

@Component({
  selector: 'app-petition-card',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './petition-card.html',
  styles: '',
})
export class PetitionCard {
  @Input({ required: true }) petition!: Petition;

  protected get progressPercent(): number {
    const needed = this.petition?.neededSupportersCount ?? 0;
    const current = this.petition?.supportersCount ?? 0;

    if (needed <= 0) return 0;
    return Math.min(100, Math.round((current / needed) * 100));
  }
}
