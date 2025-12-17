import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PlatformService } from '../services/platform/platform.service';

export const authGuard: CanActivateFn = (route, state) => {

  const router : Router = inject(Router);
  const platform : PlatformService = inject(PlatformService);


  if(platform.isBrowser()){
    if (localStorage.getItem('userToken')) {
    return true;
  }else {
    return router.createUrlTree(['/login']);
    }
  }
  return router.createUrlTree(['/login']);
};
