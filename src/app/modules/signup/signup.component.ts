import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {
  selectedRole: string = '';
  name = '';
  email = '';
  password = '';
  confirmPassword = '';

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.selectedRole = params['role'] || 'UNKNOWN';
    });
  }

  onSignup() {
    if (this.password !== this.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log("Signup successful", {
      role: this.selectedRole,
      name: this.name,
      email: this.email,
      password: this.password
    });

    // Later: Call backend signup API here

    // Redirect to login after signup
    this.router.navigate(['/login'], { queryParams: { role: this.selectedRole } });
  }
}
