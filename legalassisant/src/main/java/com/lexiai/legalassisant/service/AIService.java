// package com.lexiai.legalassisant.service;

// import org.springframework.beans.factory.annotation.Value;
// import org.springframework.http.*;
// import org.springframework.stereotype.Service;
// import org.springframework.web.client.RestTemplate;

// import java.util.Map;

// @Service
// public class AIService {
//     private final RestTemplate rest = new RestTemplate();
//     private final String aiBase;

//     public AIService(@Value("${ai.service.url:http://localhost:8000}") String aiBase) {
//         this.aiBase = aiBase;
//     }

//     public String query(Map<String, Object> payload) {
//         String url = aiBase + "/rag/query";
//         HttpHeaders headers = new HttpHeaders();
//         headers.setContentType(MediaType.APPLICATION_JSON);
//         HttpEntity<Map<String,Object>> e = new HttpEntity<>(payload, headers);
//         ResponseEntity<String> resp = rest.postForEntity(url, e, String.class);
//         return resp.getBody();
//     }
// }
// package com.lexiai.legalassisant.service;

// import org.springframework.stereotype.Service;
// import java.util.Map;

// @Service
// public class AIService {

//     public String query(Map<String, Object> payload) {
//         String userQuery = payload.get("query").toString();

//         // Mock AI reply (no external API call)
//         String reply = "🤖 Legal AI says: I received your query - \"" 
//                         + userQuery 
//                         + "\". Your backend and frontend are connected successfully! 🎉";

//         return reply;
//     }
// }



//package com.lexiai.legalassisant.service;

// import org.springframework.stereotype.Service;
// import org.springframework.web.multipart.MultipartFile;
// import java.nio.file.*;
// import java.io.*;
// import org.json.JSONObject;
// import java.net.HttpURLConnection;
// import java.net.URL;

// @Service
// public class AIService {

//     private static final String GEMINI_API_KEY ="AIzaSyAkr7WXKm1b5k72LXu9G7rnThviK_q8OIw"; // 🔒 use env var in production

//     public String getAIResponse(String prompt) throws IOException {
//         URL url = new URL("https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + GEMINI_API_KEY);
//         HttpURLConnection connection = (HttpURLConnection) url.openConnection();
//         connection.setRequestMethod("POST");
//         connection.setDoOutput(true);
//         connection.setRequestProperty("Content-Type", "application/json");

//         String body = "{ \"contents\": [{ \"parts\": [{ \"text\": \"" + prompt.replace("\"", "\\\"") + "\" }] }] }";
//         try (OutputStream os = connection.getOutputStream()) {
//             os.write(body.getBytes());
//         }

//         BufferedReader br = new BufferedReader(new InputStreamReader(connection.getInputStream()));
//         StringBuilder sb = new StringBuilder();
//         String line;
//         while ((line = br.readLine()) != null) sb.append(line);
//         br.close();

//         JSONObject json = new JSONObject(sb.toString());
//         return json.getJSONArray("candidates")
//                    .getJSONObject(0)
//                    .getJSONObject("content")
//                    .getJSONArray("parts")
//                    .getJSONObject(0)
//                    .getString("text");
//     }

//     // Temporary: just store uploaded docs locally
//     public void ingestDocument(MultipartFile file) throws IOException {
//         Path uploadDir = Paths.get("uploaded_docs");
//         if (!Files.exists(uploadDir)) Files.createDirectories(uploadDir);
//         Path filePath = uploadDir.resolve(file.getOriginalFilename());
//         Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
//     }
// }
// package com.lexiai.legalassisant.service;

// import org.json.JSONArray;
// import org.json.JSONObject;
// import org.springframework.stereotype.Service;

// import java.io.OutputStream;
// import java.net.HttpURLConnection;
// import java.net.URL;
// import java.util.Map;
// import java.util.Scanner;

// @Service
// public class AIService {

//     private static final String GEMINI_API_KEY = "AIzaSyAkr7WXKm1b5k72LXu9G7rnThviK_q8OIw";
//     private static final String GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=";

//     public String query(Map<String, Object> requestBody) {
//         try {
//             // Extract user message
//             String userMessage = (String) requestBody.get("message");

//             // Create request body for Gemini
//             JSONObject json = new JSONObject();
//             JSONArray contents = new JSONArray();
//             JSONArray parts = new JSONArray();

//             JSONObject textPart = new JSONObject();
//             textPart.put("text", userMessage);

//             JSONObject content = new JSONObject();
//             parts.put(textPart);
//             content.put("parts", parts);
//             contents.put(content);

//             json.put("contents", contents);

//             // Open connection
//             URL url = new URL(GEMINI_API_URL + GEMINI_API_KEY);
//             HttpURLConnection conn = (HttpURLConnection) url.openConnection();
//             conn.setRequestMethod("POST");
//             conn.setRequestProperty("Content-Type", "application/json");
//             conn.setDoOutput(true);

//             // Send data
//             try (OutputStream os = conn.getOutputStream()) {
//                 os.write(json.toString().getBytes());
//             }

//             // Read response
//             StringBuilder response = new StringBuilder();
//             try (Scanner scanner = new Scanner(conn.getInputStream())) {
//                 while (scanner.hasNext()) {
//                     response.append(scanner.nextLine());
//                 }
//             }

//             // Parse Gemini response
//             JSONObject responseJson = new JSONObject(response.toString());
//             JSONArray candidates = responseJson.getJSONArray("candidates");
//             JSONObject contentResponse = candidates.getJSONObject(0).getJSONObject("content");
//             JSONArray partsResponse = contentResponse.getJSONArray("parts");

//             return partsResponse.getJSONObject(0).getString("text");

//         } catch (Exception e) {
//             e.printStackTrace();
//             return "⚠️ Error while calling AI Service: " + e.getMessage();
//         }
//     }
// }



// package com.lexiai.legalassisant.service;

// import org.springframework.stereotype.Service;
// import org.json.JSONObject;
// import java.io.*;
// import java.net.HttpURLConnection;
// import java.net.URL;
// import java.nio.charset.StandardCharsets;
// import java.util.Map;

// @Service
// public class AIService {

//     private static final String GEMINI_API_KEY ="AIzaSyAkr7WXKm1b5k72LXu9G7rnThviK_q8OIw"; // ✅ put your API key here
//     private static final String GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=";

//     public String query(Map<String, Object> requestBody) {
//         try {
//             String userPrompt = requestBody.get("prompt").toString();

//             // ✅ Correct Gemini request format
//             JSONObject jsonRequest = new JSONObject();
//             jsonRequest.put("contents", new org.json.JSONArray()
//                     .put(new JSONObject()
//                             .put("parts", new org.json.JSONArray()
//                                     .put(new JSONObject().put("text", userPrompt)))));

//             // ✅ Make HTTP request
//             URL url = new URL(GEMINI_URL + GEMINI_API_KEY);
//             HttpURLConnection conn = (HttpURLConnection) url.openConnection();
//             conn.setRequestMethod("POST");
//             conn.setRequestProperty("Content-Type", "application/json");
//             conn.setDoOutput(true);

//             try (OutputStream os = conn.getOutputStream()) {
//                 byte[] input = jsonRequest.toString().getBytes(StandardCharsets.UTF_8);
//                 os.write(input, 0, input.length);
//             }

//             // ✅ Read response
//             InputStream responseStream = conn.getResponseCode() < 400 ?
//                     conn.getInputStream() : conn.getErrorStream();
//             BufferedReader in = new BufferedReader(new InputStreamReader(responseStream, StandardCharsets.UTF_8));
//             StringBuilder response = new StringBuilder();
//             String line;
//             while ((line = in.readLine()) != null) {
//                 response.append(line);
//             }
//             in.close();

//             // ✅ Parse output text
//             JSONObject jsonResponse = new JSONObject(response.toString());
//             String outputText = jsonResponse
//                     .getJSONArray("candidates")
//                     .getJSONObject(0)
//                     .getJSONObject("content")
//                     .getJSONArray("parts")
//                     .getJSONObject(0)
//                     .getString("text");

//             return outputText;

//         } catch (Exception e) {
//             e.printStackTrace();
//             return "Error while calling AI Service: " + e.getMessage();
//         }
//     }
// }
// package com.lexiai.legalassisant.service;

// import org.springframework.stereotype.Service;
// import org.json.JSONArray;
// import org.json.JSONObject;
// import java.io.*;
// import java.net.HttpURLConnection;
// import java.net.URL;
// import java.nio.charset.StandardCharsets;
// import java.util.Map;

// @Service
// public class AIService {

//     private static final String GEMINI_API_KEY = "AIzaSyDhV0NZW0GZHyQQbdNKCiM6S_zLWQgjUbE"; // ⚠️ keep this secure
//     // private static final String GEMINI_URL =
//     //         "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=";
//     //private static final String MODEL_ID = "gemini-2.0-flash";

// private static final String MODEL_ID = "gemini-2.5-flash"; // ✅ supported in Free Tier
// private static final String GEMINI_URL =
//     "https://generativelanguage.googleapis.com/v1beta/models/"
//     + MODEL_ID + ":generateContent?key=" + GEMINI_API_KEY;

//     //private static final String GEMINI_URL =
//     //"https://generativelanguage.googleapis.com/v1beta/models/" + MODEL_ID + ":generateContent?key=" + GEMINI_API_KEY;



//     public String query(Map<String, Object> requestBody) {
//         try {
//             // ✅ Match frontend key — use "query" instead of "prompt"
//             String userPrompt = (String) requestBody.get("query");
//             if (userPrompt == null || userPrompt.isEmpty()) {
//                 return "⚠️ Empty query received.";
//             }

//             // ✅ Correct Gemini payload format
//             JSONObject jsonRequest = new JSONObject()
//                     .put("contents", new JSONArray()
//                             .put(new JSONObject()
//                                     .put("role", "user")
//                                     .put("parts", new JSONArray()
//                                             .put(new JSONObject().put("text", userPrompt)))));

//             // ✅ Make HTTP request
//            // URL url = new URL(GEMINI_URL + GEMINI_API_KEY);
//            // ✅ correct
// URL url = new URL(GEMINI_URL);

//             HttpURLConnection conn = (HttpURLConnection) url.openConnection();
//             conn.setRequestMethod("POST");
//             conn.setRequestProperty("Content-Type", "application/json");
//             conn.setDoOutput(true);

//             try (OutputStream os = conn.getOutputStream()) {
//                 byte[] input = jsonRequest.toString().getBytes(StandardCharsets.UTF_8);
//                 os.write(input, 0, input.length);
//             }

//             // ✅ Read response safely
//             InputStream responseStream = conn.getResponseCode() < 400 ?
//                     conn.getInputStream() : conn.getErrorStream();

//             StringBuilder response = new StringBuilder();
//             try (BufferedReader in = new BufferedReader(new InputStreamReader(responseStream, StandardCharsets.UTF_8))) {
//                 String line;
//                 while ((line = in.readLine()) != null) {
//                     response.append(line);
//                 }
//             }

//             JSONObject jsonResponse = new JSONObject(response.toString());
//             System.out.println("Gemini response: " + jsonResponse); // 🔍 Debug output

//             // ✅ Safely handle both success and error cases
//             if (jsonResponse.has("candidates")) {
//                 return jsonResponse
//                         .getJSONArray("candidates")
//                         .getJSONObject(0)
//                         .getJSONObject("content")
//                         .getJSONArray("parts")
//                         .getJSONObject(0)
//                         .getString("text")
//                         .trim();
//             } else if (jsonResponse.has("error")) {
//                 JSONObject err = jsonResponse.getJSONObject("error");
//                 return "⚠️ Gemini API Error: " + err.optString("message", "Unknown error");
//             } else {
//                 return "⚠️ Unexpected response from Gemini.";
//             }

//         } catch (Exception e) {
//             e.printStackTrace();
//             return "Error while calling AI Service: " + e.getMessage();
//         }
//     }
// }


package com.lexiai.legalassisant.service;

import org.springframework.stereotype.Service;
import org.json.JSONArray;
import org.json.JSONObject;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import org.springframework.web.multipart.MultipartFile;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xwpf.usermodel.XWPFParagraph;
@Service
public class AIService {

    private static final String GEMINI_API_KEY = "AIzaSyDhV0NZW0GZHyQQbdNKCiM6S_zLWQgjUbE";
    private static final String MODEL_ID = "gemini-2.5-flash";
    private static final String GEMINI_URL =
            "https://generativelanguage.googleapis.com/v1beta/models/"
                    + MODEL_ID + ":generateContent?key=" + GEMINI_API_KEY;

    // public String query(Map<String, Object> requestBody) {
    //     try {
    //         String userPrompt = (String) requestBody.get("query");
    //         if (userPrompt == null || userPrompt.isEmpty()) {
    //             return "⚠️ Empty query received.";
    //         }

    //         // 🧠 Add a system-style instruction for human-like, summarized response
    //         String refinedPrompt =
    //                 "You are a professional AI legal assistant. " +
    //                 "Summarize and explain the following query clearly, briefly, and in human-understandable language. " +
    //                 "Avoid unnecessary repetition or complex legal jargon unless required. " +
    //                 "If it’s a legal question, give structured, point-wise and formatted answers.\n\n" +
    //                 "User query: " + userPrompt;

    //         JSONObject jsonRequest = new JSONObject()
    //                 .put("contents", new JSONArray()
    //                         .put(new JSONObject()
    //                                 .put("role", "user")
    //                                 .put("parts", new JSONArray()
    //                                         .put(new JSONObject().put("text", refinedPrompt)))));

    //         URL url = new URL(GEMINI_URL);
    //         HttpURLConnection conn = (HttpURLConnection) url.openConnection();
    //         conn.setRequestMethod("POST");
    //         conn.setRequestProperty("Content-Type", "application/json");
    //         conn.setDoOutput(true);

    //         try (OutputStream os = conn.getOutputStream()) {
    //             byte[] input = jsonRequest.toString().getBytes(StandardCharsets.UTF_8);
    //             os.write(input, 0, input.length);
    //         }

    //         InputStream responseStream = conn.getResponseCode() < 400 ?
    //                 conn.getInputStream() : conn.getErrorStream();

    //         StringBuilder response = new StringBuilder();
    //         try (BufferedReader in = new BufferedReader(new InputStreamReader(responseStream, StandardCharsets.UTF_8))) {
    //             String line;
    //             while ((line = in.readLine()) != null) {
    //                 response.append(line);
    //             }
    //         }

    //         JSONObject jsonResponse = new JSONObject(response.toString());
    //         System.out.println("Gemini response: " + jsonResponse);

    //         if (jsonResponse.has("candidates")) {
    //             String text = jsonResponse
    //                     .getJSONArray("candidates")
    //                     .getJSONObject(0)
    //                     .getJSONObject("content")
    //                     .getJSONArray("parts")
    //                     .getJSONObject(0)
    //                     .getString("text")
    //                     .trim();

    //             // 🧹 Optional cleanup for extra line breaks or artifacts
    //             text = text.replaceAll("\\n{2,}", "\n").trim();
    //             return text;
    //         } else if (jsonResponse.has("error")) {
    //             JSONObject err = jsonResponse.getJSONObject("error");
    //             return "⚠️ Gemini API Error: " + err.optString("message", "Unknown error");
    //         } else {
    //             return "⚠️ Unexpected response from Gemini.";
    //         }

    //     } catch (Exception e) {
    //         e.printStackTrace();
    //         return "Error while calling AI Service: " + e.getMessage();
    //     }
    // }
//     public String query(Map<String, Object> requestBody) {
//     try {
//         String userPrompt = (String) requestBody.get("query");
//         if (userPrompt == null || userPrompt.isEmpty()) {
//             return "⚠️ Empty query received.";
//         }

//         // 🎯 Refined prompt to enforce clear structure and concise output
//         // String refinedPrompt =
//         //         "You are an intelligent, professional Legal AI Assistant. " +
//         //         "Format your answer in a **clean, structured, bullet-point style** that looks visually neat on a web interface. " +
//         //         "Include short **section headers** (like 'Definition', 'Key Points', 'Example', 'Conclusion') only if relevant. " +
//         //         "Write in **plain, simple, professional English** with short sentences. " +
//         //         "Use bold text for important terms and ensure the answer is concise (under 6 bullets or short paragraphs). " +
//         //         "Do NOT include markdown symbols like ###, ##, or *, just use plain bullet formatting and spacing.\n\n" +
//         //         "User query: " + userPrompt;
//         String refinedPrompt =
//         "You are a smart, professional Legal AI Assistant that answers user queries in a structured, easy-to-read bullet format. " +
//         "Strictly follow this response pattern:\n\n" +
//         "1️⃣ Start with a short one-line **definition or summary**.\n" +
//         "2️⃣ Then give 4–6 concise bullet points explaining key aspects or elements.\n" +
//         "3️⃣ Use bold for important terms (like Offer, Consideration, Breach).\n" +
//         "4️⃣ Keep each bullet very short (one line max).\n" +
//         "5️⃣ Never write long paragraphs or combine multiple ideas in one bullet.\n" +
//         "6️⃣ Do not include markdown headers like ## or ###.\n" +
//         "7️⃣ End with one final short concluding line, no extra explanation.\n\n" +
//         "Example Format:\n" +
//         "• **Definition:** ...\n" +
//         "• **Purpose:** ...\n" +
//         "• **Key Elements:** ...\n" +
//         "• **Remedies:** ...\n\n" +
//         "Now answer clearly and neatly below:\n" +
//         "User query: " + userPrompt;


//         JSONObject jsonRequest = new JSONObject()
//                 .put("contents", new JSONArray()
//                         .put(new JSONObject()
//                                 .put("role", "user")
//                                 .put("parts", new JSONArray()
//                                         .put(new JSONObject().put("text", refinedPrompt)))));

//         URL url = new URL(GEMINI_URL);
//         HttpURLConnection conn = (HttpURLConnection) url.openConnection();
//         conn.setRequestMethod("POST");
//         conn.setRequestProperty("Content-Type", "application/json");
//         conn.setDoOutput(true);

//         try (OutputStream os = conn.getOutputStream()) {
//             byte[] input = jsonRequest.toString().getBytes(StandardCharsets.UTF_8);
//             os.write(input, 0, input.length);
//         }

//         InputStream responseStream = conn.getResponseCode() < 400 ?
//                 conn.getInputStream() : conn.getErrorStream();

//         StringBuilder response = new StringBuilder();
//         try (BufferedReader in = new BufferedReader(new InputStreamReader(responseStream, StandardCharsets.UTF_8))) {
//             String line;
//             while ((line = in.readLine()) != null) {
//                 response.append(line);
//             }
//         }

//         JSONObject jsonResponse = new JSONObject(response.toString());
//         System.out.println("Gemini response: " + jsonResponse);

//         if (jsonResponse.has("candidates")) {
//             String text = jsonResponse
//                     .getJSONArray("candidates")
//                     .getJSONObject(0)
//                     .getJSONObject("content")
//                     .getJSONArray("parts")
//                     .getJSONObject(0)
//                     .getString("text")
//                     .trim();

//             // 🧹 Clean unnecessary line breaks and make spacing uniform
//             text = text.replaceAll("\\n{2,}", "\n").trim();
//             text = text.replaceAll("•", "• "); // add space after bullet
//             return text;
//         } else if (jsonResponse.has("error")) {
//             JSONObject err = jsonResponse.getJSONObject("error");
//             return "⚠️ Gemini API Error: " + err.optString("message", "Unknown error");
//         } else {
//             return "⚠️ Unexpected response from Gemini.";
//         }

//     } catch (Exception e) {
//         e.printStackTrace();
//         return "Error while calling AI Service: " + e.getMessage();
//     }
// }

public String query(Map<String, Object> requestBody) {
    try {
        String userPrompt = (String) requestBody.get("query");
        if (userPrompt == null || userPrompt.isEmpty()) {
            return "⚠️ Empty query received.";
        }

        // 🧠 Strong HTML-based instruction for clean structured output
        String refinedPrompt =
                "You are a professional Legal AI Assistant. " +
                "Always answer in clean, structured **HTML** format using short, readable bullet points and clear sections. " +
                "Do not include markdown symbols (*, ##, etc.). " +
                "Follow this structure:\n\n" +
                "<h3>Definition</h3>\n<ul><li>Short explanation in one or two lines.</li></ul>\n" +
                "<h3>Key Points</h3>\n<ul><li>List 4–6 concise, human-readable bullets.</li></ul>\n" +
                "<h3>Example or Remedies (if relevant)</h3>\n<ul><li>Short examples or outcomes.</li></ul>\n" +
                "<h3>Conclusion</h3>\n<ul><li>One final summary line.</li></ul>\n\n" +
                "Keep tone natural and professional, avoid legal jargon unless required.\n\n" +
                "Now, respond in HTML for this query: " + userPrompt;

        JSONObject jsonRequest = new JSONObject()
                .put("contents", new JSONArray()
                        .put(new JSONObject()
                                .put("role", "user")
                                .put("parts", new JSONArray()
                                        .put(new JSONObject().put("text", refinedPrompt)))));

        URL url = new URL(GEMINI_URL);
        HttpURLConnection conn = (HttpURLConnection) url.openConnection();
        conn.setRequestMethod("POST");
        conn.setRequestProperty("Content-Type", "application/json");
        conn.setDoOutput(true);

        try (OutputStream os = conn.getOutputStream()) {
            byte[] input = jsonRequest.toString().getBytes(StandardCharsets.UTF_8);
            os.write(input, 0, input.length);
        }

        InputStream responseStream = conn.getResponseCode() < 400 ?
                conn.getInputStream() : conn.getErrorStream();

        StringBuilder response = new StringBuilder();
        try (BufferedReader in = new BufferedReader(new InputStreamReader(responseStream, StandardCharsets.UTF_8))) {
            String line;
            while ((line = in.readLine()) != null) {
                response.append(line);
            }
        }

        JSONObject jsonResponse = new JSONObject(response.toString());
        System.out.println("Gemini response: " + jsonResponse);

        if (jsonResponse.has("candidates")) {
            String text = jsonResponse
                    .getJSONArray("candidates")
                    .getJSONObject(0)
                    .getJSONObject("content")
                    .getJSONArray("parts")
                    .getJSONObject(0)
                    .getString("text")
                    .trim();

            // 🧹 Clean double newlines
            text = text.replaceAll("\\n{2,}", "\n").trim();
            return text;
        } else if (jsonResponse.has("error")) {
            JSONObject err = jsonResponse.getJSONObject("error");
            return "⚠️ Gemini API Error: " + err.optString("message", "Unknown error");
        } else {
            return "⚠️ Unexpected response from Gemini.";
        }

    } catch (Exception e) {
        e.printStackTrace();
        return "Error while calling AI Service: " + e.getMessage();
    }
}

public String processDocument(MultipartFile file) throws Exception {
    String text = extractText(file);
    String prompt = "Summarize this legal document briefly and clearly for a lawyer or client. " +
            "Use clear bullet points under sections like 'Overview', 'Key Clauses', and 'Important Points'.\n\n" +
            text.substring(0, Math.min(text.length(), 8000));
    return callGemini(prompt);
}

public String answerFromDocument(MultipartFile file, String question) throws Exception {
    String text = extractText(file);
    String prompt = "Based only on this legal document, answer the following question clearly and concisely:\n\n" +
            "Document:\n" + text.substring(0, Math.min(text.length(), 8000)) +
            "\n\nQuestion: " + question;
    return callGemini(prompt);
}

private String extractText(MultipartFile file) throws Exception {
    String name = file.getOriginalFilename().toLowerCase();
    if (name.endsWith(".pdf")) {
        try (PDDocument doc = PDDocument.load(file.getInputStream())) {
            return new PDFTextStripper().getText(doc);
        }
    } else if (name.endsWith(".docx")) {
        try (XWPFDocument doc = new XWPFDocument(file.getInputStream())) {
            StringBuilder sb = new StringBuilder();
            for (XWPFParagraph p : doc.getParagraphs()) {
                sb.append(p.getText()).append("\n");
            }
            return sb.toString();
        }
    } else if (name.endsWith(".txt")) {
        return new String(file.getBytes());
    }
    throw new IllegalArgumentException("Unsupported file format. Use PDF, DOCX, or TXT.");
}

private String callGemini(String prompt) throws Exception {
    JSONObject jsonRequest = new JSONObject()
            .put("contents", new JSONArray()
                    .put(new JSONObject()
                            .put("role", "user")
                            .put("parts", new JSONArray()
                                    .put(new JSONObject().put("text", prompt)))));

    URL url = new URL(GEMINI_URL);
    HttpURLConnection conn = (HttpURLConnection) url.openConnection();
    conn.setRequestMethod("POST");
    conn.setRequestProperty("Content-Type", "application/json");
    conn.setDoOutput(true);

    try (OutputStream os = conn.getOutputStream()) {
        byte[] input = jsonRequest.toString().getBytes(StandardCharsets.UTF_8);
        os.write(input, 0, input.length);
    }

    InputStream responseStream = conn.getResponseCode() < 400 ? conn.getInputStream() : conn.getErrorStream();
    StringBuilder response = new StringBuilder();
    try (BufferedReader in = new BufferedReader(new InputStreamReader(responseStream, StandardCharsets.UTF_8))) {
        String line;
        while ((line = in.readLine()) != null) response.append(line);
    }

    JSONObject jsonResponse = new JSONObject(response.toString());
    if (jsonResponse.has("candidates")) {
        return jsonResponse
                .getJSONArray("candidates")
                .getJSONObject(0)
                .getJSONObject("content")
                .getJSONArray("parts")
                .getJSONObject(0)
                .getString("text")
                .trim();
    }
    return "⚠️ Unexpected response from Gemini.";
}
}
