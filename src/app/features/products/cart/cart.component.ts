import { CartService } from './../../../core/services/cart/cart.service';
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
  private cartService: CartService = inject(CartService);
  private toastr: ToastrService = inject(ToastrService);
  private router: Router = inject(Router);
  allProducts = signal<any[]>([]);
  totalPrice = signal<number>(0);
  cartId = signal<string>('');
  ngOnInit(): void {
    this.getAllCartItems();

  }

  removeItem(productId: string): void {
    this.cartService.removeSpecificCartItem(productId).subscribe({
      next: (res) => {
        this.getAllCartItems();
        this.toastr.success('Item removed from cart successfully.', 'Cart Operation!');
        console.log('Item removed. Updated Cart Items:', res);
        this.cartService.cartCount.next(res.numOfCartItems);
      },
      error: (err) => {
        console.error('Error removing cart item:', err);
      }
    });
  }

  getAllCartItems() {
    this.cartService.getAllCartItems().subscribe({
      next: (res) => {
        this.allProducts.set(res.data.products);
        this.totalPrice.set(res.data.totalCartPrice);
        console.log('Cart Items:', res.data.products);
        this.cartId.set(res.cartId);
      },
      error: (err) => {
        console.error('Error fetching cart items:', err);
      }
    });
  }

  updateCount( productId: string , count:number) {
    if(count <= 0){
      this.removeItem(productId);
    }else{
      this.cartService.updateCart( productId , count).subscribe({
      next: (res) => {

        this.getAllCartItems();
        this.toastr.success('Item count updated successfully.', 'Cart Operation!');
        console.log('Item count updated. Updated Cart Items:', res.data.products);

      },
      error: (err) => {
        console.error('Error updating cart item count:', err);
      }
    });
    }

  }

  clearAllCart() {
    let confirmClear = confirm("Are you sure you want to clear all items from the cart?");
    if (confirmClear) {
      this.cartService.clearCart().subscribe({
      next: (res) => {
        this.getAllCartItems();
        this.toastr.success('All items cleared from cart successfully.', 'Cart Operation!');
        console.log('All items cleared from cart.');
      },
      error: (err) => {
        console.error('Error clearing cart:', err);
      }
    });
    }

  }
  requestOrder() {
    this.router.navigate(['/order', this.cartId()]);
  }
}
