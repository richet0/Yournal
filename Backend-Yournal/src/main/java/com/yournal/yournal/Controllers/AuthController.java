package com.yournal.yournal.Controllers;


import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.yournal.yournal.Auth.AuthResponse;
import com.yournal.yournal.Auth.LoginRequest;
import com.yournal.yournal.Auth.RegisterRequest;
import com.yournal.yournal.DTO.AuthDTO.Auth;
import com.yournal.yournal.DTO.AuthDTO.RefreshTokenRequest;
import com.yournal.yournal.Repositories.UserRepository;
import com.yournal.yournal.Services.AuthService;

import lombok.RequiredArgsConstructor;

@RestController 
@RequestMapping("/auth")
@RequiredArgsConstructor 
public class AuthController {
    private final UserRepository userRepository;
    private final AuthService authService;

@PostMapping("/login")
public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request){
    
    return ResponseEntity.ok(authService.login(request));

}

@PostMapping("/register")
public ResponseEntity<?> register(@RequestBody RegisterRequest request){
        try{
            return ResponseEntity.ok(authService.register(request));   
        }catch(IllegalArgumentException e){
            return ResponseEntity.status(HttpStatus.CONFLICT).body(e.getMessage());
        }
        
}
@PostMapping("/token-refresh")
public ResponseEntity<Auth>refreshToken(@RequestBody RefreshTokenRequest request){
    return ResponseEntity.ok(authService.refreshToken(request));
}

}
