import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Students } from './components/students/students';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'students', component: Students },
  { path: '**', redirectTo: '' },
];
