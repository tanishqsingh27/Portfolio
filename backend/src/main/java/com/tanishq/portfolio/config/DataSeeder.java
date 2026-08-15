package com.tanishq.portfolio.config;

import com.tanishq.portfolio.model.*;
import com.tanishq.portfolio.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.Arrays;
import java.util.List;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardOpenOption;
import java.security.SecureRandom;
import java.util.Base64;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final AdminRepository adminRepository;
    private final ProjectRepository projectRepository;
    private final SkillRepository skillRepository;
    private final AchievementRepository achievementRepository;
    private final EducationRepository educationRepository;
    private final SocialLinkRepository socialLinkRepository;
    private final AboutRepository aboutRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${admin.email}")
    private String adminEmail;

    @Value("${admin.password}")
    private String adminPassword;

    @Value("${admin.name}")
    private String adminName;

    public DataSeeder(
            AdminRepository adminRepository,
            ProjectRepository projectRepository,
            SkillRepository skillRepository,
            AchievementRepository achievementRepository,
            EducationRepository educationRepository,
            SocialLinkRepository socialLinkRepository,
            AboutRepository aboutRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.adminRepository = adminRepository;
        this.projectRepository = projectRepository;
        this.skillRepository = skillRepository;
        this.achievementRepository = achievementRepository;
        this.educationRepository = educationRepository;
        this.socialLinkRepository = socialLinkRepository;
        this.aboutRepository = aboutRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seedAdmin();
        seedAbout();
        seedProjects();
        seedSkills();
        seedAchievements();
        seedEducation();
        seedSocialLinks();
    }

    private void seedAdmin() {
        if (adminRepository.existsByEmail(adminEmail)) {
            return;
        }
        String finalPassword = adminPassword;
        boolean generated = false;
        if (finalPassword == null || finalPassword.isBlank()) {
            finalPassword = generateSecurePassword();
            generated = true;
        }

        Admin admin = new Admin();
        admin.setEmail(adminEmail);
        admin.setPassword(passwordEncoder.encode(finalPassword));
        admin.setName(adminName);
        admin.setRole("ADMIN");
        adminRepository.save(admin);

        if (generated) {
            Path out = Paths.get("backend-admin-password.txt");
            try {
                Files.writeString(out, finalPassword, StandardOpenOption.CREATE, StandardOpenOption.TRUNCATE_EXISTING);
                log.info("Admin account created for {}. Generated password written to {} (ignored by git).", adminEmail, out.toAbsolutePath());
            } catch (IOException e) {
                log.warn("Admin account created for {} but failed to write password file: {}", adminEmail, e.getMessage());
            }
        } else {
            log.info("Admin account created for {}", adminEmail);
        }
    }

    private String generateSecurePassword() {
        SecureRandom sr = new SecureRandom();
        byte[] bytes = new byte[16];
        sr.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    private void seedAbout() {
        if (aboutRepository.count() > 0) {
            return;
        }

        About about = new About();
        about.setHeroTitle("Hi, I'm Tanishq Kumar");
        about.setHeroSubtitle("Computer Science Student & Full-Stack Developer");
        about.setHeroDescription(
                "I build full-stack and AI-powered applications with Java, Spring Boot, React, Node.js, and MongoDB."
        );
        about.setContent(
                "I am a third-year Computer Science student with strong foundations in data structures, algorithms, " +
                "object-oriented programming, and full-stack development. I enjoy turning ideas into useful products, " +
                "from dependable REST APIs to polished web experiences.\n\n" +
                "I am pursuing a B.E. in Computer Science and Engineering at The National Institute of Engineering, " +
                "Mysore, with a 9.17 CGPA through my fifth semester. I have solved 350+ coding problems and am especially " +
                "interested in backend engineering, AI-enabled products, and software systems that make everyday work easier."
        );
        about.setUpdatedAt(Instant.now());
        aboutRepository.save(about);
    }

    private void seedProjects() {
        if (projectRepository.count() > 0) {
            return;
        }

        Project p1 = new Project();
        p1.setTitle("Food Delivery Platform");
        p1.setDescription("A full-stack food delivery platform with ordering, payments, and an admin dashboard.");
        p1.setDetailedDescription(
                "A React and Spring Boot application with 15+ REST APIs, JWT authentication, role-based access control, " +
                "Razorpay payments, and live order tracking."
        );
        p1.setTechnologies(Arrays.asList(
                "React", "Java", "Spring Boot", "MongoDB", "Razorpay"
        ));
        p1.setFeatures(Arrays.asList(
                "15+ REST APIs for orders and payments",
                "JWT authentication across two user roles",
                "Razorpay payment integration",
                "Inventory management and real-time order tracking"
        ));
        p1.setStatus("Completed");
        p1.setFeatured(true);
        p1.setDisplayOrder(1);

        Project p2 = new Project();
        p2.setTitle("AIMate");
        p2.setDescription("An AI-powered productivity assistant for tasks, meetings, and email workflows.");
        p2.setDetailedDescription(
                "A MERN productivity application that brings task management, meeting transcription, email automation, " +
                "analytics, and AI content generation into one workspace."
        );
        p2.setTechnologies(Arrays.asList(
                "React", "Node.js", "MongoDB", "OpenAI", "Whisper"
        ));
        p2.setFeatures(Arrays.asList(
                "GPT-4 and Whisper integrations",
                "Task, meeting, and email modules",
                "Analytics for five productivity metrics",
                "Automated content and workflow assistance"
        ));
        p2.setStatus("Completed");
        p2.setFeatured(true);
        p2.setDisplayOrder(2);

        Project p3 = new Project();
        p3.setTitle("E-Commerce CI/CD Pipeline");
        p3.setDescription(
                "A containerized e-commerce app delivered through an automated CI/CD workflow."
        );
        p3.setDetailedDescription(
                "An e-commerce application packaged with Docker and Docker Compose, with Jenkins automating its build and deployment process."
        );
        p3.setTechnologies(Arrays.asList(
                "Docker", "Docker Compose", "Jenkins", "GitHub"
        ));
        p3.setFeatures(Arrays.asList(
                "Containerized application environment",
                "Docker Compose orchestration",
                "Automated Jenkins build and deployment"
        ));
        p3.setStatus("Completed");
        p3.setFeatured(true);
        p3.setDisplayOrder(3);

        projectRepository.saveAll(List.of(p1, p2, p3));
    }

    private void seedSkills() {
        if (skillRepository.count() > 0) {
            return;
        }

        List<Skill> skills = List.of(
                skill("Java", "Languages", 1),
                skill("Python", "Languages", 2),
                skill("JavaScript", "Languages", 3),
                skill("React", "Frontend", 4),
                skill("HTML", "Frontend", 5),
                skill("CSS", "Frontend", 6),
                skill("Spring Boot", "Backend", 7),
                skill("Spring Security", "Backend", 8),
                skill("Node.js", "Backend", 9),
                skill("Express.js", "Backend", 10),
                skill("MongoDB", "Database", 11),
                skill("MySQL", "Database", 12),
                skill("Docker", "DevOps & Cloud", 13),
                skill("Jenkins", "DevOps & Cloud", 14),
                skill("Git", "DevOps & Cloud", 15),
                skill("GitHub", "DevOps & Cloud", 16),
                skill("GitHub", "DevOps & Cloud", 17),
                skill("Figma", "Tools", 18)
        );
        skillRepository.saveAll(skills);
    }

    private Skill skill(String name, String category, int order) {
        Skill skill = new Skill();
        skill.setName(name);
        skill.setCategory(category);
        skill.setDisplayOrder(order);
        return skill;
    }

    private void seedAchievements() {
        if (achievementRepository.count() > 0) {
            return;
        }

        Achievement a1 = new Achievement();
        a1.setTitle("350+");
        a1.setDescription("DSA problems solved across LeetCode and GeeksforGeeks");
        a1.setDisplayOrder(1);

        Achievement a2 = new Achievement();
        a2.setTitle("1st");
        a2.setDescription("Prize in the NIE debate competition, leading a team of four");
        a2.setDisplayOrder(2);

        achievementRepository.saveAll(List.of(a1, a2));
    }

    private void seedEducation() {
        if (educationRepository.count() > 0) {
            return;
        }

        Education education = new Education();
        education.setInstitution("The National Institute of Engineering, Mysore");
        education.setDegree("B.E. Computer Science and Engineering");
        education.setStatus("September 2023 - May 2027");
        education.setDescription("9.17 CGPA through 5th semester");
        education.setDisplayOrder(1);
        educationRepository.save(education);
    }

    private void seedSocialLinks() {
        if (socialLinkRepository.count() > 0) {
            return;
        }

        List<SocialLink> links = List.of(
                link("GitHub", "https://github.com/tanishqsingh27", 1),
                link("Email", "mailto:tanishqkumar3875@gmail.com", 2)
        );
        socialLinkRepository.saveAll(links);
        log.info("Social links seeded with placeholders. Update them from Admin > Social Links.");
    }

    private SocialLink link(String platform, String url, int order) {
        SocialLink link = new SocialLink();
        link.setPlatform(platform);
        link.setUrl(url);
        link.setDisplayOrder(order);
        return link;
    }
}
