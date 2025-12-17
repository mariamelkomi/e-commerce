import { CartService } from './../../core/services/cart/cart.service';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FlowbiteService } from '../../core/flowbite/flowbite';
import { initFlowbite } from 'flowbite';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/Auth/auth.service';
import { TranslatePipe, TranslateDirective, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,TranslatePipe,TranslateDirective ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit {
  isLogin = signal(false);
  public auth : AuthService = inject(AuthService);
  public router : Router = inject(Router);
  public translate = inject(TranslateService);
  private cartService : CartService = inject(CartService);
  public cartCounter = signal(0);
  constructor(private flowbiteService: FlowbiteService) {}

    ngOnInit(): void {
      this.flowbiteService.loadFlowbite((flowbite) => {
        initFlowbite();
      });
      this.checkLogin()
      this.cartService.getAllCartItems().subscribe({
        next:(res)=>{
          this.cartCounter.set(res.numOfCartItems);
        }
      })
      this.cartService.cartCount.subscribe({
        next:(res)=>{
          this.cartCounter.set(res);
        }
      })
    }
    checkLogin(){
      this.auth.userData.subscribe({
        next: (userData)=>{
          if(this.auth.userData.getValue() != null){
            this.isLogin.set(true);
          }else{
            this.isLogin.set(false);
          }
        }
      })
    }
    logout(){
      localStorage.removeItem("userToken");
      this.auth.userData.next(null);
      this.router.navigate(['/login']);
    }

    useLanguage(language: string): void{
      localStorage.setItem('language',language);
      this.translate.use(language);
      if(language === 'ar'){
        document.documentElement.dir = 'rtl';
      }else{
        document.documentElement.dir = 'ltr';
      }
    }
}
