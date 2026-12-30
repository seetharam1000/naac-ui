import { Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { GraphqlApiService } from '../shared/graphql-api.service';
import { getDefaultAvatarPath } from '../shared/default-avatar';
import { Gender, Role, UserInput } from '../shared/models';

interface CreateUserResponse {
  status: boolean;
  message: string;
}

@Component({
  selector: 'app-registration',
  standalone: false,
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css',
})
export class RegistrationComponent implements OnDestroy {
  error = '';
  notice = '';
  user: UserInput = this.blankUser();
  profileImagePreview = '';
  selectedImageName = '';
  private selectedImage: File | null = null;
  @ViewChild('profileImageInput') private profileImageInput?: ElementRef<HTMLInputElement>;

  constructor(private readonly api: GraphqlApiService) {}

  ngOnDestroy(): void {
    this.clearImagePreview();
  }

  private blankUser(): UserInput {
    return {
      username: '',
      password: '',
      enrollId: '',
      department: '',
      category: '',
      designation: '',
      dob: '',
      doj: '',
      profileImage: '',
      emailId: '',
      primaryMobileNumber: '',
      secondaryMobileNumber: '',
      gender: null,
      role: 'USER',
      status: true,
    };
  }

  onProfileImageSelected(event: Event): void {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;

    const file = input.files?.[0];
    if (!file) return;
    this.error = '';
    if (!file.type.startsWith('image/')) {
      this.error = 'Select an image file for the profile photo.';
      input.value = '';
      this.clearSelectedImage();
      return;
    }

    this.clearImagePreview();
    this.selectedImage = file;
    this.selectedImageName = file.name;
    this.profileImagePreview = URL.createObjectURL(file);
  }

  resetForm(): void {
    this.user = this.blankUser();
    this.error = '';
    this.notice = '';
    this.clearSelectedImage();
    if (this.profileImageInput) this.profileImageInput.nativeElement.value = '';
  }

  clearProfileImage(): void {
    this.user.profileImage = '';
    this.clearSelectedImage();
    if (this.profileImageInput) this.profileImageInput.nativeElement.value = '';
  }

  async submit(): Promise<void> {
    this.error = '';
    this.notice = '';
    const requiredFields: Array<[string, string | null]> = [
      ['Username', this.user.username],
      ['Password', this.user.password],
      ['Enrollment ID', this.user.enrollId],
      ['Department', this.user.department],
      ['Category', this.user.category],
      ['Designation', this.user.designation],
      ['Email ID', this.user.emailId],
      ['Primary mobile number', this.user.primaryMobileNumber],
      ['Date of birth', this.user.dob],
      ['Date of joining', this.user.doj],
    ];
    const missingField = requiredFields.find(([, value]) => !value?.trim());
    if (missingField) {
      this.error = `${missingField[0]} is required.`;
      return;
    }
    if (!this.user.gender) {
      this.error = 'Gender is required.';
      return;
    }

    this.saving = true;
    try {
      if (this.selectedImage) {
        this.user.profileImage = await this.api.uploadProfileImage(this.selectedImage);
        this.selectedImage = null;
        this.selectedImageName = '';
        this.clearImagePreview();
        if (this.profileImageInput) this.profileImageInput.nativeElement.value = '';
      }

      const profileImagePath = this.user.profileImage?.trim();
      const input: UserInput = {
        ...this.user,
        emailId: this.user.emailId?.trim() || null,
        primaryMobileNumber: this.user.primaryMobileNumber?.trim() || null,
        secondaryMobileNumber: this.user.secondaryMobileNumber?.trim() || null,
        profileImage: profileImagePath || null,
      };
      const data = await this.api.request<{ createUser: CreateUserResponse }>(
        `mutation CreateUser($input: UserPayloadInput!) {
          createUser(input: $input) {
            status
            message
          }
        }`,
        { input },
      );
      if (!data.createUser.status) {
        throw new Error(data.createUser.message || 'Registration failed.');
      }
      this.notice = data.createUser.message || 'Registration successful.';
      this.user = this.blankUser();
      this.clearSelectedImage();
      if (this.profileImageInput) this.profileImageInput.nativeElement.value = '';
    } catch (error: unknown) {
      this.error = error instanceof Error ? error.message : 'Registration failed.';
    } finally {
      this.saving = false;
    }
  }

  saving = false;

  get requiredFieldsFilled(): boolean {
    const requiredValues = [
      this.user.username,
      this.user.password,
      this.user.enrollId,
      this.user.department,
      this.user.category,
      this.user.designation,
      this.user.emailId,
      this.user.primaryMobileNumber,
      this.user.dob,
      this.user.doj,
    ];
    return (
      requiredValues.every((value) => typeof value === 'string' && value.trim().length > 0) &&
      this.user.gender !== null &&
      (this.user.role === 'USER' || this.user.role === 'ADMIN') &&
      typeof this.user.status === 'boolean'
    );
  }

  get profileImageDisplay(): string {
    return this.profileImagePreview || this.user.profileImage || getDefaultAvatarPath(this.user.gender);
  }

  get roles(): Role[] {
    return ['USER', 'ADMIN'];
  }

  get genders(): Gender[] {
    return ['Male', 'Female', 'Transgender'];
  }

  private clearSelectedImage(): void {
    this.selectedImage = null;
    this.selectedImageName = '';
    this.clearImagePreview();
  }

  private clearImagePreview(): void {
    if (this.profileImagePreview) URL.revokeObjectURL(this.profileImagePreview);
    this.profileImagePreview = '';
  }
}
