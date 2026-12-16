import { Injectable,inject, signal } from "@angular/core"
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http"
import { Observable, tap } from "rxjs"
import { Trade } from "../data/trade.model"

@Injectable({
    providedIn: 'root'
})

export class TradeService{
    private http = inject(HttpClient)
    private apiUrl='/trade'
    tradesUpdated = signal(0);


    newTrade(trade : Trade): Observable<Trade>{
    
       return this.http.post<Trade>(`${this.apiUrl}/save`, trade);
        
    }
    deleteTrade(id :number ):Observable<any>{
        return this.http.post<void>(`${this.apiUrl}/delete/${id}`, null).pipe(
            tap(() => this.tradesUpdated.update((n) => n + 1))
        )
    }

    getDashboardMetrics(date : boolean):Observable<any>{
        const params =new HttpParams().set('date', date.toString())
        return this.http.get(this.apiUrl.concat('/metrics'), {params})
    }
    getUserTrades():Observable<Trade[]>{
        return this.http.get<Trade[]>(this.apiUrl.concat('/trades'))
    }
    getTradeById(id: number):Observable<any>{
        return this.http.post<void>(`${this.apiUrl}/getTrade/${id}`, null);
    }

    uploadTradeImage(image: File):Observable<string>{
        const imageForm = new FormData();
        imageForm.append('image', image);
        
        return this.http.post(`/image/save` , imageForm,{
            responseType:'text'
        })
    }

}

