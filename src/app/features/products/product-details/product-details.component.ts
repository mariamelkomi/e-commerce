import { ProductService } from './../../../core/services/product/product.service';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { product } from '../../../core/interfaces/product';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../core/services/cart/cart.service';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent {
  private cartService: CartService = inject(CartService);
  productId: string | null = null;
  private activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  private productService: ProductService = inject(ProductService);
  product = signal<product>({} as product);
  private toastr: ToastrService = inject(ToastrService);
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
    this.productId = params.get('id');

      if (this.productId) {
      this.productService.getSpecProduct(this.productId).subscribe({
        next: (p) => {
          this.product.set(p.data);
          console.log(p.data);
        },
        error: (err) => {
          console.error('Error fetching product details:', err);
        }
      })
    }
    });

  }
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

