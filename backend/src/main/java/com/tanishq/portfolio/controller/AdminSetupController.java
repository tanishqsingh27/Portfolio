package com.tanishq.portfolio.controller;

import com.tanishq.portfolio.model.Admin;
import com.tanishq.portfolio.repository.AdminRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/setup")
public class AdminSetupController {

    private static final Logger log = LoggerFactory.getLogger(AdminSetupController.class);

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${admin.email:admin@example.com}")
    private String adminEmail;

    @Value("${admin.name:Tanishq Kumar}")
    private String adminName;

    public AdminSetupController(AdminRepository adminRepository, PasswordEncoder passwordEncoder) {
        this.adminRepository = adminRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/reset-admin")
    public ResponseEntity<?> resetAdmin(@RequestBody(required = false) Map<String, String> body) {
        String pw = body != null ? body.get("password") : null;
        if (pw == null || pw.isBlank()) {
            pw = System.getenv("ADMIN_PASSWORD");
        }
        if (pw == null || pw.isBlank()) {
            // fallback to a safe default for local dev
            pw = "Tani0101";
        }

        Admin admin = adminRepository.findByEmail(adminEmail).orElse(new Admin());
        admin.setEmail(adminEmail);
        admin.setName(adminName);
        admin.setPassword(passwordEncoder.encode(pw));
        admin.setRole("ADMIN");
        adminRepository.save(admin);

        log.info("Admin password reset for {}", adminEmail);
        return ResponseEntity.ok(Map.of("ok", true, "email", adminEmail));
    }
}
