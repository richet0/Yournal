import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FormBuilder,FormGroup,ReactiveFormsModule,Validators } from '@angular/forms';
import {Router, RouterLink} from '@angular/router'

@Component({
  imports: [ReactiveFormsModule,RouterLink],
  selector: 'app-login-component',
  styleUrl: './login-component.css',
  templateUrl: './login-component.html',
})
export class LoginComponent {

  private authService = inject(AuthService);
  private fb = inject(FormBuilder);
  private router = inject(Router);


  errorMessage = signal<string | null>(null);

  LoginForm: FormGroup = this.fb.group({
    username:['', Validators.required],
    password:['',Validators.required]
  })

  onSubmit(){
    if(this.LoginForm.valid){
     const cretendials = {username : this.LoginForm.value.username, password:this.LoginForm.value.password}
      this.authService.login(cretendials).subscribe({
         next: (backendResponse)=>{
          this.LoginForm.reset();
          this.router.navigate(['/dashboard']);
        },
        error :(err) => {
          console.error(err)
        
         const error = typeof err.error ==='string'
          ? err.error : 'User or password incorrect'
          this.errorMessage.set(error)

          this.LoginForm.reset();
        }
      })

    }
  }
}
