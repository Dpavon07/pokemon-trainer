import { Routes } from '@angular/router';
import { LayoutComponent } from './core/layout/layout.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'trainer-profile', pathMatch: 'full' },
      {
        path: 'trainer-profile',
        loadComponent: () => import('./features/trainer-profile/trainer-profile.component').then(m => m.TrainerProfileComponent)
      },
      {
        path: 'pokemon-team',
        loadComponent: () => import('./features/pokemon-team/pokemon-team.component').then(m => m.PokemonTeamComponent)
      },
      {
        path: 'profile',
        loadComponent: () => import('./features/profile/profile.component').then(m => m.ProfileComponent)
      }
    ]
  }
];