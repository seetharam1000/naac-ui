import { Component } from '@angular/core';
import { AuthService } from '../shared/auth.service';
import { getDefaultAvatarPath } from '../shared/default-avatar';

interface JourneyItem {
  date: string;
  label: string;
  detail?: string;
}

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
})
export class ProfileComponent {
  private failedProfileImage = '';

  constructor(readonly auth: AuthService) {}

  get showProfileImage(): boolean {
    const image = this.auth.currentUser?.profileImage?.trim();
    return !!image && image !== this.failedProfileImage;
  }

  get defaultAvatarImage(): string {
    return getDefaultAvatarPath(this.auth.currentUser?.gender);
  }

  get displayRole(): string {
    return this.formatLabel(this.auth.currentUser?.role || null);
  }

  get serviceYears(): number | null {
    const user = this.auth.currentUser;
    return user?.doj ? this.completedYears(user.doj, user.doe || new Date()) : null;
  }

  get age(): number | null {
    const dob = this.auth.currentUser?.dob;
    return dob ? this.completedYears(dob, new Date()) : null;
  }

  get isActive(): boolean {
    const user = this.auth.currentUser;
    if (!user?.doe) return true;
    const exitDate = this.parseDate(user.doe);
    return exitDate ? exitDate > new Date() : user.status;
  }

  get journeyItems(): JourneyItem[] {
    const user = this.auth.currentUser;
    if (!user) return [];

    const items: JourneyItem[] = [];
    if (user.dob) items.push({ date: this.formatDate(user.dob), label: 'Born' });
    if (user.doj) items.push({ date: this.formatDate(user.doj), label: 'Joined the institution' });

    const recordDate = user.updatedDate || user.createdDate;
    if (recordDate) {
      const hasCreatedAndUpdated = !!user.createdDate && !!user.updatedDate;
      items.push({
        date: this.formatDate(recordDate),
        label: hasCreatedAndUpdated
          ? 'Record created and last updated'
          : user.createdDate
            ? 'Profile created'
            : 'Profile updated',
        detail:
          user.createdDate && user.updatedDate
            ? `Created ${this.formatDateTime(user.createdDate)} · Updated ${this.formatDateTime(user.updatedDate)}`
            : undefined,
      });
    }

    return items;
  }

  formatDate(value: string | null): string {
    if (!value) return 'Not provided';
    const date = this.parseDate(value);
    if (!date) return value;
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(date);
  }

  formatYear(value: string | null): string {
    if (!value) return 'Not provided';
    const date = this.parseDate(value);
    return date ? String(date.getFullYear()) : value;
  }

  formatLabel(value: string | null): string {
    if (!value) return 'Not provided';
    return value
      .replace(/[_-]+/g, ' ')
      .toLowerCase()
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  }

  onProfileImageError(image: string | null): void {
    if (image) this.failedProfileImage = image;
  }

  private completedYears(startValue: string, endValue: string | Date): number | null {
    const start = this.parseDate(startValue);
    const end = endValue instanceof Date ? endValue : this.parseDate(endValue);
    if (!start || !end || end < start) return null;

    let years = end.getFullYear() - start.getFullYear();
    if (
      end.getMonth() < start.getMonth() ||
      (end.getMonth() === start.getMonth() && end.getDate() < start.getDate())
    ) {
      years -= 1;
    }
    return years;
  }

  private formatDateTime(value: string): string {
    const date = this.parseDate(value);
    if (!date) return value;
    const formattedDate = this.formatDate(value);
    if (!/[T ]\d{1,2}:\d{2}/.test(value)) return formattedDate;
    const time = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
    return `${formattedDate}, ${time}`;
  }

  private parseDate(value: string): Date | null {
    const timestamp = Date.parse(value);
    if (Number.isNaN(timestamp)) return null;
    return new Date(timestamp);
  }
}
