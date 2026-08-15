package com.tanishq.portfolio.repository;

import com.tanishq.portfolio.model.Project;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ProjectRepository extends MongoRepository<Project, String> {
    List<Project> findAllByOrderByDisplayOrderAsc();
}
