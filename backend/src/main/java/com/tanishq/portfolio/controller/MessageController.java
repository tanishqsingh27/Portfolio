package com.tanishq.portfolio.controller;

import com.tanishq.portfolio.dto.ApiResponse;
import com.tanishq.portfolio.dto.MessageRequest;
import com.tanishq.portfolio.model.Message;
import com.tanishq.portfolio.service.MessageService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    private final MessageService messageService;

    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse> sendMessage(@Valid @RequestBody MessageRequest request) {
        Message message = messageService.createMessage(request);
        return ResponseEntity.ok(ApiResponse.success("Message sent successfully", message));
    }
}
