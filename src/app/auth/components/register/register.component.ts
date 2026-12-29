import { Component, signal } from '@angular/core';
import { FormField, email, form, required, validate } from '@angular/forms/signals';
import { RouterLink, Router } from '@angular/router';
import { UserService } from '../../service/user/user.service';
import { UserRequestModel } from '../../models/user.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormField, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})

export class RegisterComponent {

  constructor(private router: Router, private userService: UserService) {
  }

  userFormModel = signal<UserRequestModel>({
    email: '',
    password: '',
    name: '',
    confirmPassword: '',
    phoneNumber: ''
  });

  registerForm = form(this.userFormModel, (schemaPath) => {
    required(schemaPath.name);

    required(schemaPath.email);
    email(schemaPath.email);

    required(schemaPath.phoneNumber);

    required(schemaPath.password);    
    required(schemaPath.confirmPassword);
    required(schemaPath.confirmPassword)
    validate(schemaPath.confirmPassword, (context) => {
      const password = context.value();
      const confirmPassword = context.valueOf(schemaPath.password);
      if (password !== confirmPassword) {
        return {
          kind: 'passwordMismatch',
          message: 'Password does not match'
        };
      }
      return null;
    });
  });

  register(event: Event) {
    event.preventDefault();
    const credentials = this.userFormModel();
    this.userService.registerUser(credentials).subscribe((response) => {
      if (response) {
        this.router.navigate(['/auth/login']);
      }
    })
  }
}
