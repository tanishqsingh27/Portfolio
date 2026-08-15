package com.tanishq.portfolio.controller;

import com.tanishq.portfolio.dto.ApiResponse;
import com.tanishq.portfolio.dto.EducationRequest;
import com.tanishq.portfolio.model.Education;
import com.tanishq.portfolio.service.EducationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/education")
public class AdminEducationController {

    private final EducationService educationService;

    public AdminEducationController(EducationService educationService) {
        this.educationService = educationService;
    }

    @PostMapping
    public ResponseEntity<Education> createEducation(@Valid @RequestBody EducationRequest request) {
        return ResponseEntity.ok(educationService.createEducation(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Education> updateEducation(
            @PathVariable String id,
            @Valid @RequestBody EducationRequest request
    ) {
        return ResponseEntity.ok(educationService.updateEducation(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> deleteEducation(@PathVariable String id) {
        educationService.deleteEducation(id);
        return ResponseEntity.ok(ApiResponse.success("Education deleted successfully", null));
    }
}
