package com.tanishq.portfolio.repository;

import com.tanishq.portfolio.model.Skill;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface SkillRepository extends MongoRepository<Skill, String> {
    List<Skill> findAllByOrderByDisplayOrderAsc();
}
