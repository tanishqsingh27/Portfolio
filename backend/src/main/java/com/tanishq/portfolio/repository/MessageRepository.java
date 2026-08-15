package com.tanishq.portfolio.repository;

import com.tanishq.portfolio.model.Message;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface MessageRepository extends MongoRepository<Message, String> {
    List<Message> findAllByOrderByCreatedAtDesc();
    long countByReadFalse();
}
