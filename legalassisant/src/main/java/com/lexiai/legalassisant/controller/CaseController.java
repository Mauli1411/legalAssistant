// package com.lexiai.legalassisant.controller;

// import com.lexiai.legalassisant.dto.CaseDto;
// import com.lexiai.legalassisant.entity.CaseEntity;
// import com.lexiai.legalassisant.service.CaseService;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;

// @RestController
// @RequestMapping("/api/cases")
// public class CaseController {
//     private final CaseService caseService;
//     public CaseController(CaseService caseService) { this.caseService = caseService; }

//     @PostMapping
//     public ResponseEntity<?> create(@RequestBody CaseDto dto) {
//         CaseEntity c = CaseEntity.builder()
//                 .title(dto.getTitle())
//                 .description(dto.getDescription())
//                 .caseNumber(dto.getCaseNumber())
//                 .build();
//         CaseEntity saved = caseService.createCase(c, dto.getOwnerId());
//         return ResponseEntity.ok(saved);
//     }

//     @GetMapping
//     public List<CaseEntity> all() { return caseService.listAll(); }
// }

// package com.lexiai.legalassisant.controller;

// import com.lexiai.legalassisant.entity.CaseEntity;
// import com.lexiai.legalassisant.entity.User;
// import com.lexiai.legalassisant.service.CaseService;
// import com.lexiai.legalassisant.service.UserService;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;

// @RestController
// @RequestMapping("/api/cases")
// public class CaseController {
//     private final CaseService caseService;
//     private final UserService userService;

//     public CaseController(CaseService caseService, UserService userService) {
//         this.caseService = caseService;
//         this.userService = userService;
//     }

//     @PostMapping
//     public CaseEntity createCase(@RequestBody CaseEntity caseData, @RequestParam String lawyerEmail) {
//         User lawyer = userService.findByEmail(lawyerEmail);
//         return caseService.createCase(caseData, lawyer);
//     }

//     @GetMapping
//     public List<CaseEntity> allCases() {
//         return caseService.getAllCases();
//     }
    
// }

// package com.lexiai.legalassisant.controller;

// import com.lexiai.legalassisant.entity.CaseEntity;
// import com.lexiai.legalassisant.entity.User;
// import com.lexiai.legalassisant.service.CaseService;
// import com.lexiai.legalassisant.service.UserService;
// import com.lexiai.legalassisant.service.FileStorageService;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;
// import org.springframework.web.multipart.MultipartFile;

// import java.util.List;

// @RestController
// @RequestMapping("/api/cases")
// public class CaseController {

//     private final CaseService caseService;
//     private final UserService userService;
//     private final FileStorageService fileStorageService;

//     public CaseController(CaseService caseService, UserService userService, FileStorageService fileStorageService) {
//         this.caseService = caseService;
//         this.userService = userService;
//         this.fileStorageService = fileStorageService;
//     }

//     // ✅ 1. Create a case and assign lawyer
//     @PostMapping
//     public CaseEntity createCase(@RequestBody CaseEntity caseData, @RequestParam String lawyerEmail) {
//         User lawyer = userService.findByEmail(lawyerEmail);
//         return caseService.createCase(caseData, lawyer);
//     }

//     // ✅ 2. Get all cases
//     @GetMapping
//     public List<CaseEntity> allCases() {
//         return caseService.getAllCases();
//     }

//     // ✅ 3. Upload case document
//     @PostMapping("/{caseId}/upload")
//     public ResponseEntity<String> uploadCaseDocument(
//             @PathVariable Long caseId,
//             @RequestParam("file") MultipartFile file) {
//         try {
//             CaseEntity existingCase = caseService.getCaseById(caseId);
//             String filePath = fileStorageService.saveFile(file);
//             existingCase.setDocumentPath(filePath);
//             caseService.updateCase(caseId, existingCase);


//             return ResponseEntity.ok("✅ File uploaded successfully! Path: " + filePath);
//         } catch (Exception e) {
//             return ResponseEntity.status(500).body("❌ Upload failed: " + e.getMessage());
//         }
//     }
// }


package com.lexiai.legalassisant.controller;

import com.lexiai.legalassisant.entity.CaseEntity;
import com.lexiai.legalassisant.entity.User;
import com.lexiai.legalassisant.service.CaseService;
import com.lexiai.legalassisant.service.UserService;
import com.lexiai.legalassisant.service.FileStorageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.nio.file.Files;
import java.util.List;

@RestController
@RequestMapping("/api/cases")
public class CaseController {

    private final CaseService caseService;
    private final UserService userService;
    private final FileStorageService fileStorageService;

    public CaseController(CaseService caseService, UserService userService, FileStorageService fileStorageService) {
        this.caseService = caseService;
        this.userService = userService;
        this.fileStorageService = fileStorageService;
    }

    // ✅ 1. Create a case and assign lawyer
    // @PostMapping
    // public CaseEntity createCase(@RequestBody CaseEntity caseData, @RequestParam String lawyerEmail) {
    //     User lawyer = userService.findByEmail(lawyerEmail);
    //     return caseService.createCase(caseData, lawyer);
    // }
//     @PostMapping
// public ResponseEntity<CaseEntity> createCase(@RequestBody CaseEntity caseData) {
//     if (caseData.getAssignedLawyer() == null || caseData.getAssignedLawyer().getEmail() == null) {
//         return ResponseEntity.badRequest().build();
//     }
//     User lawyer = userService.findByEmail(caseData.getAssignedLawyer().getEmail());
//     CaseEntity created = caseService.createCase(caseData, lawyer);
//     return ResponseEntity.ok(created);
// }
@PostMapping
public ResponseEntity<?> createCase(
        @RequestBody CaseEntity caseData,
        @RequestParam(required = false) String lawyerEmail) {
    try {
        String email = lawyerEmail;

        // If frontend sends lawyerEmail as query param
        if (email == null && caseData.getAssignedLawyer() != null) {
            email = caseData.getAssignedLawyer().getEmail();
        }

        if (email == null) {
            return ResponseEntity.badRequest().body("❌ Lawyer email is required.");
        }

        User lawyer = userService.findByEmail(email);
        if (lawyer == null) {
            return ResponseEntity.badRequest().body("❌ Lawyer not found with email: " + email);
        }

        CaseEntity created = caseService.createCase(caseData, lawyer);
        return ResponseEntity.ok(created);
    } catch (Exception e) {
        return ResponseEntity.internalServerError().body("❌ Error creating case: " + e.getMessage());
    }
}


    // ✅ 2. Get all cases
    @GetMapping
    public List<CaseEntity> allCases() {
        return caseService.getAllCases();
    }

    // ✅ 3. Upload case document
    @PostMapping("/{caseId}/upload")
    public ResponseEntity<String> uploadCaseDocument(
            @PathVariable Long caseId,
            @RequestParam("file") MultipartFile file) {
        try {
            CaseEntity existingCase = caseService.getCaseById(caseId);
            String filePath = fileStorageService.saveFile(file);
            existingCase.setDocumentPath(filePath);
            caseService.updateCase(caseId, existingCase);
            return ResponseEntity.ok("✅ File uploaded successfully! Path: " + filePath);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("❌ Upload failed: " + e.getMessage());
        }
    }
  @DeleteMapping("/{id}")
public ResponseEntity<?> deleteCase(@PathVariable Long id) {
    try {
        caseService.deleteCaseById(id);
        return ResponseEntity.ok("Case deleted successfully.");
    } catch (Exception e) {
        return ResponseEntity.status(500).body("Error deleting case: " + e.getMessage());
    }
}


    // ✅ 4. View or Download case document
    @GetMapping("/{caseId}/file")
    public ResponseEntity<?> getCaseFile(
            @PathVariable Long caseId,
            @RequestParam(defaultValue = "view") String action) {
        try {
            CaseEntity existingCase = caseService.getCaseById(caseId);

            if (existingCase.getDocumentPath() == null) {
                return ResponseEntity.badRequest().body("❌ No document uploaded for this case.");
            }

            File file = new File(existingCase.getDocumentPath());
            if (!file.exists()) {
                return ResponseEntity.notFound().build();
            }

            String mimeType = Files.probeContentType(file.toPath());
            if (mimeType == null) mimeType = "application/octet-stream";

            byte[] fileBytes = Files.readAllBytes(file.toPath());

            String contentDisposition = action.equalsIgnoreCase("download")
                    ? "attachment"
                    : "inline";

            return ResponseEntity.ok()
                    .header("Content-Disposition", contentDisposition + "; filename=\"" + file.getName() + "\"")
                    .header("Content-Type", mimeType)
                    .body(fileBytes);

        } catch (Exception e) {
            return ResponseEntity.status(500).body("❌ Error handling file: " + e.getMessage());
        }
    }
}
