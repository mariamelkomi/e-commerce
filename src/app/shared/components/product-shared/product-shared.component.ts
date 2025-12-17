import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { product } from '../../../core/interfaces/product';
import { CardComponent } from '../card/card.component';
import { ProductService } from '../../../core/services/product/product.service';

@Component({
  selector: 'app-product-shared',
  imports: [CardComponent],
  templateUrl: './product-shared.component.html',
  styleUrl: './product-shared.component.scss'
})
export class ProductSharedComponent {
  public products= signal<product[]>([]);
  productService : ProductService = inject(ProductService);
  public metadata = signal<any>(null);
  public currentPage = signal(1);
  ngOnInit(): void {
    this.loadProducts(this.currentPage());
}

loadProducts(page: number) {
    this.productService.getAllProducts(page, 40).subscribe({
      next: (res) => {
        this.products.set(res.data);
        this.metadata.set(res.metadata);
      },
      error: (err) => {
        console.error('Error fetching products:', err);
      }

    });
  }
  nextPage() {
    if (this.metadata()?.nextPage) {
      this.currentPage.update(p => p + 1);
      this.loadProducts(this.currentPage());
    }
  }
  prevPage() {
    if (this.currentPage() > 1) {
      this.currentPage.update(p => p - 1);
      this.loadProducts(this.currentPage());
    }
  }
}

