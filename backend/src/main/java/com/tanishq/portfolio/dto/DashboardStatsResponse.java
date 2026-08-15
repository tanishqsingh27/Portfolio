package com.tanishq.portfolio.dto;

import java.util.List;

public class DashboardStatsResponse {

    private long totalProjects;
    private long featuredProjects;
    private long totalSkills;
    private long totalAchievements;
    private long unreadMessages;
    private List<Object> recentProjects;
    private List<Object> recentMessages;

    public long getTotalProjects() {
        return totalProjects;
    }

    public void setTotalProjects(long totalProjects) {
        this.totalProjects = totalProjects;
    }

    public long getFeaturedProjects() {
        return featuredProjects;
    }

    public void setFeaturedProjects(long featuredProjects) {
        this.featuredProjects = featuredProjects;
    }

    public long getTotalSkills() {
        return totalSkills;
    }

    public void setTotalSkills(long totalSkills) {
        this.totalSkills = totalSkills;
    }

    public long getTotalAchievements() {
        return totalAchievements;
    }

    public void setTotalAchievements(long totalAchievements) {
        this.totalAchievements = totalAchievements;
    }

    public long getUnreadMessages() {
        return unreadMessages;
    }

    public void setUnreadMessages(long unreadMessages) {
        this.unreadMessages = unreadMessages;
    }

    public List<Object> getRecentProjects() {
        return recentProjects;
    }

    public void setRecentProjects(List<Object> recentProjects) {
        this.recentProjects = recentProjects;
    }

    public List<Object> getRecentMessages() {
        return recentMessages;
    }

    public void setRecentMessages(List<Object> recentMessages) {
        this.recentMessages = recentMessages;
    }
}
