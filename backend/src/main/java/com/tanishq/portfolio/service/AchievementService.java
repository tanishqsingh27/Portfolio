package com.tanishq.portfolio.service;

import com.tanishq.portfolio.dto.AchievementRequest;
import com.tanishq.portfolio.exception.ResourceNotFoundException;
import com.tanishq.portfolio.model.Achievement;
import com.tanishq.portfolio.repository.AchievementRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AchievementService {

    private final AchievementRepository achievementRepository;

    public AchievementService(AchievementRepository achievementRepository) {
        this.achievementRepository = achievementRepository;
    }

    public List<Achievement> getAllAchievements() {
        return achievementRepository.findAllByOrderByDisplayOrderAsc();
    }

    public Achievement createAchievement(AchievementRequest request) {
        Achievement achievement = new Achievement();
        mapToEntity(achievement, request);
        return achievementRepository.save(achievement);
    }

    public Achievement updateAchievement(String id, AchievementRequest request) {
        Achievement achievement = achievementRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Achievement not found"));
        mapToEntity(achievement, request);
        return achievementRepository.save(achievement);
    }

    public void deleteAchievement(String id) {
        if (!achievementRepository.existsById(id)) {
            throw new ResourceNotFoundException("Achievement not found");
        }
        achievementRepository.deleteById(id);
    }

    public long countAll() {
        return achievementRepository.count();
    }

    private void mapToEntity(Achievement achievement, AchievementRequest request) {
        achievement.setTitle(request.getTitle());
        achievement.setDescription(request.getDescription());
        achievement.setDisplayOrder(request.getDisplayOrder());
    }
}
