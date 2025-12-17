
import { BrandsComponent } from './features/products/brands/brands.component';
import { Routes } from '@angular/router';
import { RegisterComponent } from './features/Auth/register/register.component';
import { LoginComponent } from './features/Auth/login/login.component';
import { HomeComponent } from './features/products/home/home.component';
import { CartComponent } from './features/products/cart/cart.component';
import { CategoriesComponent } from './features/products/categories/categories.component';
import { ProductDetailsComponent } from './features/products/product-details/product-details.component';
import { NotfoundComponent } from './layout/notfound/notfound.component';
import { authGuard } from './core/guard/auth.guard';
import { ProductSharedComponent } from './shared/components/product-shared/product-shared.component';
import { OrderComponent } from './features/products/order/order/order.component';
import { AllordersComponent } from './features/products/order/allorders/allorders.component';
import { CategoryDetailsComponent } from './features/products/category-details/category-details.component';
import { BrandDetailsComponent } from './features/products/brand-details/brand-details.component';

export const routes: Routes = [

  {path: '', redirectTo: 'register', pathMatch: 'full'},
  {path:'register' , component: RegisterComponent , title: 'Register'},
  {path:'login' , component: LoginComponent , title: 'Login'},
  {path:'home' , component: HomeComponent , title: 'Home' , canActivate: [authGuard]},
  {path:'products' , component: ProductSharedComponent , title: 'Products' , canActivate: [authGuard]},
  {path:'brands' , component: BrandsComponent , title: 'Brands' , canActivate: [authGuard]},
  {path:'brands/:id' , component: BrandDetailsComponent , title: 'Brand Details' , canActivate: [authGuard]},
  {path:'cart' , component: CartComponent , title: 'Cart' , canActivate: [authGuard]},
  {path:'categories' , component: CategoriesComponent , title: 'Categories' , canActivate: [authGuard]},
  {path:'categories/:id' , component: CategoryDetailsComponent , title: 'Category Details' , canActivate: [authGuard]},
  {path:'details/:id' , component: ProductDetailsComponent , title: 'Product Details' , canActivate: [authGuard]},
  {path:'order/:cartId' , component: OrderComponent , title: 'Request Order' , canActivate: [authGuard]},
  {path:'allorders' , component: AllordersComponent , title: 'All orders' , canActivate: [authGuard]},

  {path:'**' , component: NotfoundComponent , title: 'Not Found'},

];
