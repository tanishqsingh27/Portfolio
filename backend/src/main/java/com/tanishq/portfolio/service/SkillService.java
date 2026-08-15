package com.tanishq.portfolio.service;

import com.tanishq.portfolio.dto.SkillRequest;
import com.tanishq.portfolio.exception.ResourceNotFoundException;
import com.tanishq.portfolio.model.Skill;
import com.tanishq.portfolio.repository.SkillRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SkillService {

    private final SkillRepository skillRepository;

    public SkillService(SkillRepository skillRepository) {
        this.skillRepository = skillRepository;
    }

    public List<Skill> getAllSkills() {
        return skillRepository.findAllByOrderByDisplayOrderAsc();
    }

    public Skill createSkill(SkillRequest request) {
        Skill skill = new Skill();
        mapToEntity(skill, request);
        return skillRepository.save(skill);
    }

    public Skill updateSkill(String id, SkillRequest request) {
        Skill skill = skillRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Skill not found"));
        mapToEntity(skill, request);
        return skillRepository.save(skill);
    }

    public void deleteSkill(String id) {
        if (!skillRepository.existsById(id)) {
            throw new ResourceNotFoundException("Skill not found");
        }
        skillRepository.deleteById(id);
    }

    public long countAll() {
        return skillRepository.count();
    }

    private void mapToEntity(Skill skill, SkillRequest request) {
        skill.setName(request.getName());
        skill.setCategory(request.getCategory());
        skill.setDisplayOrder(request.getDisplayOrder());
    }
}
