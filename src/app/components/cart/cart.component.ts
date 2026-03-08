import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartManagementService } from '../../services/cart-management.service';
import { UserService } from '../../services/user.service';
import { Router, RouterModule } from '@angular/router';
import { OrderService } from '../../services/orders.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  totalPrice: number = 0;
  isLoggedIn: boolean = false;
  currentUser: any;

  constructor(
    private cartService: CartManagementService,
    private userService: UserService,
    private router: Router,
    private orderService: OrderService,
  ) {}

  ngOnInit() {
    // 1. Listen to cart changes (Reactive)
    this.cartService.cart$.subscribe(items => {
      this.cartItems = items;
      this.calculateTotal();
    });
  
    // 2. Refresh User Login Status
    // We re-call the service to ensure that if the user just logged in, 
    // the "Make Payment" button appears immediately.
    const user = this.userService.getLoggedInUser();
    this.isLoggedIn = !!user;
    
    if (this.isLoggedIn) {
      this.currentUser = user; // Store user details for the 'saveOrder' method
    }
  }
  calculateTotal() {
    this.totalPrice = this.cartItems.reduce((acc, item) => 
      acc + (item.pizzaPrice * item.quantity), 0
    );
  }

  onMakePayment() {
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }

    // Construct the object according to your orderDetailsSchema
    const finalOrder = {
      customerName: this.currentUser.customerName,
      customerId: this.currentUser._id,
      customerMobilenum: this.currentUser.mobileNumber,
      customerAddress: this.currentUser.address,
      itemList: this.cartItems,
      cartValue: this.totalPrice,
      // orderStatus defaults to 'placed' in your backend schema
    };

    this.orderService.saveOrder(finalOrder).subscribe({
      next: (res: any) => {
        if (res.success) {
          alert('Order Placed Successfully! Your OTP is: ' + res.data.otp);
          
          // Clear the cart after successful order
          this.cartService.updateCart({}, 0); // Logic to clear cart items
          localStorage.removeItem('pizza_cart');
          
          // Navigate to a "My Orders" or "Success" page
          this.router.navigate(['/order-success'], { state: { order: res.data } });
        }
      },
      error: (err:any) => {
        console.error(err);
        alert('Failed to place order. Please try again.');
      }
    });
  }


  increment(item: any) {
    this.cartService.updateCart(item, item.quantity + 1);
  }

  decrement(item: any) {
    this.cartService.updateCart(item, item.quantity - 1);
  }

  onCheckout() {
    if (this.isLoggedIn) {
      alert('Proceeding to Payment...');
      // Logic for payment gateway or order placement
    } else {
      this.router.navigate(['/login']);
    }
  }

  goToLogin() {
    console.log("Navigating to login...");
    this.router.navigate(['/login']);
  }
}