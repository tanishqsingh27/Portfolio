package com.tanishq.portfolio.controller;

import com.tanishq.portfolio.dto.AchievementRequest;
import com.tanishq.portfolio.dto.ApiResponse;
import com.tanishq.portfolio.model.Achievement;
import com.tanishq.portfolio.service.AchievementService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/achievements")
public class AdminAchievementController {

    private final AchievementService achievementService;

    public AdminAchievementController(AchievementService achievementService) {
        this.achievementService = achievementService;
    }

    @PostMapping
    public ResponseEntity<Achievement> createAchievement(@Valid @RequestBody AchievementRequest request) {
        return ResponseEntity.ok(achievementService.createAchievement(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Achievement> updateAchievement(
            @PathVariable String id,
            @Valid @RequestBody AchievementRequest request
    ) {
        return ResponseEntity.ok(achievementService.updateAchievement(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> deleteAchievement(@PathVariable String id) {
        achievementService.deleteAchievement(id);
        return ResponseEntity.ok(ApiResponse.success("Achievement deleted successfully", null));
    }
}
