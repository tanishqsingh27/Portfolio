package com.tanishq.portfolio.repository;

import com.tanishq.portfolio.model.About;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface AboutRepository extends MongoRepository<About, String> {
}
