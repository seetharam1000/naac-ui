import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { adminGuard, signedInGuard } from './shared/auth.guard';

const routes: Routes = [
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then((module) => module.LoginModule),
  },
  {
    path: 'dashboard',
    canActivate: [signedInGuard],
    loadChildren: () =>
      import('./dashboard/dashboard.module').then((module) => module.DashboardModule),
  },
  {
    path: 'registration',
    canActivate: [signedInGuard, adminGuard],
    loadChildren: () =>
      import('./registration/registration.module').then((module) => module.RegistrationModule),
  },
  {
    path: 'profile',
    canActivate: [signedInGuard],
    loadChildren: () => import('./profile/profile.module').then((module) => module.ProfileModule),
  },
  {
    path: 'records',
    canActivate: [signedInGuard],
    loadChildren: () => import('./records/records.module').then((module) => module.RecordsModule),
  },
  {
    path: '',
    canActivate: [signedInGuard],
    loadChildren: () =>
      import('./menu-pages/menu-pages.module').then((module) => module.MenuPagesModule),
  },
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: '**', redirectTo: 'dashboard' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
