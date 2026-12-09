package com.maincrafts.controller;

import com.maincrafts.model.ContactRequest;
import com.maincrafts.model.ContactResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.regex.Pattern;

/**
 * REST Controller responsible for handling contact form submissions.
 * Receives form-urlencoded payloads at POST /contact and logs valid entries
 * to the backend console without persisting to any database.
 */
@RestController
public class ContactController {

    private static final Pattern EMAIL_PATTERN = Pattern.compile(
            "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$"
    );

    private static final int MIN_NAME_LENGTH = 2;
    private static final int MAX_NAME_LENGTH = 100;
    private static final int MAX_EMAIL_LENGTH = 150;
    private static final int MIN_MESSAGE_LENGTH = 3;
    private static final int MAX_MESSAGE_LENGTH = 2000;

    /**
     * Handles contact form submissions sent as application/x-www-form-urlencoded.
     *
     * @param name    sender's full name
     * @param email   sender's email address
     * @param message sender's inquiry message
     * @return JSON response indicating success or validation failure
     */
    @PostMapping("/contact")
    public ResponseEntity<ContactResponse> submitContact(
            @RequestParam(value = "name", required = false) String name,
            @RequestParam(value = "email", required = false) String email,
            @RequestParam(value = "message", required = false) String message) {

        String cleanName = sanitizeSingleLine(name);
        String cleanEmail = sanitizeSingleLine(email);
        String cleanMessage = message == null ? "" : message.trim();

        ContactRequest contactRequest = new ContactRequest(cleanName, cleanEmail, cleanMessage);

        if (!isValidContactRequest(contactRequest)) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ContactResponse(false, "Please provide valid contact information."));
        }

        printSubmissionToConsole(contactRequest);

        return ResponseEntity.ok(
                new ContactResponse(true, "Your message has been submitted successfully.")
        );
    }

    /**
     * Validates all required contact fields and enforces sensible length and format rules.
     */
    private boolean isValidContactRequest(ContactRequest request) {
        String name = request.getName();
        String email = request.getEmail();
        String message = request.getMessage();

        if (name == null || name.length() < MIN_NAME_LENGTH || name.length() > MAX_NAME_LENGTH) {
            return false;
        }
        if (email == null || email.length() > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.matcher(email).matches()) {
            return false;
        }
        if (message == null || message.length() < MIN_MESSAGE_LENGTH || message.length() > MAX_MESSAGE_LENGTH) {
            return false;
        }
        return true;
    }

    /**
     * Trims whitespace and strips control characters from single-line inputs
     * to keep console output clean.
     */
    private String sanitizeSingleLine(String input) {
        if (input == null) {
            return "";
        }
        return input.replaceAll("[\\r\\n]+", " ").trim();
    }

    /**
     * Prints the validated contact submission to the backend terminal/console.
     */
    private void printSubmissionToConsole(ContactRequest request) {
        System.out.println("========== NEW CONTACT SUBMISSION ==========");
        System.out.println("Name: " + request.getName());
        System.out.println("Email: " + request.getEmail());
        System.out.println("Message: " + request.getMessage());
        System.out.println("============================================");
    }
}
