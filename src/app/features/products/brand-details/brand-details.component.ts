import { Component, inject, signal } from '@angular/core';
import { Brand } from '../../../core/interfaces/product';
import { BrandsService } from '../../../core/services/brands/brands.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-brand-details',
  imports: [],
  templateUrl: './brand-details.component.html',
  styleUrl: './brand-details.component.scss'
})
export class BrandDetailsComponent {
  brand = signal<Brand | null>(null);
  route = inject(ActivatedRoute);

  brandsService:BrandsService = inject(BrandsService);
  ngOnInit() {
  const id = this.route.snapshot.paramMap.get('id')!;
  this.brandsService.getBrandById(id).subscribe({
    next: (brand) => {
      this.brand.set(brand.data);
    },
    error: (error) => {
      console.error('Error fetching brand details:', error);
    } 
  });
  }
}
