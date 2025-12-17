import { ActivatedRoute } from '@angular/router';
import { OrderService } from './../../../../core/services/order/order.service';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-order',
  imports: [ReactiveFormsModule],
  templateUrl: './order.component.html',
  styleUrl: './order.component.scss'
})
export class OrderComponent {

  orderService: OrderService = inject(OrderService);
  activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  cartId = signal<string | null>(null);
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((p)=>{
    this.cartId.set(p.get('cartId'));
  });
  }


  addressForm : FormGroup = new FormGroup({
    details: new FormControl(''),
    phone: new FormControl('', [Validators.required , Validators.pattern(/^01[0125][0-9]{8}$/)]),
    city: new FormControl(''),
  });

  checkout(){
    this.orderService.checkoutSession(this.cartId(), this.addressForm.value).subscribe(
      {
        next: (res)=>{
          console.log(res);
          window.location.href = res.session.url;
        },
        error: (err)=>{
          console.log(err);
        }
      }
    )
  }
}
