package com.tanishq.portfolio.controller;

import com.tanishq.portfolio.model.SocialLink;
import com.tanishq.portfolio.service.SocialLinkService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/social-links")
public class SocialLinkController {

    private final SocialLinkService socialLinkService;

    public SocialLinkController(SocialLinkService socialLinkService) {
        this.socialLinkService = socialLinkService;
    }

    @GetMapping
    public ResponseEntity<List<SocialLink>> getAllSocialLinks() {
        return ResponseEntity.ok(socialLinkService.getAllSocialLinks());
    }
}
