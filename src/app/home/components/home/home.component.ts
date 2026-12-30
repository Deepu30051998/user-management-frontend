import { Component, Input } from '@angular/core';
import { AuthService } from '../../../auth/service/auth/auth.service';
import { HeaderComponent } from '../header/header.component';
import { SideNavbarComponent } from '../side-navbar/side-navbar.component';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet,HeaderComponent, SideNavbarComponent],
  selector: 'app-home',
  styleUrl: './home.component.scss',
  templateUrl: './home.component.html',
})
export class HomeComponent {
  user:any
  constructor(private authService: AuthService) { }
  ngOnInit() {
    this.user = this.authService.getUser();
  }
}
