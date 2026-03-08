import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:"",
        loadComponent: () => import('./components/pizza-shopping/pizza-shopping.component')
            .then(m => m.PizzaShoppingComponent)
    },
    {
        path:"cart",
        loadComponent: () => import('./components/cart/cart.component')
            .then(m => m.CartComponent)
    },
    {
        path:"login",
        loadComponent: () => import('./components/login/login.component')
            .then(m => m.LoginComponent)
    },
    {
        path:"my-orders",
        loadComponent: () => import('./components/my-orders/my-orders.component')
            .then(m => m.MyOrdersComponent)
},
];
