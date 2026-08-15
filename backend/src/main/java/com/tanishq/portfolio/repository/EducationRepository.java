package com.tanishq.portfolio.repository;

import com.tanishq.portfolio.model.Education;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface EducationRepository extends MongoRepository<Education, String> {
    List<Education> findAllByOrderByDisplayOrderAsc();
}
