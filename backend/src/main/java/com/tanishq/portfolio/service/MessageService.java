package com.tanishq.portfolio.service;

import com.tanishq.portfolio.dto.MessageRequest;
import com.tanishq.portfolio.exception.ResourceNotFoundException;
import com.tanishq.portfolio.model.Message;
import com.tanishq.portfolio.repository.MessageRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MessageService {

    private final MessageRepository messageRepository;

    public MessageService(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    public Message createMessage(MessageRequest request) {
        Message message = new Message();
        message.setName(request.getName());
        message.setEmail(request.getEmail());
        message.setSubject(request.getSubject());
        message.setMessage(request.getMessage());
        message.setRead(false);
        return messageRepository.save(message);
    }

    public List<Message> getAllMessages() {
        return messageRepository.findAllByOrderByCreatedAtDesc();
    }

    public Message markAsRead(String id, boolean read) {
        Message message = messageRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Message not found"));
        message.setRead(read);
        return messageRepository.save(message);
    }

    public void deleteMessage(String id) {
        if (!messageRepository.existsById(id)) {
            throw new ResourceNotFoundException("Message not found");
        }
        messageRepository.deleteById(id);
    }

    public long countUnread() {
        return messageRepository.countByReadFalse();
    }
}
