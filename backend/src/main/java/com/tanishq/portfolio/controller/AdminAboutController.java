package com.tanishq.portfolio.controller;

import com.tanishq.portfolio.dto.AboutRequest;
import com.tanishq.portfolio.dto.ApiResponse;
import com.tanishq.portfolio.model.About;
import com.tanishq.portfolio.service.AboutService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/about")
public class AdminAboutController {

    private final AboutService aboutService;

    public AdminAboutController(AboutService aboutService) {
        this.aboutService = aboutService;
    }

    @PutMapping
    public ResponseEntity<About> updateAbout(@Valid @RequestBody AboutRequest request) {
        return ResponseEntity.ok(aboutService.updateAbout(request));
    }
}
