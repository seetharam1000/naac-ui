import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { AcademicYearService } from '../../shared/academic-year.service';
import { AuthService } from '../../shared/auth.service';
import {
  InstitutionInput,
  InstitutionSaveResult,
  InstitutionService,
} from './institution.service';

@Component({
  selector: 'app-institution',
  standalone: false,
  templateUrl: './institution.component.html',
  styleUrls: ['./institution.component.css'],
})
export class InstitutionComponent implements OnInit, OnDestroy {
  institution: InstitutionInput = this.emptyInstitution();
  selectedAcademicYear: string;
  fetchedInstitution: InstitutionSaveResult | null = null;
  error = '';
  notice = '';
  fetching = false;
  saving = false;
  private yearSubscription: Subscription | null = null;
  private fetchRequestId = 0;

  constructor(
    private readonly institutionService: InstitutionService,
    private readonly auth: AuthService,
    private readonly academicYearService: AcademicYearService,
    private readonly changeDetector: ChangeDetectorRef,
  ) {
    this.selectedAcademicYear = this.academicYearService.selectedYear;
  }

  ngOnInit(): void {
    this.yearSubscription = this.academicYearService.selectedYear$.subscribe((year) => {
      this.selectedAcademicYear = year;
      void this.fetchInstitution(year);
      this.changeDetector.detectChanges();
    });
  }

  ngOnDestroy(): void {
    this.fetchRequestId++;
    this.yearSubscription?.unsubscribe();
  }

  get isAdmin(): boolean {
    return this.auth.currentUser?.role === 'ADMIN';
  }

  get selectedAcademicYearId(): string {
    return this.selectedAcademicYear.replace(/\s*[–-]\s*/g, '-').trim();
  }

  async fetchInstitution(year: string): Promise<void> {
    const requestId = ++this.fetchRequestId;
    const academicYear = year.replace(/\s*[–-]\s*/g, '-').trim();
    this.error = '';
    this.notice = '';
    this.fetchedInstitution = null;
    this.institution = { ...this.emptyInstitution(), academicYear };
    if (!academicYear) {
      this.fetching = false;
      this.error = 'Enter an academic year to look up institution details.';
      this.changeDetector.detectChanges();
      return;
    }

    this.fetching = true;
    this.changeDetector.detectChanges();
    try {
      const result = await this.institutionService.getInstitution(academicYear);
      if (requestId !== this.fetchRequestId) return;
      if (!result) {
        this.institution = { ...this.emptyInstitution(), academicYear };
        this.notice = `No institution profile found for ${academicYear}.`;
        return;
      }

      this.fetchedInstitution = result;
      this.institution = {
        academicYear: result.academicYear,
        institutionName: result.institutionName,
        institutionType: result.institutionType,
        affiliationStatus: result.affiliationStatus,
        affiliatingUniversity: result.affiliatingUniversity ?? '',
      };
      this.notice = result.message || `Institution details loaded for ${academicYear}.`;
    } catch (error: unknown) {
      if (requestId === this.fetchRequestId) {
        this.error =
          error instanceof Error ? error.message : 'Institution details could not be loaded.';
      }
    } finally {
      if (requestId === this.fetchRequestId) {
        this.fetching = false;
        this.changeDetector.detectChanges();
      }
    }
  }

  async save(): Promise<void> {
    this.error = '';
    this.notice = '';

    if (!this.isAdmin) {
      this.error = 'Only an admin can save institution details.';
      return;
    }

    const input: InstitutionInput = {
      academicYear: this.selectedAcademicYearId,
      institutionName: this.institution.institutionName.trim(),
      institutionType: this.institution.institutionType.trim(),
      affiliationStatus: this.institution.affiliationStatus.trim(),
      affiliatingUniversity: this.institution.affiliatingUniversity?.trim() || null,
    };

    if (
      !input.academicYear ||
      !input.institutionName ||
      !input.institutionType ||
      !input.affiliationStatus
    ) {
      this.error = 'Complete all institution fields before saving.';
      return;
    }
    if (
      input.affiliationStatus.toLowerCase() === 'affiliated' &&
      !input.affiliatingUniversity
    ) {
      this.error = 'Enter the affiliating university for an affiliated institution.';
      return;
    }

    this.saving = true;
    this.changeDetector.detectChanges();
    try {
      const result = await this.institutionService.saveInstitution(input);
      if (!result.status) {
        throw new Error(result.message || 'The institution could not be saved.');
      }
      if (this.selectedAcademicYearId === input.academicYear) {
        this.fetchedInstitution = {
          ...result,
          profileTitle: this.fetchedInstitution?.profileTitle ?? null,
          description: this.fetchedInstitution?.description ?? null,
        };
        this.institution = {
          academicYear: result.academicYear,
          institutionName: result.institutionName,
          institutionType: result.institutionType,
          affiliationStatus: result.affiliationStatus,
          affiliatingUniversity: result.affiliatingUniversity ?? '',
        };
        this.notice = result.message || 'Institution details saved successfully.';
      }
    } catch (error: unknown) {
      if (this.selectedAcademicYearId === input.academicYear) {
        this.error =
          error instanceof Error ? error.message : 'The institution could not be saved.';
      }
    } finally {
      this.saving = false;
      this.changeDetector.detectChanges();
    }
  }

  cancel(): void {
    this.error = '';
    this.notice = '';
    this.institution = this.fetchedInstitution
      ? {
          academicYear: this.fetchedInstitution.academicYear,
          institutionName: this.fetchedInstitution.institutionName,
          institutionType: this.fetchedInstitution.institutionType,
          affiliationStatus: this.fetchedInstitution.affiliationStatus,
          affiliatingUniversity: this.fetchedInstitution.affiliatingUniversity ?? '',
        }
      : { ...this.emptyInstitution(), academicYear: this.selectedAcademicYearId };
    this.changeDetector.detectChanges();
  }

  private emptyInstitution(): InstitutionInput {
    return {
      academicYear: '',
      institutionName: '',
      institutionType: '',
      affiliationStatus: '',
      affiliatingUniversity: '',
    };
  }
}
