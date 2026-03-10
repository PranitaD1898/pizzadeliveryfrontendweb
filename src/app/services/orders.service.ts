import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private baseUrl = `${environment.apiUrl}/api/orderDetails`;

  constructor(private http: HttpClient) {}

  saveOrder(orderData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/saveorderdetails`, orderData);
  }

  getorderbycustomermobilenumber(orderData: any): Observable<any> {
    console.log(orderData);
    return this.http.post(`${this.baseUrl}/getorderbycustomermobilenumber`, {mobile:orderData});
  }
}