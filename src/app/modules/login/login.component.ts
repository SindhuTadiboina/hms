import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  selectedRole: string = '';
  email = '';
  password = '';

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.selectedRole = params['role'] || 'UNKNOWN';
    });
  }

  onLogin() {
  console.log(`Logging in as ${this.selectedRole}`, this.email, this.password);
  // Later this will be backend auth call

  if (this.selectedRole === 'DOCTOR') {
    this.router.navigate(['/doctor-dashboard']);
  } else if (this.selectedRole === 'PATIENT') {
    this.router.navigate(['/patient-dashboard']);
  } else if (this.selectedRole === 'ADMIN') {
    this.router.navigate(['/admin-dashboard']);
  }
}

}
