package com.Email.Ai_Email_Reply_SB.App;


    import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

    @RestController
    @RequestMapping("/email/api")
    @AllArgsConstructor
    @CrossOrigin(origins = "*")
    public class EmailGeneratorController {

        private final EmailGeneratorService emailGeneratorService;

        @PostMapping("/generate")
        public ResponseEntity<String> generateEmail(@RequestBody EmailRequest emailRequest) {
            String response = emailGeneratorService.generateEmailReply(emailRequest);
            return ResponseEntity.ok(response);
        }
}
