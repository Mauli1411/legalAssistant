package com.lexiai.legalassisant.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "meetings")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Meeting {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private String location;
    private String notes;

    @ManyToOne
    @JoinColumn(name = "case_id")
    private CaseEntity relatedCase;

    @ManyToOne
    @JoinColumn(name = "organizer_id")
    private User organizer;
}

