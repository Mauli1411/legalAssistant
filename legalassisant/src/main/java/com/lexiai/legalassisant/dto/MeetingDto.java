// package com.lexiai.legalassisant.dto;

// import lombok.Data;

// import java.time.LocalDateTime;

// @Data
// public class MeetingDto {
//     private String title;
//     private LocalDateTime startTime;
//     private LocalDateTime endTime;
//     private String location;
//     private Long caseId;
//     private Long organizerId;
//     private String notes;
// }
package com.lexiai.legalassisant.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class MeetingDto {
    private String title;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private String location;
    private Long caseId;
    private String organizerEmail; // ✅ use email instead of ID
    private String notes;
}
