import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  isLoginView = true; // Controls which form to show

  // Unified form object
  formData = {
    customerName: '',
    mobileNumber: '',
    address: '',
    password: '',
    confirmPassword: ''
  };

  constructor(private userService: UserService, private router: Router) {}

  toggleView() {
    this.isLoginView = !this.isLoginView;
  }

  handleAuth() {
    if (this.isLoginView) {
      // 1. LOGIN LOGIC
      const loginData = { 
        mobileNumber: this.formData.mobileNumber, 
        password: this.formData.password 
      };
  
      this.userService.login(loginData).subscribe({
        next: (response: any) => {
          // Ensure backend sends data inside a 'data' or similar property
          if (response && response.data) {
            this.userService.saveUserDetails(response.data);
            alert('Login Successful!');
            this.router.navigate(['/cart']); 
          } else {
            // Fallback if the response IS the user object
            this.userService.saveUserDetails(response);
            this.router.navigate(['/cart']);
          }
        },
        error: (err) => {
          console.error(err);
          alert('Login failed. Please check your mobile number and password.');
        }
      });
  
    } else {
      // 2. SIGNUP LOGIC
      if (this.formData.password !== this.formData.confirmPassword) {
        alert("Passwords do not match!");
        return;
      }
  
      // Pass the actual form data to the signup API method
      this.userService.signup(this.formData).subscribe({
        next: (res: any) => {
          // After signup, save the response data and move to cart
          const userToSave = res.data ? res.data : res;
          this.userService.saveUserDetails(userToSave);
          
          alert('Account created! Welcome to Pizza Home.');
          this.router.navigate(['/cart']);
        },
        error: (err: any) => {
          console.error(err);
          alert('Registration failed. Try a different mobile number.');
        }
      });
    }
  }
}