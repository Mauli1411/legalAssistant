// package com.lexiai.legalassisant.repository;

// import com.lexiai.legalassisant.entity.Meeting;
// import org.springframework.data.jpa.repository.JpaRepository;

// import java.time.LocalDateTime;
// import java.util.List;

// public interface MeetingRepository extends JpaRepository<Meeting, Long> {
//     List<Meeting> findByOrganizerIdAndStartTimeBetween(Long organizerId, LocalDateTime start, LocalDateTime end);
// }
package com.lexiai.legalassisant.repository;

import com.lexiai.legalassisant.entity.Meeting;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;

public interface MeetingRepository extends JpaRepository<Meeting, Long> {

    // ✅ Fetch meetings for a specific user within a time range (e.g., today)
    List<Meeting> findByOrganizerIdAndStartTimeBetween(Long organizerId, LocalDateTime start, LocalDateTime end);

    // ✅ Fetch all meetings for a specific user
    List<Meeting> findByOrganizerId(Long organizerId);
}
