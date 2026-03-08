import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LocalStorageService } from './localstorage.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private baseUrl = 'http://localhost:5000/api/users';

  constructor(private http: HttpClient, private localStorage: LocalStorageService) {}

  // Save user data (usually called after Login/Signup)
  saveUserDetails(userData: any): void {
    this.localStorage.setItem('user_session', userData);
  }

  // Get current logged-in user from local storage
  getLoggedInUser(): any {
    return this.localStorage.getItem('user_session');
  }

  // API Call: Fetch full user profile from Backend by Email/Login
  getUserProfile(loginId: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/getUserDetails`, { loginId });
  }

  logout(): void {
    this.localStorage.removeItem('user_session');
    this.localStorage.removeItem('pizza_cart'); // Optional: clear cart on logout
  }
}