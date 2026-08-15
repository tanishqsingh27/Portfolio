package com.tanishq.portfolio.service;

import com.tanishq.portfolio.dto.DashboardStatsResponse;
import com.tanishq.portfolio.model.Message;
import com.tanishq.portfolio.model.Project;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Service
public class DashboardService {

    private final ProjectService projectService;
    private final SkillService skillService;
    private final AchievementService achievementService;
    private final MessageService messageService;

    public DashboardService(
            ProjectService projectService,
            SkillService skillService,
            AchievementService achievementService,
            MessageService messageService
    ) {
        this.projectService = projectService;
        this.skillService = skillService;
        this.achievementService = achievementService;
        this.messageService = messageService;
    }

    public DashboardStatsResponse getStats() {
        DashboardStatsResponse stats = new DashboardStatsResponse();
        stats.setTotalProjects(projectService.countAll());
        stats.setFeaturedProjects(projectService.countFeatured());
        stats.setTotalSkills(skillService.countAll());
        stats.setTotalAchievements(achievementService.countAll());
        stats.setUnreadMessages(messageService.countUnread());

        List<Project> projects = projectService.getAllProjects();
        projects.sort(Comparator.comparing(Project::getUpdatedAt).reversed());
        stats.setRecentProjects(new ArrayList<>(projects.stream().limit(5).toList()));

        List<Message> messages = messageService.getAllMessages();
        stats.setRecentMessages(new ArrayList<>(messages.stream().limit(5).toList()));

        return stats;
    }
}
