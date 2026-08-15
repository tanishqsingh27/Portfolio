package com.tanishq.portfolio.repository;

import com.tanishq.portfolio.model.SocialLink;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface SocialLinkRepository extends MongoRepository<SocialLink, String> {
    List<SocialLink> findAllByOrderByDisplayOrderAsc();
}
