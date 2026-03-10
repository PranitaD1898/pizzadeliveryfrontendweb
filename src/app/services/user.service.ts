import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LocalStorageService } from './localstorage.service';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private baseUrl = `${environment.apiUrl}/api/customerDetails`;

  constructor(private http: HttpClient, private localStorage: LocalStorageService) {}

  // 1. SIGNUP -> Maps to your /saveCustomerdetails
  signup(userData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/saveCustomerdetails`, userData);
  }

  // 2. LOGIN -> Logic for finding a customer
  // Note: Since your routes don't have a specific '/login', 
  // you likely use getCustomerdetailsbyId or a custom search in the controller.
  login(credentials: any): Observable<any> {
    // Usually, login is a specialized POST request
    return this.http.post(`${this.baseUrl}/loginCustomer`, credentials);
  }

  // 3. PERSISTENCE: Save user session locally
  saveUserDetails(userData: any): void {
    this.localStorage.setItem('user_session', userData);
  }

  getLoggedInUser(): any {
    return this.localStorage.getItem('user_session');
  }

  logout(): void {
    this.localStorage.removeItem('user_session');
    this.localStorage.removeItem('pizza_cart');
  }
}