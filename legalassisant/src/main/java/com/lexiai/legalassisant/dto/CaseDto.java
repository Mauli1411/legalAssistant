package com.lexiai.legalassisant.dto;

import lombok.Data;

@Data
public class CaseDto {
    private String title;
    private String description;
    private String caseNumber;
    private Long ownerId;
}
