import { Component, inject, signal } from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../service/auth/auth.service';

interface LoginData {
  phoneNumber: string;
  password: string;
}
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormField, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})

export class LoginComponent {
  constructor(private authService: AuthService) {

  }

  private router = inject(Router);

  loginModel = signal<LoginData>({
    phoneNumber: '',
    password: '',
  });

  loginForm = form(this.loginModel, (schemaPath) => {
    required(schemaPath.phoneNumber);
    required(schemaPath.password);
  });

  onSubmit(event: Event) {
    event.preventDefault();
    const credentials = this.loginModel();
    if (credentials) {
      this.authService.loginUser(credentials).subscribe((res) => {        
        if (res) {
          this.router.navigate(['/home']);
        } else {
          this.router.navigate(['/auth/forgot-password']);
        }
      })
    }
  }
}
