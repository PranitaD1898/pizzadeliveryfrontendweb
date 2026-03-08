import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../services/orders.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-orders.component.html',
  styleUrls: ['./my-orders.component.scss']
})
export class MyOrdersComponent implements OnInit {
  allOrders: any[] = [];
  isLoading: boolean = false;
  mobileNumber: string = ''; // Bound to input field

  constructor(private orderService: OrderService) {}

  ngOnInit() {
    // Attempt to auto-load if mobile is saved in local storage
 
    const sessionString :any= localStorage.getItem('user_session'); 
    const userData = sessionString ? JSON.parse(sessionString) : null;
    if (userData && userData.mobileNumber) {
      this.mobileNumber = userData.mobileNumber;
      this.loadOrders(this.mobileNumber);
    }
  }

  // This function takes the mobile number as an argument
  loadOrders(mobile: string) {
    if (!mobile) return;
    
    this.isLoading = true;
    this.orderService.getorderbycustomermobilenumber(mobile).subscribe({
      next: (res: any) => {
        // Ensure we handle the response correctly based on your API structure
        this.allOrders = Array.isArray(res) ? res : (res.data || []);
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Error fetching orders:", err);
        this.allOrders = [];
        this.isLoading = false;
      }
    });
  }

  // Triggered when user clicks the "Search" button
  onSearch() {
    this.loadOrders(this.mobileNumber);
  }
}