package com.tanishq.portfolio.service;

import com.tanishq.portfolio.dto.AboutRequest;
import com.tanishq.portfolio.exception.ResourceNotFoundException;
import com.tanishq.portfolio.model.About;
import com.tanishq.portfolio.repository.AboutRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class AboutService {

    private final AboutRepository aboutRepository;

    public AboutService(AboutRepository aboutRepository) {
        this.aboutRepository = aboutRepository;
    }

    public About getAbout() {
        List<About> aboutList = aboutRepository.findAll();
        if (aboutList.isEmpty()) {
            throw new ResourceNotFoundException("About content not found");
        }
        return aboutList.get(0);
    }

    public About updateAbout(AboutRequest request) {
        About about;
        List<About> aboutList = aboutRepository.findAll();
        if (aboutList.isEmpty()) {
            about = new About();
        } else {
            about = aboutList.get(0);
        }

        about.setContent(request.getContent());
        about.setHeroTitle(request.getHeroTitle());
        about.setHeroSubtitle(request.getHeroSubtitle());
        about.setHeroDescription(request.getHeroDescription());
        about.setUpdatedAt(Instant.now());
        return aboutRepository.save(about);
    }
}
