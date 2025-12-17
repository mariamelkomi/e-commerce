

import { CartService } from './../../../core/services/cart/cart.service';
import { Component, inject, Input } from '@angular/core';
import { product } from '../../../core/interfaces/product';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { TitleCasePipe, UpperCasePipe } from '@angular/common';
@Component({
  selector: 'app-card',
  imports: [RouterLink , TitleCasePipe , UpperCasePipe],
  templateUrl: './card.component.html', styleUrl: './card.component.scss'
})
export class CardComponent {
  @Input() oneProduct: product = {} as product;
  private cartService: CartService = inject(CartService);

  private toastr: ToastrService = inject(ToastrService);
  addToCart( productId: string )
  { this.cartService.addToCart(productId).subscribe({
    next: (response) => {
      this.cartService.cartCount.next(response.numOfCartItems);
      this.toastr.success(response.message , 'Card Operation!');
      console.log('Add to cart response:', response); },
      error: (error) => {
        console.error('Error adding to cart:', error);
      } });
      console.log('Product added to cart:', productId);
  }
}





