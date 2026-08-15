package com.tanishq.portfolio.service;

import com.tanishq.portfolio.dto.EducationRequest;
import com.tanishq.portfolio.exception.ResourceNotFoundException;
import com.tanishq.portfolio.model.Education;
import com.tanishq.portfolio.repository.EducationRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EducationService {

    private final EducationRepository educationRepository;

    public EducationService(EducationRepository educationRepository) {
        this.educationRepository = educationRepository;
    }

    public List<Education> getAllEducation() {
        return educationRepository.findAllByOrderByDisplayOrderAsc();
    }

    public Education createEducation(EducationRequest request) {
        Education education = new Education();
        mapToEntity(education, request);
        return educationRepository.save(education);
    }

    public Education updateEducation(String id, EducationRequest request) {
        Education education = educationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Education not found"));
        mapToEntity(education, request);
        return educationRepository.save(education);
    }

    public void deleteEducation(String id) {
        if (!educationRepository.existsById(id)) {
            throw new ResourceNotFoundException("Education not found");
        }
        educationRepository.deleteById(id);
    }

    private void mapToEntity(Education education, EducationRequest request) {
        education.setInstitution(request.getInstitution());
        education.setDegree(request.getDegree());
        education.setStatus(request.getStatus());
        education.setDescription(request.getDescription());
        education.setDisplayOrder(request.getDisplayOrder());
    }
}
