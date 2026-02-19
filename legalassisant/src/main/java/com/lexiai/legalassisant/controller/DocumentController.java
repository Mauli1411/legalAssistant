// package com.lexiai.legalassisant.controller;

// import com.lexiai.legalassisant.entity.Document;
// import com.lexiai.legalassisant.service.DocumentService;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;
// import org.springframework.web.multipart.MultipartFile;

// @RestController
// @RequestMapping("/api/docs")
// public class DocumentController {
//     private final DocumentService documentService;
//     public DocumentController(DocumentService s) { this.documentService = s; }

//     @PostMapping("/upload")
//     public ResponseEntity<?> upload(@RequestParam("file") MultipartFile file,
//                                     @RequestParam(value = "caseId", required = false) Long caseId) {
//         try {
//             Document d = documentService.store(file, caseId);
//             return ResponseEntity.ok(d);
//         } catch (Exception ex) {
//             return ResponseEntity.status(500).body("Upload failed: " + ex.getMessage());
//         }
//     }
// }
// package com.lexiai.legalassisant.controller;

// import com.lexiai.legalassisant.entity.Document;
// import com.lexiai.legalassisant.service.DocumentService;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;
// import org.springframework.web.multipart.MultipartFile;
// import java.util.List;

// @RestController
// @RequestMapping("/api/docs")
// // @CrossOrigin(origins = "*")
// //@CrossOrigin(originPatterns = "http://localhost:3000", allowCredentials = "true")

// public class DocumentController {

//     private final DocumentService documentService;

//     public DocumentController(DocumentService s) {
//         this.documentService = s;
//     }

//     // @PostMapping("/upload")
//     // public ResponseEntity<?> upload(
//     //         @RequestParam("file") MultipartFile file,
//     //         @RequestParam("userEmail") String userEmail,
//     //         @RequestParam(value = "caseId", required = false) Long caseId) {
//     //     try {
//     //         Document d = documentService.store(file, caseId, userEmail);
//     //         return ResponseEntity.ok(d);
//     //     } catch (Exception ex) {
//     //         return ResponseEntity.status(500).body("Upload failed: " + ex.getMessage());
//     //     }
//     // }
//    @PostMapping("/upload")
// public ResponseEntity<?> upload(
//         @RequestParam("file") MultipartFile file,
//         @RequestParam("userEmail") String userEmail,
//         @RequestParam(value = "caseId", required = false) Long caseId,
//         @RequestParam(value = "customName", required = false) String customName) {
//     try {
//         Document d = documentService.store(file, caseId, userEmail, customName);
//         return ResponseEntity.ok(d);
//     } catch (Exception ex) {
//         ex.printStackTrace(); // ✅ see exact cause in terminal
//         return ResponseEntity.status(500).body("Upload failed: " + ex.getMessage());
//     }
// }



//   @GetMapping("/by-user")
// public ResponseEntity<List<Document>> getDocumentsByUser(@RequestParam String email)
//  {
//         return ResponseEntity.ok(documentService.getDocumentsByUserEmail(email));
//     }
// }


package com.lexiai.legalassisant.controller;

import com.lexiai.legalassisant.entity.Document;
import com.lexiai.legalassisant.service.DocumentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/docs")
@CrossOrigin(origins = "http://localhost:3000") // ✅ enable frontend connection
public class DocumentController {

    private final DocumentService documentService;

    public DocumentController(DocumentService s) {
        this.documentService = s;
    }

    // ✅ Upload endpoint (with optional caseId and customName)
    @PostMapping("/upload")
    public ResponseEntity<?> upload(
            @RequestParam("file") MultipartFile file,
            @RequestParam("userEmail") String userEmail,
            @RequestParam(value = "caseId", required = false) Long caseId,
            @RequestParam(value = "customName", required = false) String customName) {
        try {
            Document d = documentService.store(file, caseId, userEmail, customName);

            // ✅ return file info + accessible URL
            return ResponseEntity.ok(new UploadResponse(
                    "File uploaded successfully!",
                    d.getFilename(),
                    "http://localhost:8080/" + d.getStoragePath()
            ));
        } catch (Exception ex) {
            ex.printStackTrace();
            return ResponseEntity.status(500).body("Upload failed: " + ex.getMessage());
        }
    }

    // ✅ Fetch all documents uploaded by logged-in user
    @GetMapping("/by-user")
    public ResponseEntity<List<Document>> getDocumentsByUser(@RequestParam String email) {
        return ResponseEntity.ok(documentService.getDocumentsByUserEmail(email));
    }

    // ✅ Small inner DTO for upload response
    record UploadResponse(String message, String filename, String url) {}
}
