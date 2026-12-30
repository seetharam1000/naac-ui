import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../shared/auth.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  enrollId = '';
  password = '';
  error = '';

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {}

  async submit(): Promise<void> {
    this.error = '';
    try {
      await this.auth.login(this.enrollId, this.password);
      await this.router.navigate(['/dashboard']);
    } catch (error: unknown) {
      this.error = error instanceof Error ? error.message : 'Login failed.';
    }
  }

  forgotPassword(): void {
    this.error = 'Please contact your administrator to reset your password.';
  }
}
