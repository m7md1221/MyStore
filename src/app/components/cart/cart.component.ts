import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartItem } from '../../models/cart-item';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  customerName: string = '';
  customerAddress: string = '';
  total: number = 0;

  constructor(
    private cartService: CartService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.cartService.getCartItems().subscribe(items => {
      this.cartItems = items;
      this.total = this.cartService.getTotal();
    });
  }

  removeFromCart(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  onNameChange(value: string): void {
    this.customerName = value;
  }

  onAddressChange(value: string): void {
    this.customerAddress = value;
  }

  onSubmit(): void {
    if (this.isFormValid()) {
      // Calculate and save total before clearing cart
      const finalTotal = this.cartService.getTotal();
      this.cartService.clearCart();
      this.router.navigate(['/confirmation'], {
        queryParams: { name: this.customerName, total: finalTotal.toFixed(2) }
      });
    }
  }

  isFormValid(): boolean {
    return this.customerName.trim().length >= 3 && this.customerAddress.trim().length >= 6;
  }
}

