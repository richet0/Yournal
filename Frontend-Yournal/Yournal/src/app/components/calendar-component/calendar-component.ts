import { Component, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe, isPlatformBrowser } from '@angular/common';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, switchMap } from 'rxjs';
import { TradeService } from '../../services/trade.service';
import { Trade } from '../../data/trade.model';

@Component({
  imports: [DatePipe, DecimalPipe],
  standalone:true,
  selector: 'app-calendar-component',
  styleUrl: './calendar-component.css',
  templateUrl: './calendar-component.html',
})
export class CalendarComponent {

  private tradeService = inject(TradeService);
  private platformId = inject(PLATFORM_ID);

  trades = toSignal(
    isPlatformBrowser(this.platformId)
      ? toObservable(this.tradeService.tradesUpdated).pipe(
        switchMap(()=>
        this.tradeService.getUserTrades().pipe(
          map((data)=>(Array.isArray(data) ? data : []))
        ))
        )
      : of([] as Trade[]),
    { initialValue: [] as Trade[] }
  );

  calendarDate = signal<Date>(new Date());

  dailyStatsMap = computed(() => {
    const map = new Map<string, { pnl: number; count: number }>();

    for (const trade of this.trades()) {
      if (!trade?.date) continue;
      const key = String(trade.date);
      const current = map.get(key) ?? { pnl: 0, count: 0 };

      map.set(key, {
        pnl: current.pnl + (Number(trade.pnl) || 0),
        count: current.count + 1,
      });
    }

    return map;
  });

  calendarDays = computed(() => {
    const ref = this.calendarDate();
    const year = ref.getFullYear();
    const month = ref.getMonth();

    const firstDayOfMonth = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Ajuste para que la semana empiece en Lunes (0 = Lun ... 6 = Dom)
    const startOffset = (firstDayOfMonth.getDay() + 6) % 7;

    const cells: Array<{
      day: number | null;
      dateStr: string;
      pnl: number;
      count: number;
    }> = [];

    for (let i = 0; i < startOffset; i++) {
      cells.push({ day: null, dateStr: '', pnl: 0, count: 0 });
    }

    const stats = this.dailyStatsMap();

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dayData = stats.get(dateStr);

      cells.push({
        day: d,
        dateStr,
        pnl: dayData ? dayData.pnl : 0,
        count: dayData ? dayData.count : 0,
      });
    }

    return cells;
  });

  prevMonth(): void {
    const d = this.calendarDate();
    this.calendarDate.set(new Date(d.getFullYear(), d.getMonth() - 1, 1));
  }

  nextMonth(): void {
    const d = this.calendarDate();
    this.calendarDate.set(new Date(d.getFullYear(), d.getMonth() + 1, 1));
  }
}




