import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './pages/error/page-not-found/page-not-found.component';

export const routes: Routes = [
  {
    path: 'host',
    loadChildren: () =>
      import('../app/pages/host/host.module').then(
        (m) => m.HostModule
      ),
  },
  {
    path: 'player',
    loadChildren: () =>
      import('../app/pages/player/player.module').then((m) => m.PlayerModule),
    
  },
  { path: '', redirectTo: 'host', pathMatch: 'full' },
  { path: '**', component: PageNotFoundComponent },
];
