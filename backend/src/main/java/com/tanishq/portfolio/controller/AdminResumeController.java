package com.tanishq.portfolio.controller;

import com.tanishq.portfolio.dto.ApiResponse;
import com.tanishq.portfolio.model.Resume;
import com.tanishq.portfolio.service.ResumeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/admin/resume")
public class AdminResumeController {

    private final ResumeService resumeService;

    public AdminResumeController(ResumeService resumeService) {
        this.resumeService = resumeService;
    }

    @PostMapping
    public ResponseEntity<Resume> uploadResume(@RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(resumeService.uploadResume(file));
    }

    @DeleteMapping
    public ResponseEntity<ApiResponse> deleteResume() {
        resumeService.deleteActiveResume();
        return ResponseEntity.ok(ApiResponse.success("Resume deleted successfully", null));
    }
}
