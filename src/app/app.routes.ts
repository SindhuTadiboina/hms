import { Routes } from '@angular/router';
import { HomeComponent } from './modules/home/home.component';
import { SignupComponent } from './modules/signup/signup.component';
import { LoginComponent } from './modules/login/login.component';
import { DoctorDashboardComponent } from './modules/doctor-dashboard/doctor-dashboard.component';
import { PatientDashboardComponent } from './modules/patient-dashboard/patient-dashboard.component';
import { AdminDashboardComponent } from './modules/admin-dashboard/admin-dashboard.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'login', component: LoginComponent },
  { path: 'doctor-dashboard', component: DoctorDashboardComponent },
  { path: 'patient-dashboard', component: PatientDashboardComponent },
  { path: 'admin-dashboard', component: AdminDashboardComponent }
];
