// package com.lexiai.legalassisant.controller;

// import com.lexiai.legalassisant.service.AIService;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;

// import java.util.Map;

// @RestController
// @RequestMapping("/api/ai")
// public class AIController {
//     private final AIService ai;

//     public AIController(AIService ai) { this.ai = ai; }

//     @PostMapping("/query")
//     public ResponseEntity<?> query(@RequestBody Map<String,Object> payload) {
//         String resp = ai.query(payload);
//         return ResponseEntity.ok(resp);
//     }
// }
// package com.lexiai.legalassisant.controller;

// import org.springframework.web.bind.annotation.*;
// import org.springframework.web.multipart.MultipartFile;
// import org.springframework.http.ResponseEntity;
// import com.lexiai.legalassisant.service.AIService;
// import lombok.RequiredArgsConstructor;

// @RestController
// @RequestMapping("/api/ai")
// @CrossOrigin(origins = "http://localhost:5173")
// @RequiredArgsConstructor
// public class AIController {

//     private final AIService aiAssistantService;

//     @PostMapping("/chat")
//     public ResponseEntity<?> chat(@RequestBody String userMessage) {
//         try {
//             String aiResponse = aiAssistantService.getAIResponse(userMessage);
//             return ResponseEntity.ok(aiResponse);
//         } catch (Exception e) {
//             return ResponseEntity.badRequest().body("Error: " + e.getMessage());
//         }
//     }

//     @PostMapping("/upload")
//     public ResponseEntity<?> uploadDocument(@RequestParam("file") MultipartFile file) {
//         try {
//             aiAssistantService.ingestDocument(file);
//             return ResponseEntity.ok("File uploaded and processed successfully.");
//         } catch (Exception e) {
//             return ResponseEntity.badRequest().body("Upload failed: " + e.getMessage());
//         }
//     }
// }
// package com.lexiai.legalassisant.controller;

// import com.lexiai.legalassisant.service.AIService;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.web.bind.annotation.*;

// import java.util.Map;

// @RestController
// @RequestMapping("/api/ai")
// //@CrossOrigin(origins = "*")
// public class AIController {

//     @Autowired
//     private AIService aiService;

//     @PostMapping("/chat")
//     public String chat(@RequestBody Map<String, Object> requestBody) {
//         return aiService.query(requestBody);
//     }
// }
package com.lexiai.legalassisant.controller;

import com.lexiai.legalassisant.service.AIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
//@CrossOrigin(origins = "*")
public class AIController {

    @Autowired
    private AIService aiService;

    // 🔹 Normal chat queries (no files)
    @PostMapping("/chat")
    public String chat(@RequestBody Map<String, Object> requestBody) {
        return aiService.query(requestBody);
    }

    // 🔹 Summarize uploaded document (no storage)
    @PostMapping("/summarize")
    public String summarizeDocument(@RequestParam("file") MultipartFile file) throws Exception {
        return aiService.processDocument(file);
    }

    // 🔹 Ask questions from uploaded document
    @PostMapping("/ask")
    public String askFromDocument(@RequestParam("file") MultipartFile file,
                                  @RequestParam("question") String question) throws Exception {
        return aiService.answerFromDocument(file, question);
    }
}





















































































































































































