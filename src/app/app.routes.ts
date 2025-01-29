import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './pages/error/page-not-found/page-not-found.component';
import { authGuard } from './core/guards/auth.guard';
import { hostGuard } from './core/guards/host.guard';
import { playerGuard } from './core/guards/player.guard';
import { ErrorComponent } from './pages/error/error/error.component';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () =>
      import('../app/pages/auth/auth.module').then((m) => m.AuthModule),
    canActivate: [authGuard],
  },
  {
    path: 'host',
    loadChildren: () =>
      import('../app/pages/host/host.module').then((m) => m.HostModule),
    canActivate: [hostGuard],
  },
  {
    path: 'player',
    loadChildren: () =>
      import('../app/pages/player/player.module').then((m) => m.PlayerModule),
    // canActivate: [playerGuard],
  },
  { path: '', redirectTo: 'auth', pathMatch: 'full' },
  { path: 'error', component: ErrorComponent },
  { path: '404', component: PageNotFoundComponent },
  { path: '**', redirectTo: '/404' },
];
