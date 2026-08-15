package com.tanishq.portfolio.controller;

import com.tanishq.portfolio.model.Resume;
import com.tanishq.portfolio.service.ResumeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/resume")
public class ResumeController {

    private final ResumeService resumeService;

    public ResumeController(ResumeService resumeService) {
        this.resumeService = resumeService;
    }

    @GetMapping
    public ResponseEntity<Resume> getActiveResume() {
        return ResponseEntity.ok(resumeService.getActiveResume());
    }
}
