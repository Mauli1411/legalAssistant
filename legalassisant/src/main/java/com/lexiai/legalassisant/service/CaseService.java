package com.lexiai.legalassisant.service;

import com.lexiai.legalassisant.entity.CaseEntity;
import com.lexiai.legalassisant.entity.User;
import com.lexiai.legalassisant.repository.CaseRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CaseService {
    private final CaseRepository repo;

    public CaseService(CaseRepository repo) {
        this.repo = repo;
    }

    public CaseEntity createCase(CaseEntity c, User lawyer) {
        c.setAssignedLawyer(lawyer);
        if (c.getStatus() == null) c.setStatus("OPEN");
        if (c.getHearingDate() == null) c.setHearingDate(LocalDateTime.now());
        return repo.save(c);
    }

    public List<CaseEntity> getCasesByLawyer(User lawyer) {
        return repo.findByAssignedLawyer(lawyer);
    }

    public List<CaseEntity> getAllCases() {
        return repo.findAll();
    }
    public CaseEntity getCaseById(Long id) {
    return repo.findById(id)
            .orElseThrow(() -> new RuntimeException("Case not found with ID: " + id));
}  
public void deleteCaseById(Long id) {
    if (!repo.existsById(id)) {
        throw new RuntimeException("Case not found with ID: " + id);
    }
repo.deleteById(id);
}



public CaseEntity updateCase(Long id, CaseEntity updatedCase) {
    CaseEntity existingCase = repo.findById(id)
            .orElseThrow(() -> new RuntimeException("Case not found with ID: " + id));

    // Update the fields
    existingCase.setTitle(updatedCase.getTitle());
    existingCase.setClientName(updatedCase.getClientName());
    existingCase.setDescription(updatedCase.getDescription());
    existingCase.setStatus(updatedCase.getStatus());
    existingCase.setHearingDate(updatedCase.getHearingDate());
    existingCase.setDocumentPath(updatedCase.getDocumentPath());

    return repo.save(existingCase);
}

}
