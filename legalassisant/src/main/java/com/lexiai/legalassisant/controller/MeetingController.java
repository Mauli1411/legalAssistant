// package com.lexiai.legalassisant.controller;

// import com.lexiai.legalassisant.dto.MeetingDto;
// import com.lexiai.legalassisant.entity.Meeting;
// import com.lexiai.legalassisant.service.MeetingService;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;

// @RestController
// @RequestMapping("/api/meetings")
// public class MeetingController {
//     private final MeetingService meetingService;
//     public MeetingController(MeetingService s) { this.meetingService = s; }

//     @PostMapping
//     public ResponseEntity<?> create(@RequestBody MeetingDto dto) {
//         Meeting m = Meeting.builder()
//                 .title(dto.getTitle())
//                 .startTime(dto.getStartTime())
//                 .endTime(dto.getEndTime())
//                 .location(dto.getLocation())
//                 .notes(dto.getNotes())
//                 .build();
//         Meeting saved = meetingService.save(m, dto.getOrganizerId());
//         return ResponseEntity.ok(saved);
//     }

//     @GetMapping("/today")
//     public ResponseEntity<?> today(@RequestParam Long userId) {
//         return ResponseEntity.ok(meetingService.findTodayForUser(userId));
//     }

//     @GetMapping
//     public List<Meeting> all() { return meetingService.findAll(); }
// }

// package com.lexiai.legalassisant.controller;

// import com.lexiai.legalassisant.dto.MeetingDto;
// import com.lexiai.legalassisant.entity.Meeting;
// import com.lexiai.legalassisant.service.MeetingService;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;
// import java.util.List;

// @RestController
// @RequestMapping("/api/meetings")
// public class MeetingController {

//     private final MeetingService meetingService;

//     public MeetingController(MeetingService s) {
//         this.meetingService = s;
//     }

//     @PostMapping
//     public ResponseEntity<?> create(@RequestBody MeetingDto dto) {
//         Meeting m = Meeting.builder()
//                 .title(dto.getTitle())
//                 .startTime(dto.getStartTime())
//                 .endTime(dto.getEndTime())
//                 .location(dto.getLocation())
//                 .notes(dto.getNotes())
//                 .build();

//         // ✅ Save by email instead of user ID
//         Meeting saved = meetingService.saveByEmail(m, dto.getOrganizerEmail());
//         return ResponseEntity.ok(saved);
//     }

//     @GetMapping("/today")
//     public ResponseEntity<?> today(@RequestParam String email) {
//         return ResponseEntity.ok(meetingService.findTodayForUserByEmail(email));
//     }

//     @GetMapping
//     public List<Meeting> all() {
//         return meetingService.findAll();
//     }
// }


package com.lexiai.legalassisant.controller;

import com.lexiai.legalassisant.dto.MeetingDto;
import com.lexiai.legalassisant.entity.Meeting;
import com.lexiai.legalassisant.service.MeetingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/meetings")
@CrossOrigin(origins = "http://localhost:5173") // ✅ Allow React frontend (adjust port if needed)
public class MeetingController {

    private final MeetingService meetingService;

    public MeetingController(MeetingService meetingService) {
        this.meetingService = meetingService;
    }

    // ✅ Create a new meeting — using organizerEmail instead of ID
    @PostMapping
    public ResponseEntity<?> create(@RequestBody MeetingDto dto) {
        try {
            Meeting meeting = Meeting.builder()
                    .title(dto.getTitle())
                    .startTime(dto.getStartTime())
                    .endTime(dto.getEndTime())
                    .location(dto.getLocation())
                    .notes(dto.getNotes())
                    .build();

            Meeting saved = meetingService.saveByEmail(meeting, dto.getOrganizerEmail());
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to save meeting: " + e.getMessage());
        }
    }

    // ✅ Fetch all meetings for logged-in user (by email)
    // @GetMapping
    // public ResponseEntity<?> getAllMeetingsForUser(@RequestParam String email) {
    //     try {
    //         List<Meeting> meetings = meetingService.findAllForUserByEmail(email);
    //         return ResponseEntity.ok(meetings);
    //     } catch (Exception e) {
    //         return ResponseEntity.badRequest().body("Error fetching meetings: " + e.getMessage());
    //     }
    // }
    // ✅ Fetch all meetings for logged-in user (by email)
@GetMapping("/user")
public ResponseEntity<?> getAllMeetingsForUser(@RequestParam String email) {
    try {
        List<Meeting> meetings = meetingService.findAllForUserByEmail(email);
        return ResponseEntity.ok(meetings);
    } catch (Exception e) {
        return ResponseEntity.badRequest().body("Error fetching meetings: " + e.getMessage());
    }
}


    // ✅ Fetch today's meetings for logged-in user (by email)
    @GetMapping("/today")
    public ResponseEntity<?> getTodayMeetings(@RequestParam String email) {
        try {
            return ResponseEntity.ok(meetingService.findTodayForUserByEmail(email));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error fetching today's meetings: " + e.getMessage());
        }
    }
    // ✅ Fetch all meetings for logged-in user (by email)

   // ✅ Mark as done (delete meeting)
@DeleteMapping("/{id}")
public ResponseEntity<?> deleteMeeting(@PathVariable Long id) {
    try {
        meetingService.deleteMeeting(id);
        return ResponseEntity.ok("Meeting deleted successfully");
    } catch (Exception e) {
        return ResponseEntity.badRequest().body("Error deleting meeting: " + e.getMessage());
    }
}

// ✅ Filter meetings (today/week/month)
@GetMapping("/filter")
public ResponseEntity<?> getMeetingsByFilter(@RequestParam String email, @RequestParam String filter) {
    try {
        List<Meeting> meetings = meetingService.findMeetingsByFilter(email, filter);
        return ResponseEntity.ok(meetings);
    } catch (Exception e) {
        return ResponseEntity.badRequest().body("Error fetching filtered meetings: " + e.getMessage());
    }
}


}
