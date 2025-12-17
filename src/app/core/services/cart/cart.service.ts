import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { sign } from 'crypto';
HttpClient
@Injectable({
  providedIn: 'root'
})
export class CartService {
  private httpClient : HttpClient = inject(HttpClient);
  public cartCount = new BehaviorSubject<number>(0);
  addToCart(pId : string | null) : Observable<any>{
    return this.httpClient.post(`${environment.baseUrl}cart`
    , { productId : pId }
    )
  }

  updateCart(pId : string , pCount : number) : Observable<any>{
    return this.httpClient.put(`${environment.baseUrl}cart/${pId}`
    , { count : pCount}
    )
  }

  getAllCartItems() : Observable<any>{
    return this.httpClient.get(`${environment.baseUrl}cart`)
  }

  removeSpecificCartItem(pId : string) : Observable<any>{
    return this.httpClient.delete(`${environment.baseUrl}cart/${pId}`
    )
  }

  clearCart() : Observable<any>{
    return this.httpClient.delete(`${environment.baseUrl}cart`
    )
  }
}
