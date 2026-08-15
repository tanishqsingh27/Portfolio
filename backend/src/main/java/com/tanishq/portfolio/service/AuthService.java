package com.tanishq.portfolio.service;

import com.tanishq.portfolio.dto.LoginRequest;
import com.tanishq.portfolio.dto.LoginResponse;
import com.tanishq.portfolio.model.Admin;
import com.tanishq.portfolio.repository.AdminRepository;
import com.tanishq.portfolio.security.JwtUtil;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final AdminRepository adminRepository;

    public AuthService(
            AuthenticationManager authenticationManager,
            JwtUtil jwtUtil,
            AdminRepository adminRepository
    ) {
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
        this.adminRepository = adminRepository;
    }

    public LoginResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        Admin admin = adminRepository.findByEmail(request.getEmail())
                .orElseThrow();

        String token = jwtUtil.generateToken(authentication.getName(), admin.getRole());
        return new LoginResponse(token, admin.getRole(), admin.getName());
    }
}
