// package com.lexiai.legalassisant.entity;

// import jakarta.persistence.*;
// import lombok.*;

// import java.time.LocalDateTime;

// @Entity
// @Table(name = "cases")
// @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
// public class CaseEntity {
//     @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     private String title;

//     @Column(length=5000)
//     private String description;

//     private String caseNumber;

//     private LocalDateTime createdAt;

//     @ManyToOne
//     @JoinColumn(name = "owner_id")
//     private User owner;
// }

package com.lexiai.legalassisant.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "cases")
public class CaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String clientName;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String status; // e.g., "OPEN", "IN_PROGRESS", "CLOSED"

    private LocalDateTime hearingDate;

    @ManyToOne
    @JoinColumn(name = "lawyer_id")
    private User assignedLawyer;

    private String documentPath; // path to uploaded document (optional)

    // Constructors
    public CaseEntity() {}
    public CaseEntity(String title, String clientName, String description, String status, LocalDateTime hearingDate) {
        this.title = title;
        this.clientName = clientName;
        this.description = description;
        this.status = status;
        this.hearingDate = hearingDate;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getClientName() { return clientName; }
    public void setClientName(String clientName) { this.clientName = clientName; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getHearingDate() { return hearingDate; }
    public void setHearingDate(LocalDateTime hearingDate) { this.hearingDate = hearingDate; }

    public User getAssignedLawyer() { return assignedLawyer; }
    public void setAssignedLawyer(User assignedLawyer) { this.assignedLawyer = assignedLawyer; }

    public String getDocumentPath() { return documentPath; }
    public void setDocumentPath(String documentPath) { this.documentPath = documentPath; }
}
