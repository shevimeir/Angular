import { Routes } from '@angular/router';
import { Parent } from './parent/parent';
import { Child } from './child/child';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'parent' },
  { path: 'parent', component: Parent },
  { path: 'child', component: Child },
];
