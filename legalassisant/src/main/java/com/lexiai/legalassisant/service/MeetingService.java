// package com.lexiai.legalassisant.service;

// import com.lexiai.legalassisant.entity.Meeting;
// import com.lexiai.legalassisant.entity.User;
// import com.lexiai.legalassisant.repository.MeetingRepository;
// import com.lexiai.legalassisant.repository.UserRepository;
// import org.springframework.stereotype.Service;

// import java.time.LocalDateTime;
// import java.util.List;

// @Service
// public class MeetingService {
//     private final MeetingRepository meetingRepo;
//     private final UserRepository userRepo;

//     public MeetingService(MeetingRepository meetingRepo, UserRepository userRepo) {
//         this.meetingRepo = meetingRepo;
//         this.userRepo = userRepo;
//     }

//     public Meeting save(Meeting m, Long organizerId) {
//         User org = userRepo.findById(organizerId).orElse(null);
//         m.setOrganizer(org);
//         return meetingRepo.save(m);
//     }

//     public List<Meeting> findTodayForUser(Long userId) {
//         LocalDateTime start = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0).withNano(0);
//         LocalDateTime end = start.plusDays(1);
//         return meetingRepo.findByOrganizerIdAndStartTimeBetween(userId, start, end);
//     }

//     public List<Meeting> findAll() { return meetingRepo.findAll(); }
//     public Meeting saveByEmail(Meeting meeting, String email) {
//     User user = userRepo.findByEmail(email)
//             .orElseThrow(() -> new RuntimeException("User not found"));
//     meeting.setOrganizer(user);
//     return meetingRepo.save(meeting);
// }

// public List<Meeting> findTodayForUserByEmail(String email) {
//     User user = userRepo.findByEmail(email)
//             .orElseThrow(() -> new RuntimeException("User not found"));
//     return meetingRepo.findTodayMeetingsForUser(user.getId());
// }

// }


// package com.lexiai.legalassisant.service;

// import com.lexiai.legalassisant.entity.Meeting;
// import com.lexiai.legalassisant.entity.User;
// import com.lexiai.legalassisant.repository.MeetingRepository;
// import com.lexiai.legalassisant.repository.UserRepository;
// import org.springframework.stereotype.Service;

// import java.time.LocalDate;
// import java.time.LocalDateTime;
// import java.time.LocalTime;
// import java.util.List;

// @Service
// public class MeetingService {

//     private final MeetingRepository meetingRepository;
//     private final UserRepository userRepository;

//     public MeetingService(MeetingRepository meetingRepository, UserRepository userRepository) {
//         this.meetingRepository = meetingRepository;
//         this.userRepository = userRepository;
//     }

//     // ✅ Save meeting using organizer email
//     public Meeting saveByEmail(Meeting meeting, String email) {
//         User user = userRepository.findByEmail(email)
//                 .orElseThrow(() -> new RuntimeException("User not found"));
//         meeting.setOrganizer(user);
//         return meetingRepository.save(meeting);
//     }

//     // ✅ Fetch today's meetings using email
//     public List<Meeting> findTodayForUserByEmail(String email) {
//         User user = userRepository.findByEmail(email)
//                 .orElseThrow(() -> new RuntimeException("User not found"));

//         LocalDate today = LocalDate.now();
//         LocalDateTime startOfDay = today.atStartOfDay();
//         LocalDateTime endOfDay = today.atTime(LocalTime.MAX);

//         return meetingRepository.findByOrganizerIdAndStartTimeBetween(
//                 user.getId(), startOfDay, endOfDay
//         );
//     }

//     // Optional: fetch all meetings (for debugging or admin view)
//     public List<Meeting> findAll() {
//         return meetingRepository.findAll();
//     }
// }

package com.lexiai.legalassisant.service;

import com.lexiai.legalassisant.entity.Meeting;
import com.lexiai.legalassisant.entity.User;
import com.lexiai.legalassisant.repository.MeetingRepository;
import com.lexiai.legalassisant.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Service
public class MeetingService {

    private final MeetingRepository meetingRepository;
    private final UserRepository userRepository;

    public MeetingService(MeetingRepository meetingRepository, UserRepository userRepository) {
        this.meetingRepository = meetingRepository;
        this.userRepository = userRepository;
    }

    // ✅ Save meeting using organizer email
    public Meeting saveByEmail(Meeting meeting, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        meeting.setOrganizer(user);
        return meetingRepository.save(meeting);
    }

    // ✅ Fetch today's meetings using email
    public List<Meeting> findTodayForUserByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        LocalDate today = LocalDate.now();
        LocalDateTime startOfDay = today.atStartOfDay();
        LocalDateTime endOfDay = today.atTime(LocalTime.MAX);

        return meetingRepository.findByOrganizerIdAndStartTimeBetween(
                user.getId(), startOfDay, endOfDay
        );
    }

    // ✅ Fetch *all* meetings for a user by email
    public List<Meeting> findAllForUserByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return meetingRepository.findByOrganizerId(user.getId());
    }

    // Optional: fetch all meetings (for debugging or admin view)
    public List<Meeting> findAll() {
        return meetingRepository.findAll();
    }
    public void deleteMeeting(Long id) {
    meetingRepository.deleteById(id);
}

public List<Meeting> findMeetingsByFilter(String email, String filter) {
    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    LocalDate today = LocalDate.now();
    LocalDateTime start, end;

    switch (filter.toLowerCase()) {
        case "today":
            start = today.atStartOfDay();
            end = today.atTime(LocalTime.MAX);
            break;
        case "week":
            start = today.with(java.time.DayOfWeek.MONDAY).atStartOfDay();
            end = today.with(java.time.DayOfWeek.SUNDAY).atTime(LocalTime.MAX);
            break;
        case "month":
            start = today.withDayOfMonth(1).atStartOfDay();
            end = today.withDayOfMonth(today.lengthOfMonth()).atTime(LocalTime.MAX);
            break;
        default:
            return meetingRepository.findByOrganizerId(user.getId());
    }

    return meetingRepository.findByOrganizerIdAndStartTimeBetween(user.getId(), start, end);
}

}
