package com.tanishq.portfolio.dto;

import jakarta.validation.constraints.NotBlank;

public class AboutRequest {

    @NotBlank
    private String content;

    @NotBlank
    private String heroTitle;

    @NotBlank
    private String heroSubtitle;

    @NotBlank
    private String heroDescription;

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public String getHeroTitle() {
        return heroTitle;
    }

    public void setHeroTitle(String heroTitle) {
        this.heroTitle = heroTitle;
    }

    public String getHeroSubtitle() {
        return heroSubtitle;
    }

    public void setHeroSubtitle(String heroSubtitle) {
        this.heroSubtitle = heroSubtitle;
    }

    public String getHeroDescription() {
        return heroDescription;
    }

    public void setHeroDescription(String heroDescription) {
        this.heroDescription = heroDescription;
    }
}
