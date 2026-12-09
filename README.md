# Maincrafts – Modern Landing Page with Contact Form

A complete, responsive Full Stack Java web application built with **HTML5, CSS3, JavaScript**, and **Java Spring Boot** (without a database). The application serves a modern technology-company landing page for **MAINCRAFTS** directly from Spring Boot and connects the interactive contact form to a REST backend endpoint.

---

## Features

- **Sticky & Responsive Navigation Bar**: Brand logo (`MAINCRAFTS`), smooth-scrolling section links (`Home`, `About`, `Services`, `Contact`), active section highlighting, and a responsive mobile drawer menu.
- **Modern Hero Section**: Bold headline, value proposition, dual call-to-action buttons (`Explore Our Services`, `Contact Us`), and a modern software-architecture visual on the right side.
- **About Section (`Who We Are`)**: Technology-focused company introduction and structured value-proposition cards.
- **Services Section**: Four interactive cards with custom SVG icons and hover animations (`Web Development`, `Software Development`, `UI/UX Design`, `Digital Solutions`).
- **Why Choose Us Section**: Four engineering pillars (`Modern Technology`, `Professional Development`, `User-Friendly Solutions`, `Quality and Performance`).
- **Functional Contact Form (`Let's Start a Conversation`)**:
  - Client-side validation for `Full Name`, `Email Address`, and `Message`.
  - Input focus effects, inline field error feedback, loading spinner state, and duplicate-submit protection.
  - Submits data to `POST /contact` via `fetch()` using `application/x-www-form-urlencoded`.
  - Displays clear success/error notifications and resets the form after a successful submission.
- **Spring Boot Backend**:
  - Serves the frontend at `http://localhost:8080`.
  - Validates incoming parameters, wraps them in `ContactRequest`, prints formatted submissions to the backend console, and returns structured JSON responses with proper HTTP status codes (`200 OK` / `400 Bad Request`).
  - Zero database setup required.

---

## Technologies Used

### Frontend
- **HTML5** (semantic markup and accessible form controls)
- **CSS3** (CSS variables, Flexbox, CSS Grid, backdrop blur, responsive media queries, transitions)
- **Vanilla JavaScript (ES6+)** (DOM interactions, form validation, Fetch API)

### Backend
- **Java 21+** (tested on OpenJDK 25.0.4.1 LTS)
- **Spring Boot 3.5.0**
- **Spring Web** (embedded Apache Tomcat + REST controller + static resource serving)
- **Maven** (with included Maven Wrapper `mvnw` / `mvnw.cmd`)
- **JUnit 5 & Spring MockMvc** (automated backend integration tests)

---

## Project Folder Structure

```text
java full stack task-1/
├── .mvn/
│   └── wrapper/                  # Maven Wrapper configuration & jar
├── src/
│   ├── main/
│   │   ├── java/com/maincrafts/
│   │   │   ├── MaincraftsApplication.java
│   │   │   ├── controller/
│   │   │   │   └── ContactController.java
│   │   │   └── model/
│   │   │       ├── ContactRequest.java
│   │   │       └── ContactResponse.java
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── assets/
│   │       │   │   ├── favicon.svg
│   │       │   │   └── logo.svg
│   │       │   ├── css/
│   │       │   │   └── style.css
│   │       │   ├── js/
│   │       │   │   └── script.js
│   │       │   └── index.html
│   │       └── application.properties
│   └── test/
│       └── java/com/maincrafts/controller/
│           └── ContactControllerTest.java
├── .gitignore
├── mvnw
├── mvnw.cmd
├── pom.xml
└── README.md
```

---

## Backend Architecture

The backend follows a clean layered structure:

1. **`MaincraftsApplication.java`**: Bootstraps the Spring Boot application, starts embedded Tomcat on port `8080`, and automatically serves static frontend files from `src/main/resources/static/`.
2. **`ContactRequest.java`**: Data Transfer Object (DTO) holding `name`, `email`, and `message`.
3. **`ContactResponse.java`**: Response DTO serialized to JSON containing `success` (`boolean`) and `message` (`String`).
4. **`ContactController.java`**: Exposes `POST /contact`, binds form parameters with `@RequestParam`, trims/sanitizes and validates fields, prints valid submissions to `System.out`, and returns HTTP `200 OK` or `400 Bad Request`.

---

## Frontend–Backend Workflow

1. The user opens `http://localhost:8080`, and Spring Boot serves `src/main/resources/static/index.html` along with `css/style.css`, `js/script.js`, and `assets/*.svg`.
2. When the user fills out the Contact form and clicks **Send Message**, `script.js` validates `name`, `email`, and `message` on the client.
3. If valid, `script.js` disables duplicate submissions, activates the loading spinner, and sends an asynchronous `POST /contact` request using the Fetch API with `Content-Type: application/x-www-form-urlencoded;charset=UTF-8`.
4. `ContactController` receives `name`, `email`, and `message` via `@RequestParam`, validates them on the server, constructs a `ContactRequest` object, and prints:
   ```text
   ========== NEW CONTACT SUBMISSION ==========
   Name: Partha
   Email: example@gmail.com
   Message: I want to know more about your services.
   ============================================
   ```
5. The backend returns a JSON response (`200 OK` on success, `400 Bad Request` on invalid input).
6. `script.js` parses the JSON response, displays the notification banner, and clears the form on success.

---

## Installation Instructions

### Prerequisites
- **Java JDK 21 or newer** (Note: If JDK is bundled with VS Code's Java extension, set `JAVA_HOME` to that JDK folder if `java` is not on your global `PATH`).
- **VS Code** with **Extension Pack for Java** (and optionally **Spring Boot Extension Pack**), or any terminal.
- No global Maven installation is required — the project includes Maven Wrapper (`mvnw.cmd` on Windows, `./mvnw` on macOS/Linux).

---

## How to Run the Project

### Option 1: Using VS Code
1. Open the workspace folder (`d:\java full stack task-1`) in **VS Code**.
2. Wait for the **Extension Pack for Java** to load `pom.xml`.
3. Open `src/main/java/com/maincrafts/MaincraftsApplication.java`.
4. Click the **Run** button above `public static void main(String[] args)` (or press `F5` / open the **Spring Boot Dashboard** sidebar and click Run).
5. Watch the VS Code **Terminal / Debug Console** until you see:
   `Started MaincraftsApplication in ... seconds`
6. Open your browser and visit:
   **http://localhost:8080**

### Option 2: Using Terminal / PowerShell
If `java` is on your system `PATH`:
```powershell
.\mvnw.cmd spring-boot:run
```

If `java` is not on your global `PATH` (for example, using VS Code's bundled Temurin JDK):
```powershell
$env:JAVA_HOME = "C:\Users\parth\.vscode\extensions\redhat.java-1.58.0-win32-x64\jre\25.0.4.1-win32-x86_64"
.\mvnw.cmd spring-boot:run
```

To run the automated unit/integration test suite:
```powershell
.\mvnw.cmd test
```

---

## How to Test the Contact Form

1. Start the Spring Boot server and navigate to `http://localhost:8080`.
2. Scroll to **Contact** (`#contact`).
3. **Test empty submission**: Click **Send Message** without filling any fields -> inline validation errors appear and submission is prevented.
4. **Test invalid email**: Enter a name, an invalid email (e.g., `test@invalid`), and a message -> email validation error appears.
5. **Test valid submission**:
   - **Full Name**: `Partha`
   - **Email Address**: `example@gmail.com`
   - **Message**: `I want to know more about your services.`
   - Click **Send Message** -> a green success notification (`Your message has been submitted successfully.`) appears, the form clears, and the submission prints in your Spring Boot terminal console.

---

## API Endpoint Documentation

### `POST /contact`

Receives contact form submissions as form-urlencoded data.

- **URL**: `http://localhost:8080/contact`
- **Method**: `POST`
- **Content-Type**: `application/x-www-form-urlencoded`

#### Request Parameters
| Parameter | Type   | Required | Validation Rules |
|-----------|--------|----------|------------------|
| `name`    | String | Yes      | Non-empty, 2–100 characters |
| `email`   | String | Yes      | Non-empty, valid email format, max 150 characters |
| `message` | String | Yes      | Non-empty, 3–2000 characters |

#### Success Response (`200 OK`)
```json
{
  "success": true,
  "message": "Your message has been submitted successfully."
}
```

#### Validation Error Response (`400 Bad Request`)
```json
{
  "success": false,
  "message": "Please provide valid contact information."
}
```

---

## Screenshots

> Add screenshots after running the application locally at `http://localhost:8080`.

- **Desktop Hero & Navigation**: `![Hero Section](screenshots/hero-desktop.png)` *(placeholder)*
- **Services & Why Choose Us**: `![Services Section](screenshots/services-desktop.png)` *(placeholder)*
- **Contact Form & Success Notification**: `![Contact Form](screenshots/contact-success.png)` *(placeholder)*
- **Mobile Responsive View**: `![Mobile View](screenshots/mobile-view.png)` *(placeholder)*
