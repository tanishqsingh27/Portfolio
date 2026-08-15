package com.tanishq.portfolio.repository;

import com.tanishq.portfolio.model.Achievement;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface AchievementRepository extends MongoRepository<Achievement, String> {
    List<Achievement> findAllByOrderByDisplayOrderAsc();
}
