import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink,RouterLinkActive],
  selector: 'app-side-navbar',
  styleUrl: './side-navbar.component.scss',
  templateUrl: './side-navbar.component.html',
})
export class SideNavbarComponent {}
