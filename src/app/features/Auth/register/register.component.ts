import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/Auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {

  private auth : AuthService = inject(AuthService);
  errorMessage = signal<string>("");
  private router : Router = inject(Router);
  isLoading = signal<boolean>(false);

  registerForm : FormGroup = new FormGroup({

    name: new FormControl(null , [Validators.required , Validators.minLength(3) , Validators.maxLength(15)]),
    email: new FormControl(null , [Validators.required , Validators.email]),
    password: new FormControl(null , [Validators.required , Validators.pattern(/^[A-Z][a-z0-9]{5,}$/)]),
    rePassword: new FormControl(null , [Validators.required , Validators.pattern(/^[A-Z][a-z0-9]{5,}$/)]),
    phone: new FormControl(null , [Validators.required , Validators.pattern(/^01[0125][0-9]{8}$/)]),

  } , this.confirmPassword);
  onSubmit(){
    if(this.registerForm.valid){
      this.isLoading.set(true);
      this.auth.registerAPI(this.registerForm.value).subscribe({
        next:(response)=>{
          console.log(response);
          if(response.message == 'success'){
            this.isLoading.set(false);
            this.router.navigate(['/login']);
          }
        },
        error:(err)=>{
          console.log(err);
          this.errorMessage.set(err.error.message) ;
          this.isLoading.set(false);
        }
      })
    }

  }

  confirmPassword( registerForm : AbstractControl){
    let password = registerForm.get('password')?.value;
    let rePassword = registerForm.get('rePassword')?.value;
    if(password == rePassword){
      return null;
    }else{
      return {notMatch : true};
    }
}
}
