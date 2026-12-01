import { Component, signal } from '@angular/core';
import { FormField, email, form, required } from '@angular/forms/signals';
import { RouterLink, RouterOutlet } from '@angular/router';

interface UserData {
  email: string;
  password: string;
  name: string;
  confirmPassword: string
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormField,RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})

export class RegisterComponent {
  isLoading = false;
  userFormModel = signal<UserData>({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  });

  registerForm = form(this.userFormModel, (schemaPath) => {
    required(schemaPath.name);
    required(schemaPath.email);
    email(schemaPath.email);
    required(schemaPath.password);
    required(schemaPath.confirmPassword);
  });

  register() {
  }
}
