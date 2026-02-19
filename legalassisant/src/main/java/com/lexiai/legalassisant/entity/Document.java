// package com.lexiai.legalassisant.entity;

// import jakarta.persistence.*;
// import lombok.*;

// import java.time.LocalDateTime;

// @Entity
// @Table(name = "documents")
// @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
// public class Document {
//     @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     private String filename;
//     private String storagePath;
//     private String contentType;
//     private LocalDateTime uploadedAt;

//     @ManyToOne
//     @JoinColumn(name = "case_id")
//     private CaseEntity relatedCase;
// }
package com.lexiai.legalassisant.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "documents")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Document {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String filename;
    private String storagePath;
    private String contentType;
    private LocalDateTime uploadedAt;

    @ManyToOne
    @JoinColumn(name = "case_id")
    private CaseEntity relatedCase;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;   // ✅ Linked to the logged-in user (lawyer)
}

