import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { inject, Inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  httpClient : HttpClient = inject(HttpClient);

  getAllProducts(page: number = 1, limit: number = 20): Observable<any>{
    return this.httpClient.get(`${environment.baseUrl}products?page=${page}&limit=${limit}`);
  }

  getSpecProduct(pId : string | null): Observable<any>{
    return this.httpClient.get(`${environment.baseUrl}products/${pId}`);
  }
}
