package com.tanishq.portfolio.controller;

import com.tanishq.portfolio.model.About;
import com.tanishq.portfolio.service.AboutService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/about")
public class AboutController {

    private final AboutService aboutService;

    public AboutController(AboutService aboutService) {
        this.aboutService = aboutService;
    }

    @GetMapping
    public ResponseEntity<About> getAbout() {
        return ResponseEntity.ok(aboutService.getAbout());
    }
}
