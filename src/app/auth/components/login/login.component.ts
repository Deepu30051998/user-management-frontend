import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../service/auth/auth.service';
import { ToastrService } from '@openng/ngx-toastr';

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
  constructor(private router: Router, private authService: AuthService, private toastr: ToastrService) {
  }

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
      this.authService.loginUser(credentials).subscribe({
        next: (response) => {
          if (response) {
            this.authService.setUser(response.user);
            this.router.navigate(['/home']);
          }
        },
        error: (error) => {
          this.toastr.error('Login failed. Please check your credentials and try again.', 'Error');
        }
      })
    }
  }
}
