import { Component, inject, OnInit, signal } from '@angular/core';
import { CategoryService } from '../../../core/services/category/category.service';
import { Category } from '../../../core/interfaces/category';
import { Router } from '@angular/router';

@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss'
})
export class CategoriesComponent implements OnInit {
  private categoryService : CategoryService = inject(CategoryService);
  public categories = signal<Category[]>([]);
  private router : Router = inject(Router);
  ngOnInit(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (res) => {
        this.categories.set(res.data);
        console.log("Categories:", res);
      },
      error: (err) => console.error(err)
    })
  }
  goToCategory(category: Category) {
    this.router.navigate(['/categories', category._id]);
  }
}
