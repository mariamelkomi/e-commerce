import { Component, inject, signal } from '@angular/core';
import { Brand } from '../../../core/interfaces/brand';
import { BrandsService } from '../../../core/services/brands/brands.service';
import { RouterLink } from '@angular/router';
BrandsService
@Component({
  selector: 'app-brands',
  imports: [RouterLink],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss'
})
export class BrandsComponent {
  brands = signal<Brand[]>([]);
  brandsService : BrandsService = inject(BrandsService);

  ngOnInit(): void {
    this.brandsService.getBrands().subscribe({
      next: (brands) => {
        this.brands.set(brands.data);
      },
      error: (error) => {
        console.error('Error fetching brands:', error);
      }
    });
  }

}
