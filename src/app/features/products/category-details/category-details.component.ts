import { Component, inject, OnInit, signal } from '@angular/core';
import { CategoryService } from '../../../core/services/category/category.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-category-details',
  imports: [],
  templateUrl: './category-details.component.html',
  styleUrl: './category-details.component.scss'
})
export class CategoryDetailsComponent implements OnInit {
  private categoryService : CategoryService = inject(CategoryService);
  public specificCategory = signal<any>({});
  public subcategories = signal<any[]>([]);
  public route = inject(ActivatedRoute);
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {

    this.categoryService.getSpecCategory(id).subscribe({
      next: (category) => {
        this.specificCategory.set(category.data);
        console.log('Specific Category:', category);
      },
      error: (error) => {
        console.error('Error fetching specific category:', error);    
      }
    });
    this.categoryService.getSubCategories(id).subscribe({
      next: (subcategories) => {
        this.subcategories.set(subcategories.data);
        console.log('Subcategories:', subcategories);
      },
      error: (error) => {
        console.error('Error fetching subcategories:', error);    
      }
    
    });
  }


}

}