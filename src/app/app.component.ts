import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { AcademicYearService } from './shared/academic-year.service';
import { AuthService } from './shared/auth.service';
import { getDefaultAvatarPath } from './shared/default-avatar';

type AvatarGender = 'male' | 'female' | 'transgender' | 'neutral';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
})
export class App {
  menuOpen = window.innerWidth > 700;
  profileMenuOpen = false;
  academicYearMenuOpen = false;
  readonly academicYears = [
    { label: '2024 – 2025', status: 'Previous' },
    { label: '2025 – 2026', status: 'Previous' },
    { label: '2026 – 2027', status: 'Current' },
    { label: '2027 – 2028', status: 'Upcoming' },
  ];
  private failedProfileImage = '';

  get academicYear(): string {
    return this.academicYearService.selectedYear;
  }

  constructor(
    readonly auth: AuthService,
    private readonly router: Router,
    private readonly academicYearService: AcademicYearService,
  ) {}

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenuOnSmallScreen(): void {
    if (window.innerWidth <= 700) this.menuOpen = false;
  }

  get showProfileImage(): boolean {
    const image = this.auth.currentUser?.profileImage?.trim();
    return !!image && image !== this.failedProfileImage;
  }

  get avatarGender(): AvatarGender {
    switch (this.auth.currentUser?.gender) {
      case 'Male':
        return 'male';
      case 'Female':
        return 'female';
      case 'Transgender':
        return 'transgender';
      default:
        return 'neutral';
    }
  }

  get defaultAvatarImage(): string {
    return getDefaultAvatarPath(this.auth.currentUser?.gender);
  }

  toggleProfileMenu(): void {
    this.profileMenuOpen = !this.profileMenuOpen;
    this.academicYearMenuOpen = false;
  }

  toggleAcademicYearMenu(): void {
    this.academicYearMenuOpen = !this.academicYearMenuOpen;
    this.profileMenuOpen = false;
  }

  selectAcademicYear(year: string): void {
    this.academicYearService.selectYear(year);
    this.academicYearMenuOpen = false;
  }

  @HostListener('document:click', ['$event'])
  closeProfileMenuOnOutsideClick(event: MouseEvent): void {
    if (!(event.target instanceof Element)) return;
    if (this.profileMenuOpen && !event.target.closest('.account-area')) {
      this.profileMenuOpen = false;
    }
    if (this.academicYearMenuOpen && !event.target.closest('.academic-year')) {
      this.academicYearMenuOpen = false;
    }
  }

  @HostListener('document:keydown.escape')
  closeProfileMenuOnEscape(): void {
    this.profileMenuOpen = false;
    this.academicYearMenuOpen = false;
  }

  onProfileImageError(image: string | null): void {
    if (image) this.failedProfileImage = image;
  }

  openSettings(): void {
    this.profileMenuOpen = false;
    void this.router.navigate(['/settings']);
  }

  openProfile(): void {
    this.profileMenuOpen = false;
    void this.router.navigate(['/profile']);
  }

  logout(): void {
    this.auth.logout();
    this.menuOpen = false;
    this.profileMenuOpen = false;
    void this.router.navigate(['/login']);
  }
}
