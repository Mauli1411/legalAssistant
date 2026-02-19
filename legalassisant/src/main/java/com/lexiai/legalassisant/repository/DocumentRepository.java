// package com.lexiai.legalassisant.repository;

// import com.lexiai.legalassisant.entity.Document;
// import org.springframework.data.jpa.repository.JpaRepository;

// public interface DocumentRepository extends JpaRepository<Document, Long> {}
// package com.lexiai.legalassisant.repository;

// import com.lexiai.legalassisant.entity.Document;
// import org.springframework.data.jpa.repository.JpaRepository;
// import java.util.List;

// public interface DocumentRepository extends JpaRepository<Document, Long> {
//     List<Document> findByUserEmail(String email); // ✅ Find docs by user email
// }


package com.lexiai.legalassisant.repository;

import com.lexiai.legalassisant.entity.Document;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DocumentRepository extends JpaRepository<Document, Long> {
    List<Document> findByUser_Email(String email); // ✅ Correct nested field reference
}

