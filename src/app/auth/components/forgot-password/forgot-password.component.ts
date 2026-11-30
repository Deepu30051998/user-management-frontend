import { Component, signal } from '@angular/core';
import { email, required, form, FormField } from '@angular/forms/signals';

interface ForgotPasswordData {
  email: string;
}

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormField],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss',
})

export class ForgotPasswordComponent {
  isLoading = false;
  isSubmitted = false;
  forgotPasswordModel = signal<ForgotPasswordData>({
    email: ''
  });

  forgotPasswordForm = form(this.forgotPasswordModel, (schemaPath) => {
    required(schemaPath.email);
    email(schemaPath.email);
  });

  sendResetLink(): void {
  }
}
