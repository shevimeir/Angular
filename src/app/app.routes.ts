import { Routes } from '@angular/router';
import { Form } from './form/form';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'form' },
  { path: 'form', component: Form },
]
