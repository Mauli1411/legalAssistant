// package com.lexiai.legalassisant.service;

// import com.lexiai.legalassisant.entity.CaseEntity;
// import com.lexiai.legalassisant.entity.Document;
// import com.lexiai.legalassisant.repository.CaseRepository;
// import com.lexiai.legalassisant.repository.DocumentRepository;
// import org.springframework.beans.factory.annotation.Value;
// import org.springframework.stereotype.Service;
// import org.springframework.util.StringUtils;
// import org.springframework.web.multipart.MultipartFile;

// import java.io.*;
// import java.nio.file.*;
// import java.time.LocalDateTime;

// @Service
// public class DocumentService {
//     private final DocumentRepository docRepo;
//     private final CaseRepository caseRepo;
//     private final Path uploadDir;

//     public DocumentService(DocumentRepository docRepo, CaseRepository caseRepo,
//                            @Value("${file.upload-dir:./uploads}") String uploadDirPath) throws IOException {
//         this.docRepo = docRepo;
//         this.caseRepo = caseRepo;
//         this.uploadDir = Paths.get(uploadDirPath).toAbsolutePath().normalize();
//         Files.createDirectories(this.uploadDir);
//     }

//     public Document store(MultipartFile file, Long caseId) throws IOException {
//         String filename = StringUtils.cleanPath(file.getOriginalFilename());
//         Path target = this.uploadDir.resolve(filename);
//         try (InputStream is = file.getInputStream()) {
//             Files.copy(is, target, StandardCopyOption.REPLACE_EXISTING);
//         }
//         CaseEntity c = null;
//         if (caseId != null) c = caseRepo.findById(caseId).orElse(null);
//         Document doc = Document.builder()
//                 .filename(filename)
//                 .storagePath(target.toString())
//                 .contentType(file.getContentType())
//                 .uploadedAt(LocalDateTime.now())
//                 .relatedCase(c)
//                 .build();
//         return docRepo.save(doc);
//     }
// }
// package com.lexiai.legalassisant.service;

// import com.lexiai.legalassisant.entity.CaseEntity;
// import com.lexiai.legalassisant.entity.Document;
// import com.lexiai.legalassisant.entity.User;
// import com.lexiai.legalassisant.repository.CaseRepository;
// import com.lexiai.legalassisant.repository.DocumentRepository;
// import com.lexiai.legalassisant.repository.UserRepository;
// import org.springframework.beans.factory.annotation.Value;
// import org.springframework.stereotype.Service;
// import org.springframework.util.StringUtils;
// import org.springframework.web.multipart.MultipartFile;

// import java.io.*;
// import java.nio.file.*;
// import java.time.LocalDateTime;
// import java.util.List;

// @Service
// public class DocumentService {

//     private final DocumentRepository docRepo;
//     private final CaseRepository caseRepo;
//     private final UserRepository userRepo;
//     private final Path uploadDir;

//     public DocumentService(DocumentRepository docRepo, CaseRepository caseRepo, UserRepository userRepo,
//                            @Value("${file.upload-dir:./uploads}") String uploadDirPath) throws IOException {
//         this.docRepo = docRepo;
//         this.caseRepo = caseRepo;
//         this.userRepo = userRepo;
//         this.uploadDir = Paths.get(uploadDirPath).toAbsolutePath().normalize();
//         Files.createDirectories(this.uploadDir);
//     }

//     public Document store(MultipartFile file, Long caseId, String userEmail) throws IOException {
//         String filename = StringUtils.cleanPath(file.getOriginalFilename());
//         Path target = this.uploadDir.resolve(filename);
//         Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);

//         CaseEntity c = null;
//         if (caseId != null) {
//             c = caseRepo.findById(caseId).orElse(null);
//         }

//         User user = userRepo.findByEmail(userEmail)
//                 .orElseThrow(() -> new RuntimeException("User not found"));

//         Document doc = Document.builder()
//                 .filename(filename)
//                 .storagePath(target.toString())
//                 .contentType(file.getContentType())
//                 .uploadedAt(LocalDateTime.now())
//                 .relatedCase(c)
//                 .user(user)
//                 .build();

//         return docRepo.save(doc);
//     }

//     public List<Document> getDocumentsByUserEmail(String email) {
//         return docRepo.findByUserEmail(email);
//     }
// }



// package com.lexiai.legalassisant.service;

// import com.lexiai.legalassisant.entity.CaseEntity;
// import com.lexiai.legalassisant.entity.Document;
// import com.lexiai.legalassisant.entity.User;
// import com.lexiai.legalassisant.repository.CaseRepository;
// import com.lexiai.legalassisant.repository.DocumentRepository;
// import com.lexiai.legalassisant.repository.UserRepository;
// import org.springframework.beans.factory.annotation.Value;
// import org.springframework.stereotype.Service;
// import org.springframework.util.StringUtils;
// import org.springframework.web.multipart.MultipartFile;

// import java.io.IOException;
// import java.nio.file.*;
// import java.time.LocalDateTime;
// import java.util.List;
// import java.util.UUID;

// @Service
// public class DocumentService {

//     private final DocumentRepository docRepo;
//     private final CaseRepository caseRepo;
//     private final UserRepository userRepo;
//     private final Path uploadDir;

//     public DocumentService(DocumentRepository docRepo, CaseRepository caseRepo, UserRepository userRepo,
//                            @Value("${file.upload-dir:C:/Users/mauli/legalassistant/legalassisant/uploads}")
//  String uploadDirPath) throws IOException {
//         this.docRepo = docRepo;
//         this.caseRepo = caseRepo;
//         this.userRepo = userRepo;
//         this.uploadDir = Paths.get(uploadDirPath).toAbsolutePath().normalize();
//         Files.createDirectories(this.uploadDir);
//     }

//     // ✅ updated to accept optional customName
//     public Document store(MultipartFile file, Long caseId, String userEmail, String customName) throws IOException {
//         String originalName = StringUtils.cleanPath(file.getOriginalFilename());
//         String extension = "";

//         int dotIndex = originalName.lastIndexOf(".");
//         if (dotIndex > 0) {
//             extension = originalName.substring(dotIndex);
//         }

//         // use customName if provided, else original filename
//         String finalName = (customName != null && !customName.isBlank())
//                 ? customName + extension
//                 : originalName;

//         // ensure unique filename in folder
//         String uniqueName = UUID.randomUUID() + "_" + finalName;
//         Path target = this.uploadDir.resolve(uniqueName);
//         Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);

//         CaseEntity relatedCase = null;
//         if (caseId != null) {
//             relatedCase = caseRepo.findById(caseId).orElse(null);
//         }

//         User user = userRepo.findByEmail(userEmail)
//                 .orElseThrow(() -> new RuntimeException("User not found: " + userEmail));

//         Document doc = Document.builder()
//                 .filename(finalName)
//                 .storagePath(target.toString())
//                 .contentType(file.getContentType())
//                 .uploadedAt(LocalDateTime.now())
//                 .relatedCase(relatedCase)
//                 .user(user)
//                 .build();

//         return docRepo.save(doc);
//     }

//     public List<Document> getDocumentsByUserEmail(String email) {
//         return docRepo.findByUser_Email(email);
//     }
// }
package com.lexiai.legalassisant.service;

import com.lexiai.legalassisant.entity.CaseEntity;
import com.lexiai.legalassisant.entity.Document;
import com.lexiai.legalassisant.entity.User;
import com.lexiai.legalassisant.repository.CaseRepository;
import com.lexiai.legalassisant.repository.DocumentRepository;
import com.lexiai.legalassisant.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class DocumentService {

    private final DocumentRepository docRepo;
    private final CaseRepository caseRepo;
    private final UserRepository userRepo;
    private final Path uploadDir;

    public DocumentService(DocumentRepository docRepo, CaseRepository caseRepo, UserRepository userRepo,
                           @Value("${file.upload-dir:C:/Users/mauli/OneDrive/Desktop/legalAssistant/legalassisant/uploads}")


                           String uploadDirPath) throws IOException {
        this.docRepo = docRepo;
        this.caseRepo = caseRepo;
        this.userRepo = userRepo;
        this.uploadDir = Paths.get(uploadDirPath).toAbsolutePath().normalize();
        Files.createDirectories(this.uploadDir);
    }

    // ✅ store file with custom name and correct relative path for frontend
    public Document store(MultipartFile file, Long caseId, String userEmail, String customName) throws IOException {
        String originalName = StringUtils.cleanPath(file.getOriginalFilename());
        String extension = "";

        int dotIndex = originalName.lastIndexOf(".");
        if (dotIndex > 0) {
            extension = originalName.substring(dotIndex);
        }

        // use customName if provided, else original filename
        String finalName = (customName != null && !customName.isBlank())
                ? customName + extension
                : originalName;

        // generate unique filename
        String uniqueName = UUID.randomUUID() + "_" + finalName;

        // save file inside upload directory
        Path target = this.uploadDir.resolve(uniqueName);
        Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);

        // store relative path for serving from frontend
        String relativePath = "uploads/" + uniqueName;

        CaseEntity relatedCase = null;
        if (caseId != null) {
            relatedCase = caseRepo.findById(caseId).orElse(null);
        }

        User user = userRepo.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found: " + userEmail));

        Document doc = Document.builder()
                .filename(finalName)
                .storagePath(relativePath) // ✅ store relative path (not full local path)
                .contentType(file.getContentType())
                .uploadedAt(LocalDateTime.now())
                .relatedCase(relatedCase)
                .user(user)
                .build();

        return docRepo.save(doc);
    }

    public List<Document> getDocumentsByUserEmail(String email) {
        return docRepo.findByUser_Email(email);
    }
}
