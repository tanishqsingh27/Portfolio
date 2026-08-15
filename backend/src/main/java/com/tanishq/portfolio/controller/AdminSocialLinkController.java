package com.tanishq.portfolio.controller;

import com.tanishq.portfolio.dto.ApiResponse;
import com.tanishq.portfolio.dto.SocialLinkRequest;
import com.tanishq.portfolio.model.SocialLink;
import com.tanishq.portfolio.service.SocialLinkService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/social-links")
public class AdminSocialLinkController {

    private final SocialLinkService socialLinkService;

    public AdminSocialLinkController(SocialLinkService socialLinkService) {
        this.socialLinkService = socialLinkService;
    }

    @PostMapping
    public ResponseEntity<SocialLink> createSocialLink(@Valid @RequestBody SocialLinkRequest request) {
        return ResponseEntity.ok(socialLinkService.createSocialLink(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<SocialLink> updateSocialLink(
            @PathVariable String id,
            @Valid @RequestBody SocialLinkRequest request
    ) {
        return ResponseEntity.ok(socialLinkService.updateSocialLink(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> deleteSocialLink(@PathVariable String id) {
        socialLinkService.deleteSocialLink(id);
        return ResponseEntity.ok(ApiResponse.success("Social link deleted successfully", null));
    }
}
