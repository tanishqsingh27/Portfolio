package com.tanishq.portfolio.service;

import com.tanishq.portfolio.dto.ProjectRequest;
import com.tanishq.portfolio.exception.ResourceNotFoundException;
import com.tanishq.portfolio.model.Project;
import com.tanishq.portfolio.repository.ProjectRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final FileStorageService fileStorageService;

    public ProjectService(ProjectRepository projectRepository, FileStorageService fileStorageService) {
        this.projectRepository = projectRepository;
        this.fileStorageService = fileStorageService;
    }

    public List<Project> getAllProjects() {
        return projectRepository.findAllByOrderByDisplayOrderAsc();
    }

    public Project getProjectById(String id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));
    }

    public Project createProject(ProjectRequest request) {
        Project project = mapToEntity(new Project(), request);
        project.setCreatedAt(Instant.now());
        project.setUpdatedAt(Instant.now());
        return projectRepository.save(project);
    }

    public Project updateProject(String id, ProjectRequest request) {
        Project project = getProjectById(id);
        mapToEntity(project, request);
        project.setUpdatedAt(Instant.now());
        return projectRepository.save(project);
    }

    public void deleteProject(String id) {
        Project project = getProjectById(id);
        if (project.getImageUrl() != null && !project.getImageUrl().isBlank()) {
            fileStorageService.deleteFile(project.getImageUrl());
        }
        projectRepository.delete(project);
    }

    public long countAll() {
        return projectRepository.count();
    }

    public long countFeatured() {
        return projectRepository.findAll().stream().filter(Project::isFeatured).count();
    }

    private Project mapToEntity(Project project, ProjectRequest request) {
        project.setTitle(request.getTitle());
        project.setDescription(request.getDescription());
        project.setDetailedDescription(request.getDetailedDescription());
        if (request.getImageUrl() != null) {
            project.setImageUrl(request.getImageUrl());
        }
        project.setTechnologies(request.getTechnologies());
        project.setFeatures(request.getFeatures());
        project.setGithubUrl(emptyToNull(request.getGithubUrl()));
        project.setLiveUrl(emptyToNull(request.getLiveUrl()));
        project.setStatus(request.getStatus());
        project.setFeatured(Boolean.TRUE.equals(request.getFeatured()));
        project.setDisplayOrder(request.getDisplayOrder());
        return project;
    }

    private String emptyToNull(String value) {
        return value == null || value.isBlank() ? null : value;
    }
}
