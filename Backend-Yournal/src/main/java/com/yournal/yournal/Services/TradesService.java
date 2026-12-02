package com.yournal.yournal.Services;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.yournal.yournal.DTO.DashboardDTO;
import com.yournal.yournal.Models.Trade;
import com.yournal.yournal.Models.User;
import com.yournal.yournal.Repositories.TradesRepository;
import com.yournal.yournal.Repositories.UserRepository;

@Service 
public class TradesService {

    private final UserRepository userRepository;
    private final TradesRepository tradesRepository ;

    public TradesService(TradesRepository tradesRepository, UserRepository userRepository) {
        this.tradesRepository = tradesRepository;
        this.userRepository=userRepository;

    }

    public Trade saveTrade(Trade trade){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();

        User user = userRepository.findByUsername(username)
        .orElseThrow(()-> new RuntimeException("User not found"));
        trade.setUser(user);
        
       return tradesRepository.save(trade);
    }



    public void deleteTrade(Long id){
       tradesRepository.deleteById(id);
        
    }

    public DashboardDTO getMetrics(boolean date){
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
         User user = userRepository.findByUsername(username)
            .orElseThrow(() -> new UsernameNotFoundException("User not found: "));
        int netPnl =0;
        long winCount =0l;
        long lossCount=0l;
        long breakEvens=0l;
        double winRate=0.0;
        double winsPnl=0.0;
        double lossesPnl=0.0;
        double avgWin=0.0;
        double avgLoss=0.0;
        List<Trade> dateTrades;
            
     
    if(date==true){
    LocalDate thirtyDays = LocalDate.now().minusDays(30);

        List<Trade> thirtyDaysTrades = tradesRepository.findByUserAndDateAfter(user, thirtyDays);

         netPnl = thirtyDaysTrades.stream().mapToInt(Trade::getPnl).sum();
         winCount = thirtyDaysTrades.stream().filter(t->t.getResult().equalsIgnoreCase("Win")).count();
         lossCount= thirtyDaysTrades.stream().filter(t->t.getResult().equalsIgnoreCase("Loss")).count();
         breakEvens = thirtyDaysTrades.size()-(winCount + lossCount);
         winRate = (double) winCount/(thirtyDaysTrades.size()-breakEvens) * 100;
         winsPnl = thirtyDaysTrades.stream().filter(t->"Win".equals(t.getResult())).mapToDouble(Trade::getPnl).sum();
         lossesPnl = thirtyDaysTrades.stream().filter(t->"Loss".equals(t.getResult())).mapToDouble(Trade::getPnl).sum();
         avgWin = winsPnl/winCount;
         avgLoss = lossesPnl/lossCount;
         dateTrades=thirtyDaysTrades;
        
    }else{

        List<Trade>trades = tradesRepository.findByUser(user);
         netPnl = trades.stream().mapToInt(Trade::getPnl).sum();
         winCount = trades.stream().filter(t->t.getResult().equalsIgnoreCase("Win")).count();
         lossCount= trades.stream().filter(t->t.getResult().equalsIgnoreCase("Loss")).count();
         breakEvens = trades.size()-(winCount + lossCount);
         winRate = (double) winCount/(trades.size()-breakEvens) * 100;
         winsPnl = trades.stream().filter(t->"Win".equals(t.getResult())).mapToDouble(Trade::getPnl).sum();
         lossesPnl = trades.stream().filter(t->"Loss".equals(t.getResult())).mapToDouble(Trade::getPnl).sum();
         avgWin = winsPnl/winCount;
         avgLoss = lossesPnl/lossCount;
         dateTrades=trades;
         
            
    }
                
        DashboardDTO metrics = new DashboardDTO(netPnl, winRate, winCount, lossCount, avgWin, avgLoss, breakEvens,dateTrades);
        return metrics;
    }

    public List<Trade> getUserTrades(){
         String username = SecurityContextHolder.getContext().getAuthentication().getName();
         User user = userRepository.findByUsername(username)
            .orElseThrow(() -> new UsernameNotFoundException("User not found: "));

        List<Trade>allUserTrades = tradesRepository.findByUser(user);
            
       return allUserTrades;

    }
    public Trade getTrade (Long id){
        Optional<Trade>trade = tradesRepository.findById(id);
        return trade.get();
    }

}
