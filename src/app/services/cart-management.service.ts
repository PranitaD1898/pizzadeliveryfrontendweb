// cart-management.service.ts
import { Injectable } from '@angular/core';
import { LocalStorageService } from './localstorage.service';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartManagementService {
  private cartKey = 'pizza_cart';
  private cartItems = new BehaviorSubject<any[]>([]);
  cart$ = this.cartItems.asObservable(); // Components subscribe to this for real-time UI

  constructor(private localStorageService: LocalStorageService) {
    // 1. On startup, check if there's an existing cart in local storage
    const savedCart = this.localStorageService.getItem(this.cartKey) || [];
    this.cartItems.next(savedCart);
  }

 // cart-management.service.ts

updateCart(pizza: any, quantity: number) {
  let currentCart = [...this.cartItems.value];
  const index = currentCart.findIndex(item => item._id === pizza._id);

  if (quantity > 0) {
    if (index > -1) {
      currentCart[index].quantity = quantity;
    } else {
      // Add new pizza with its details and quantity
      currentCart.push({ ...pizza, quantity });
    }
  } else {
    currentCart = currentCart.filter(item => item._id !== pizza._id);
  }

  // SAVE TO LOCAL STORAGE
  this.localStorageService.setItem('pizza_cart', currentCart);
  
  // BROADCAST TO ALL COMPONENTS
  this.cartItems.next(currentCart);
}
  // Helper to get total count for the badge
  getCartCount() {
    return this.cartItems.value.reduce((acc, item) => acc + item.quantity, 0);
  }
}