
// package com.lexiai.legalassisant.repository;

// import com.lexiai.legalassisant.entity.CaseEntity;
// import org.springframework.data.jpa.repository.JpaRepository;

// public interface CaseRepository extends JpaRepository<CaseEntity, Long> {}

// package com.lexiai.legalassisant.repository;

// import com.lexiai.legalassisant.entity.CaseEntity;
// import com.lexiai.legalassisant.entity.User;
// import org.springframework.data.jpa.repository.JpaRepository;
// import java.util.List;

// public interface CaseRepository extends JpaRepository<CaseEntity, Long> {
//     List<CaseEntity> findByAssignedLawyer(User lawyer);
// }
package com.lexiai.legalassisant.repository;

import com.lexiai.legalassisant.entity.CaseEntity;
import com.lexiai.legalassisant.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CaseRepository extends JpaRepository<CaseEntity, Long> {

    // 🔹 Find all cases assigned to a specific lawyer
    List<CaseEntity> findByAssignedLawyer(User lawyer);

    // 🔹 (Optional but explicit) Delete a case by ID
    void deleteById(Long id);
}
