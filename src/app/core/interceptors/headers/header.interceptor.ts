import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { PlatformService } from '../../services/platform/platform.service';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {

  let platformService: PlatformService = inject(PlatformService);
  if (platformService.isBrowser()) {
    if(localStorage.getItem('userToken')){
      let interToken = { token : localStorage.getItem('userToken') || '' };
      req = req.clone({
        setHeaders: interToken
      });
    }
  }
  return next(req);
};
