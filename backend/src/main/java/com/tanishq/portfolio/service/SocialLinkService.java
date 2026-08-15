package com.tanishq.portfolio.service;

import com.tanishq.portfolio.dto.SocialLinkRequest;
import com.tanishq.portfolio.exception.ResourceNotFoundException;
import com.tanishq.portfolio.model.SocialLink;
import com.tanishq.portfolio.repository.SocialLinkRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SocialLinkService {

    private final SocialLinkRepository socialLinkRepository;

    public SocialLinkService(SocialLinkRepository socialLinkRepository) {
        this.socialLinkRepository = socialLinkRepository;
    }

    public List<SocialLink> getAllSocialLinks() {
        return socialLinkRepository.findAllByOrderByDisplayOrderAsc();
    }

    public SocialLink createSocialLink(SocialLinkRequest request) {
        SocialLink link = new SocialLink();
        mapToEntity(link, request);
        return socialLinkRepository.save(link);
    }

    public SocialLink updateSocialLink(String id, SocialLinkRequest request) {
        SocialLink link = socialLinkRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Social link not found"));
        mapToEntity(link, request);
        return socialLinkRepository.save(link);
    }

    public void deleteSocialLink(String id) {
        if (!socialLinkRepository.existsById(id)) {
            throw new ResourceNotFoundException("Social link not found");
        }
        socialLinkRepository.deleteById(id);
    }

    private void mapToEntity(SocialLink link, SocialLinkRequest request) {
        link.setPlatform(request.getPlatform());
        link.setUrl(request.getUrl());
        link.setDisplayOrder(request.getDisplayOrder());
    }
}
