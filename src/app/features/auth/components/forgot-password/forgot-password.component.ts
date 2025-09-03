import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { ToastService } from '../../../../core/services/toast.service';
import { CommonModule } from "@angular/common";

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  standalone: true,
  imports: [
    RouterLink,
    ReactiveFormsModule,
    CommonModule
  ],
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent implements OnInit {
  forgotPasswordForm!: FormGroup;
  isLoading = false;
  emailSent = false;
  emailAddress = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit(): void {
    if (this.forgotPasswordForm.valid) {
      this.isLoading = true;
      this.emailAddress = this.forgotPasswordForm.value.email;

      this.authService.forgotPassword(this.emailAddress).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.emailSent = true;
          this.toastService.success(response.message || 'Password reset link sent successfully!');
        },
        error: (error) => {
          this.isLoading = false;
          const errorMessage = error.error?.message || 'Failed to send reset email. Please try again.';
          this.toastService.error(errorMessage);
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  resendEmail(): void {
    this.isLoading = true;
    this.authService.forgotPassword(this.emailAddress).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.toastService.success('Reset link sent again!');
      },
      error: (error) => {
        this.isLoading = false;
        this.toastService.error('Failed to resend email. Please try again.');
      }
    });
  }

  backToLogin(): void {
    this.router.navigate(['/auth/login']);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.forgotPasswordForm.controls).forEach(key => {
      const control = this.forgotPasswordForm.get(key);
      control?.markAsTouched();
    });
  }
}
