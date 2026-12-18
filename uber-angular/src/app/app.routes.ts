import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Signup } from './auth/signup/signup';
import { Shell } from './shared/shell/shell';
import { authGuard, roleGuard } from './core/guard';
import { inject } from '@angular/core';
import { Auth } from './core/service/auth';

export const routes: Routes = [
    { path: 'login', component: Login },
    { path: 'signup', component: Signup },
    {
        path: '', component: Shell, canActivate: [authGuard],
        children: [
            { path: 'rider', loadComponent: () => import('./rider/rider-home/rider-home').then(m => m.RiderHome), canActivate: [roleGuard('RIDER')] },
            { path: 'driver', loadComponent: () => import('./driver/driver-home/driver-home').then(m => m.DriverHome), canActivate: [roleGuard('DRIVER')] },
            { path: 'rider/profile', loadComponent: () => import('./rider/rider-profile/rider-profile').then(m => m.RiderProfile), canActivate: [roleGuard('RIDER')] },
            { path: 'rider/rides', loadComponent: () => import('./rider/my-rides/my-rides').then(m => m.MyRides), canActivate: [roleGuard('RIDER')] },
            { path: 'driver/rides', loadComponent: () => import('./driver/driver-rides/driver-rides').then(m => m.DriverRides), canActivate: [roleGuard('DRIVER')] },
            { path: '', pathMatch: 'full', redirectTo: () => inject(Auth).hasRole('DRIVER') ? 'driver' : 'rider' }
        ],
    },
    { path: '**', redirectTo: '' }
];
