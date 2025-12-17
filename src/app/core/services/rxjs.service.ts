import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';
import { environment } from '../../../environments/environment.development';
HttpClient
@Injectable({
  providedIn: 'root'
})
export class RxjsService {


  private $products : Observable<any>|null = null;
  private httpClient : HttpClient = inject(HttpClient);
  shareProductsObservable() : Observable<any> {
    if (!this.$products) {
      this.$products = this.httpClient.get<any>(`${environment.baseUrl}products`).pipe(shareReplay(1));
    }
    return this.$products;
  }
}
