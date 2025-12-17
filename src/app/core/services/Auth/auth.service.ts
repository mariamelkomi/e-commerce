import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { jwtDecode } from 'jwt-decode';
import { User } from '../../interfaces/user';
import { PlatformService } from '../platform/platform.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  platformService : PlatformService = inject(PlatformService);
  userData = new BehaviorSubject<User | null>(null);

  constructor( private httpClient:HttpClient ) {
    if(this.platformService.isBrowser()){
      if(localStorage.getItem("userToken")){
        this.setUserData();
      }
    }
  }
  registerAPI(bodyData:object):Observable<any>
  {
    return this.httpClient.post(`${environment.baseUrl}auth/signup`, bodyData);
  }
  loginAPI(bodyData:object):Observable<any>
  {
    return this.httpClient.post(`${environment.baseUrl}auth/signin`, bodyData);
  }
  setUserData(){
    let encodedToken = localStorage.getItem("userToken") || "";
    if(encodedToken){
      this.userData.next(jwtDecode(encodedToken)) ;
    }
    console.log(this.userData.getValue());
  }
}

