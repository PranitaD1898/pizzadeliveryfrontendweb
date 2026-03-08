import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { PizzaDetailsService } from '../../services/pizza-details.service';
import { CartManagementService } from '../../services/cart-management.service';

@Component({
  selector: 'app-pizza-shopping',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pizza-shopping.component.html',
  styleUrl: './pizza-shopping.component.scss'
})
export class PizzaShoppingComponent implements OnInit {
  pizzas: any[] = [];
  // Dictionary to store { pizzaId: quantity }
  cart: { [key: string]: number } = {}; 
  totalCartCount: number = 0;

  constructor(private pizzaService: PizzaDetailsService, private router: Router,
    private cartService:CartManagementService) {}

    ngOnInit() {
      this.loadPizzas();
    
      // Load existing cart quantities into the local 'cart' dictionary
      this.cartService.cart$.subscribe(items => {
        items.forEach(item => {
          this.cart[item._id] = item.quantity;
        });
        this.updateTotalCount();
      });
    }

  loadPizzas() {
    this.pizzaService.getAllPizzas().subscribe(res => {
      this.pizzas = res.data;
    });
  }

 // pizza-shopping.component.ts

addToCart(pizza: any) {
  // 1. Update local UI state (the counter dictionary)
  this.cart[pizza._id] = 1;

  // 2. Call the service to save to Local Storage
  // This service method was built to handle localStorage.setItem internally
  this.cartService.updateCart(pizza, 1);

  // 3. Update the total count for the floating badge
  this.updateTotalCount();
}

// Inside pizza-shopping.component.ts

increment(pizza: any) {
  const currentQty = this.cart[pizza._id] || 0;
  const newQty = currentQty + 1;
  this.cart[pizza._id] = newQty;
  
  // Save to Local Storage via Service
  this.cartService.updateCart(pizza, newQty);
}

decrement(pizza: any) {
  const currentQty = this.cart[pizza._id];
  const newQty = currentQty - 1;
  
  if (newQty <= 0) {
    delete this.cart[pizza._id];
  } else {
    this.cart[pizza._id] = newQty;
  }

  this.cartService.updateCart(pizza, newQty);
}

  updateTotalCount() {
    this.totalCartCount = Object.values(this.cart).reduce((acc, curr) => acc + curr, 0);
  }

  goToCart() {
    this.router.navigate(['/cart']);
  }

  goToOrders() {
    // Navigate to your new separate orders page
    this.router.navigate(['/my-orders']);
  }
}