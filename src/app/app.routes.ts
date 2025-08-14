import { Routes } from '@angular/router';
import { Tasks } from './components/tasks/tasks';
import { Dashboard } from './components/dashboard/dashboard';
import { Users } from './components/users/users';
import { DashboardHome } from './components/dashboard-home/dashboard-home';

export const routes: Routes = [
  {
    path: 'dashboard',
    component: Dashboard,
    children: [
      { path: '', component: DashboardHome },
      { path: 'tasks', component: Tasks },
      { path: 'users', component: Users },
    ],
  },
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
];
