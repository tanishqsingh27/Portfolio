package com.tanishq.portfolio.service;

import com.tanishq.portfolio.exception.BadRequestException;
import com.tanishq.portfolio.exception.ResourceNotFoundException;
import com.tanishq.portfolio.model.Resume;
import com.tanishq.portfolio.repository.ResumeRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.Instant;
import java.util.List;

@Service
public class ResumeService {

    private final ResumeRepository resumeRepository;
    private final FileStorageService fileStorageService;

    public ResumeService(ResumeRepository resumeRepository, FileStorageService fileStorageService) {
        this.resumeRepository = resumeRepository;
        this.fileStorageService = fileStorageService;
    }

    public Resume getActiveResume() {
        return resumeRepository.findByActiveTrue()
                .orElseThrow(() -> new ResourceNotFoundException("No active resume found"));
    }

    public Resume uploadResume(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BadRequestException("Please select a PDF file to upload.");
        }

        resumeRepository.findAll().forEach(existing -> {
            existing.setActive(false);
            resumeRepository.save(existing);
        });

        String fileUrl = fileStorageService.uploadResume(file);

        Resume resume = new Resume();
        resume.setFileUrl(fileUrl);
        resume.setFileName(file.getOriginalFilename());
        resume.setUploadedAt(Instant.now());
        resume.setActive(true);
        return resumeRepository.save(resume);
    }

    public void deleteActiveResume() {
        Resume resume = getActiveResume();
        fileStorageService.deleteFile(resume.getFileUrl());
        resumeRepository.delete(resume);
    }

    public List<Resume> getAllResumes() {
        return resumeRepository.findAll();
    }
}
