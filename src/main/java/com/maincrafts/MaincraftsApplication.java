package com.maincrafts;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Entry point for the Maincrafts Spring Boot web application.
 * Serves the static landing page from src/main/resources/static/
 * and handles contact form submissions via ContactController.
 */
@SpringBootApplication
public class MaincraftsApplication {

    public static void main(String[] args) {
        SpringApplication.run(MaincraftsApplication.class, args);
    }
}
