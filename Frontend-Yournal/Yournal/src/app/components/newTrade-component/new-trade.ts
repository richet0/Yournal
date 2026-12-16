import { Component,inject ,signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder,FormGroup,ReactiveFormsModule,Validators } from '@angular/forms';
import { TradeService } from '../../services/trade.service';

import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Observable, of, switchMap } from 'rxjs';



@Component({
  imports: [CommonModule,ReactiveFormsModule],
  selector: 'app-new-trade',
  styleUrl: './new-trade.css',
  templateUrl: './new-trade.html',
})
export class NewTrade {
  private authService = inject(AuthService);
  private router = inject(Router);
  private formBuilder = inject(FormBuilder);
  private TradeService = inject(TradeService);


  isSubmiting = signal(false);

  tradeOutcome=[
    {result: 'Win'},
    {result: 'Loss'},
    {result: 'Break even'}
  ]
   goToHome(): void {
    this.router.navigate(['/']);
  }
  logout():void{
    this.authService.logout();
  }
  gotoDashboard():void{
    this.router.navigate(['/dashboard'])
  }
  newTradeForm: FormGroup = this.formBuilder.group({
    date:[''],
    pnl:[0,Validators.required],
    result:['',Validators.required],
    urlImage:[''],
    comentary:['',Validators.required]
  })

  selectedFile: File | null = null;
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  onSubmit(){

    if(this.isSubmiting()){
      return;
    }

    this.isSubmiting.set(true);
    

    if(this.newTradeForm.valid){
      const newTrade = this.newTradeForm.value;
      newTrade.date = new Date().toLocaleDateString('en-CA')
     if(newTrade.result === 'Break even'){
        newTrade.pnl = 0
     }
     if(newTrade.result === 'Loss'){
        newTrade.pnl = -Math.abs(Number(newTrade.pnl));
     }
      


     of(this.selectedFile).pipe(
      switchMap((file) => (file ? this.TradeService.uploadTradeImage(file) : of(null))),
      switchMap((imageUrl) => {
        newTrade.urlImage = imageUrl;
        return this.TradeService.newTrade(newTrade);
      })
    ).subscribe({
      next: () => {
        this.newTradeForm.reset();
        this.selectedFile = null;
        this.gotoDashboard();
      },
      error: (err) => console.error(err)
    });


     
      
   
    }
    
    }
  }
   
  


