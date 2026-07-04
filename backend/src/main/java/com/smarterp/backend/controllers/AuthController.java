package com.smarterp.backend.controllers;

import com.smarterp.backend.dto.UserRegistrationDto;
import com.smarterp.backend.dto.UserLoginDto;
import com.smarterp.backend.dto.AuthResponseDto;
import com.smarterp.backend.entities.User;
import com.smarterp.backend.repositories.UserRepository;
import com.smarterp.backend.security.JwtUtils;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtils jwtUtils;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody UserRegistrationDto registrationDto) {
        if (userRepository.existsByEmail(registrationDto.getEmail())) {
            return ResponseEntity.badRequest().body("Email already in use!");
        }
    
        // 1. Save the new user
        User user = new User();
        user.setName(registrationDto.getName());
        user.setEmail(registrationDto.getEmail());
        user.setPassword(passwordEncoder.encode(registrationDto.getPassword()));
        userRepository.save(user);
    
        // 2. Automatically generate token for immediate login
        String token = jwtUtils.generateToken(user.getEmail()); 
        
        // 3. Return the token directly to the frontend
        return ResponseEntity.ok(new AuthResponseDto(token, "Registration and Login successful!"));
    }
    
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@Valid @RequestBody UserLoginDto loginDto) {
        // Look up by passing the input into both name and email query slots
        User user = userRepository.findByNameOrEmail(loginDto.getUsernameOrEmail(), loginDto.getUsernameOrEmail())
            .orElseThrow(() -> new RuntimeException("User not found with provided username or email"));

        if (passwordEncoder.matches(loginDto.getPassword(), user.getPassword())) {
            String token = jwtUtils.generateToken(user.getEmail()); 
            return ResponseEntity.ok(new AuthResponseDto(token, "Login successful!"));
        }

        return ResponseEntity.badRequest().body("Invalid credentials");
    }
}