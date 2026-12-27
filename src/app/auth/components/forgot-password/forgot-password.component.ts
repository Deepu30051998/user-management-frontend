import { Component, signal } from '@angular/core';
import { email, required, form, FormField } from '@angular/forms/signals';
import { RouterLink, Router } from '@angular/router';
interface ForgotPasswordData {
  email: string;
}

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormField, RouterLink],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss',
})

export class ForgotPasswordComponent {
  isLoading = false;
  isSubmitted = false;
  constructor(private router: Router) {
  }

  forgotPasswordModel = signal<ForgotPasswordData>({
    email: ''
  });

  forgotPasswordForm = form(this.forgotPasswordModel, (schemaPath) => {
    required(schemaPath.email);
    email(schemaPath.email);
  });

  sendResetLink(): void {
    this.router.navigate(['/auth/login']);
  }
}
