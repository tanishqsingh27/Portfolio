package com.tanishq.portfolio.repository;

import com.tanishq.portfolio.model.Resume;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface ResumeRepository extends MongoRepository<Resume, String> {
    Optional<Resume> findByActiveTrue();
}
