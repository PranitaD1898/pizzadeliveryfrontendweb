import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private baseUrl = 'http://localhost:5000/api/orderDetails'; // Adjust to your order routes path

  constructor(private http: HttpClient) {}

  saveOrder(orderData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/saveorderdetails`, orderData);
  }

  getorderbycustomermobilenumber(orderData: any): Observable<any> {
    console.log(orderData);
    return this.http.post(`${this.baseUrl}/getorderbycustomermobilenumber`, {mobile:orderData});
  }
}