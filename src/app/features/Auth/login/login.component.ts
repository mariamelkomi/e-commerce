import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/Auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {


  private auth : AuthService = inject(AuthService);
  errorMessage = signal<string>("");
  private router : Router = inject(Router);
  isLoading = signal<boolean>(false);

  loginForm : FormGroup = new FormGroup({

    email: new FormControl(null , [Validators.required , Validators.email]),
    password: new FormControl(null , [Validators.required , Validators.pattern(/^[A-Z][a-z0-9]{5,}$/)]),

  } );
  onSubmit(){
    if(this.loginForm.valid){
      this.isLoading.set(true);
      this.auth.loginAPI(this.loginForm.value).subscribe({
        next:(response)=>{
          console.log(response);
          this.isLoading.set(false);
          localStorage.setItem("userToken" , response.token);
          this.auth.setUserData();
          this.router.navigate(['/home']);
        },
        error:(err)=>{
          console.log(err);
          this.errorMessage.set(err.error.message);
          this.isLoading.set(false);
        }
      })
    }

  }
}
