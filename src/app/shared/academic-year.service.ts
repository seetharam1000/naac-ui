import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AcademicYearService {
  private readonly selectedYearSubject = new BehaviorSubject('2026 – 2027');
  readonly selectedYear$ = this.selectedYearSubject.asObservable();

  get selectedYear(): string {
    return this.selectedYearSubject.value;
  }

  selectYear(year: string): void {
    this.selectedYearSubject.next(year);
  }
}
