import { Routes } from '@angular/router';
import { HomeComponent } from './components/home-component/home-component';
import { NewTrade } from './components/newTrade-component/new-trade';
import { DashboardComponent } from './components/dashboard-component/dashboard-component';
import { LoginComponent } from './components/login-component/login-component';
import { RegisterComponent } from './components/register-component/register-component';
import { authGuard } from './guards/auth.guard';
import { ViewTradeComponent } from './components/view-trade-component/view-trade-component';


export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path:'viewTrade/:id',
    component:ViewTradeComponent,
    canActivate:[authGuard]
    
  },
  {
    path: 'home',
    component: HomeComponent
  },
  {
    path: 'newTrade',
    component: NewTrade,
    canActivate: [authGuard]
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'register',
    component: RegisterComponent
  },
  {
    path: '**',
    redirectTo: 'login'
    
  }
];


