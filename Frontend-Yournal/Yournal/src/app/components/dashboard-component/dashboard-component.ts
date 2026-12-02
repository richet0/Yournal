import { Component, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { TradeService } from '../../services/trade.service';
import { CommonModule, DecimalPipe, isPlatformBrowser } from '@angular/common';
import { DashboardDTO } from '../../data/dashboard.dto';
import { Trade } from '../../data/trade.model';
import { RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, combineLatest, map, of,switchMap } from 'rxjs';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import {CalendarComponent} from '../calendar-component/calendar-component'


@Component({
  imports: [DecimalPipe, CommonModule, RouterLink,CalendarComponent],
  selector: 'app-dashboard-component',
  styleUrl: './dashboard-component.css',
  templateUrl: './dashboard-component.html',
})
export class DashboardComponent {
  private authService = inject(AuthService); 
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);
  private tradeService = inject(TradeService);
 
  private defaultMetrics: DashboardDTO = {

    totalPnl: 0,
    winRate: 0,
    wins: 0,
    losses: 0,
    avgWin: 0,
    avgLoss: 0,
    breakEvens: 0,
    trades: []
  };


  goToRegister(): void {
    this.router.navigate(['/register']);
  }
  logout():void{
    this.authService.logout();
  }
  goToHome(): void {
    this.router.navigate(['/']);
  }
  goToNewTrade():void {
    this.router.navigate(['/newTrade']);
  }

  date = signal(false);
  
  metricsSignal = toSignal(
      isPlatformBrowser(this.platformId)
      ?combineLatest([
        toObservable(this.date),
        toObservable(this.tradeService.tradesUpdated)
      ])
        .pipe(
            switchMap(([isThirtyDays]) =>
              this.tradeService.getDashboardMetrics(isThirtyDays).pipe(
                map((data) => ({
            
                  totalPnl: Number.isFinite(data?.totalPnl) ? data.totalPnl : 0,
                  winRate: Number.isFinite(data?.winRate) ? data.winRate : 0,
                  wins: Number.isFinite(data?.wins) ? data.wins : 0,
                  losses: Number.isFinite(data?.losses) ? data.losses : 0,
                  avgWin: Number.isFinite(data?.avgWin) ? data.avgWin : 0,
                  avgLoss: Number.isFinite(data?.avgLoss) ? data.avgLoss : 0,
                  breakEvens: Number.isFinite(data?.breakEvens) ? data.breakEvens : 0,
                  trades: Array.isArray(data?.trades) ? data.trades : [],
                })),
                catchError((err) => {
                  console.error('Couldn´t load metrics', err);
                  return of(this.defaultMetrics);
                })
              )
            )
          )
        : of(this.defaultMetrics),
      { initialValue: this.defaultMetrics }
    );

  get metrics(): DashboardDTO {
    return this.metricsSignal();
  }

  pageSize = 5;
  currentPage = signal<number>(0);

  paginatedTrades = computed(() => {
    const start = this.currentPage() * this.pageSize;
    return this.metricsSignal().trades.slice(start, start + this.pageSize);
  });

  totalPages = computed(() => Math.ceil(this.metricsSignal().trades.length / this.pageSize));
  hasNextPage = computed(() => this.currentPage() + 1 < this.totalPages());
  hasPrevPage = computed(() => this.currentPage() > 0);
  trades = computed(() => this.metricsSignal().trades ?? []);
  nextPage(): void {
    if (this.hasNextPage()) {
      this.currentPage.update((page) => page + 1);
    }
  }

  prevPage(): void {
    if (this.hasPrevPage()) {
      this.currentPage.update((page) => page - 1);
    }
  }
  onDeleteTrade(id:number){
    this.tradeService.deleteTrade(id).subscribe({
      next : () =>{
        this.date.set(this.date());
      }
    });
  }
}