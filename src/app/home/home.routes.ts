import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { HomeComponent } from './components/home/home.component';
import { UsersComponent } from './components/users/users.component';

export const homeRoutes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Home Page',
    children: [
      {
        path: '',
        component: DashboardComponent,
        title: 'Dashboard Page'
      },
      {
        path: 'dashboard',
        component: DashboardComponent,
        title: 'Dashboard Page'
      },
      {
        path: 'users',
        component: UsersComponent,
        title: 'Users Page'
      }
    ]
  }

];
