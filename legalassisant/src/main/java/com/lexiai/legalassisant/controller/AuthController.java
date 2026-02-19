package com.lexiai.legalassisant.controller;

import com.lexiai.legalassisant.dto.AuthRequest;
import com.lexiai.legalassisant.dto.AuthResponse;
import com.lexiai.legalassisant.dto.RegisterRequest;
import com.lexiai.legalassisant.entity.User;
import com.lexiai.legalassisant.security.JwtUtil;
import com.lexiai.legalassisant.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;
    private final AuthenticationManager authManager;
    private final JwtUtil jwtUtil;

    public AuthController(UserService userService, AuthenticationManager authManager, JwtUtil jwtUtil) {
        this.userService = userService;
        this.authManager = authManager;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req) {
        User u = User.builder()
                .email(req.getEmail())
                .name(req.getName())
                .password(req.getPassword())
                .role(req.getRole() == null ? "LAWYER" : req.getRole())
                .build();
        User saved = userService.register(u);
        saved.setPassword(null); // do not return hashed password
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest req) {
        try {
            authManager.authenticate(new UsernamePasswordAuthenticationToken(req.getEmail(), req.getPassword()));
            User u = userService.findByEmail(req.getEmail());
            String token = jwtUtil.generateToken(u.getEmail());
            return ResponseEntity.ok(new AuthResponse(token));
        } catch (BadCredentialsException ex) {
            return ResponseEntity.status(401).body("Invalid credentials");
        }
    }
   

}

