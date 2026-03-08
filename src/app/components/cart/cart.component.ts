import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartManagementService } from '../../services/cart-management.service';
import { UserService } from '../../services/user.service';
import { Router, RouterModule } from '@angular/router';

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

  constructor(
    private cartService: CartManagementService,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit() {
    // 1. Listen to cart changes
    this.cartService.cart$.subscribe(items => {
      this.cartItems = items;
      this.calculateTotal();
    });

    // 2. Check login status via User Service
    this.isLoggedIn = !!this.userService.getLoggedInUser();
  }

  calculateTotal() {
    this.totalPrice = this.cartItems.reduce((acc, item) => 
      acc + (item.pizzaPrice * item.quantity), 0
    );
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