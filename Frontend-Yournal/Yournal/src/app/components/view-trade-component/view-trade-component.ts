import { Component, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, DatePipe, DecimalPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap, map, catchError, of } from 'rxjs';
import { TradeService } from '../../services/trade.service';
import {Trade} from '../../data/trade.model'
import { Router } from '@angular/router';

@Component({
  imports: [DatePipe, DecimalPipe, RouterLink],
  selector: 'app-view-trade-component',
  styleUrl: './view-trade-component.css',
  templateUrl: './view-trade-component.html',
})
export class ViewTradeComponent {
  private route = inject(ActivatedRoute);
  private tradeService = inject(TradeService);
  private platformId = inject(PLATFORM_ID);
  private router = inject(Router)

  trade = toSignal(
    isPlatformBrowser(this.platformId)
      ? this.route.paramMap.pipe(
          map((params) => Number(params.get('id'))),
          switchMap((id) =>
            this.tradeService.getTradeById(id).pipe(
              catchError((err) => {
                console.error('Error loading trade:', err);
                return of(null);
              })
            )
          )
        )
      : of(null),
    { initialValue: null as Trade | null }
  );

  gotoDashboard(){
    this.router.navigate(['/dashboard'])
  }
   goToHome(){
    this.router.navigate(['/'])
  }

}
