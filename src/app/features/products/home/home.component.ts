import { ProductService } from './../../../core/services/product/product.service';
import { Component, inject, OnInit, signal } from '@angular/core';
import { MainSliderComponent } from "./main-slider/main-slider.component";
import { ProductSliderComponent } from "./product-slider/product-slider.component";
import { ProductSharedComponent } from "../../../shared/components/product-shared/product-shared.component";
import { product } from '../../../core/interfaces/product';
import { RxjsService } from '../../../core/services/rxjs.service';

@Component({
  selector: 'app-home',
  imports: [MainSliderComponent, ProductSliderComponent, ProductSharedComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  public allProducts = signal<product[]>([]);

  productService : ProductService = inject(ProductService);
  rxjsService : RxjsService = inject(RxjsService);
  ngOnInit (): void {
    this.rxjsService.shareProductsObservable().subscribe({
      next: (res) => {
        this.allProducts.set(res.data);
        console.log("home" , res);
      },
      error: (err) => {
        console.log(err);
      }
    })

    console.log(this.allProducts);
  }


}
