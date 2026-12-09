/**
 * Maincrafts Landing Page Interactive Script
 * Handles sticky navbar state, mobile navigation drawer, active link highlights,
 * subtle scroll reveal animations, client-side validation, and Fetch API submission
 * to the Spring Boot POST /contact endpoint.
 */

document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    const navLinks = document.querySelectorAll(".nav-link");
    const mobileLinks = document.querySelectorAll(".mobile-link, .mobile-cta");
    const sections = document.querySelectorAll("main section[id]");
    const currentYearEl = document.getElementById("currentYear");

    // Set dynamic copyright year
    if (currentYearEl) {
        currentYearEl.textContent = String(new Date().getFullYear());
    }

    // -------------------------------------------------------------------------
    // Sticky Navbar & Active Navigation Highlight
    // -------------------------------------------------------------------------
    const updateNavbarState = () => {
        if (window.scrollY > 12) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        let currentSectionId = "home";
        const scrollPosition = window.scrollY + 130;

        sections.forEach((section) => {
            if (scrollPosition >= section.offsetTop) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            const target = link.getAttribute("href").replace("#", "");
            link.classList.toggle("active", target === currentSectionId);
        });
    };

    window.addEventListener("scroll", updateNavbarState, { passive: true });
    updateNavbarState();

    // -------------------------------------------------------------------------
    // Mobile Navigation Menu
    // -------------------------------------------------------------------------
    const closeMobileMenu = () => {
        if (!menuToggle || !mobileMenu) return;
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
    };

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener("click", () => {
            const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
            menuToggle.setAttribute("aria-expanded", String(!isExpanded));
            mobileMenu.hidden = isExpanded;
        });

        mobileLinks.forEach((link) => {
            link.addEventListener("click", closeMobileMenu);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMobileMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                closeMobileMenu();
            }
        });
    }

    // -------------------------------------------------------------------------
    // Subtle Progressive Reveal on Scroll
    // -------------------------------------------------------------------------
    const revealElements = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && revealElements.length > 0) {
        document.body.classList.add("reveal-ready");
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealElements.forEach((el) => observer.observe(el));
    }

    // -------------------------------------------------------------------------
    // Contact Form Validation & Spring Boot Backend Integration
    // -------------------------------------------------------------------------
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");

    const formStatus = document.getElementById("formStatus");
    const submitBtn = document.getElementById("submitBtn");
    const submitBtnText = document.getElementById("submitBtnText");

    const EMAIL_REGEX = /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    const CONTACT_ENDPOINT = window.location.origin.startsWith("http")
        ? "/contact"
        : "http://localhost:8080/contact";

    let isSubmitting = false;

    const setFieldError = (input, errorEl, message) => {
        if (message) {
            input.classList.add("is-invalid");
            input.setAttribute("aria-invalid", "true");
            errorEl.textContent = message;
            return false;
        }
        input.classList.remove("is-invalid");
        input.removeAttribute("aria-invalid");
        errorEl.textContent = "";
        return true;
    };

    const validateName = () => {
        const value = nameInput.value.trim();
        if (!value) {
            return setFieldError(nameInput, nameError, "Full name is required.");
        }
        if (value.length < 2) {
            return setFieldError(nameInput, nameError, "Name must be at least 2 characters.");
        }
        return setFieldError(nameInput, nameError, "");
    };

    const validateEmail = () => {
        const value = emailInput.value.trim();
        if (!value) {
            return setFieldError(emailInput, emailError, "Email address is required.");
        }
        if (!EMAIL_REGEX.test(value)) {
            return setFieldError(emailInput, emailError, "Please enter a valid email address.");
        }
        return setFieldError(emailInput, emailError, "");
    };

    const validateMessage = () => {
        const value = messageInput.value.trim();
        if (!value) {
            return setFieldError(messageInput, messageError, "Message is required.");
        }
        if (value.length < 3) {
            return setFieldError(messageInput, messageError, "Message must be at least 3 characters.");
        }
        return setFieldError(messageInput, messageError, "");
    };

    const showStatus = (type, message) => {
        formStatus.className = `form-status ${type}`;
        formStatus.textContent = message;
        formStatus.hidden = false;
    };

    const clearStatus = () => {
        formStatus.hidden = true;
        formStatus.textContent = "";
        formStatus.className = "form-status";
    };

    const setLoadingState = (loading) => {
        isSubmitting = loading;
        submitBtn.disabled = loading;
        submitBtn.classList.toggle("is-loading", loading);
        submitBtnText.textContent = loading ? "Sending Message..." : "Send Message";

        nameInput.readOnly = loading;
        emailInput.readOnly = loading;
        messageInput.readOnly = loading;
    };

    // Real-time feedback once a user interacts with a field
    nameInput.addEventListener("blur", validateName);
    emailInput.addEventListener("blur", validateEmail);
    messageInput.addEventListener("blur", validateMessage);

    nameInput.addEventListener("input", () => {
        if (nameInput.classList.contains("is-invalid")) validateName();
    });
    emailInput.addEventListener("input", () => {
        if (emailInput.classList.contains("is-invalid")) validateEmail();
    });
    messageInput.addEventListener("input", () => {
        if (messageInput.classList.contains("is-invalid")) validateMessage();
    });

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (isSubmitting) return;

        clearStatus();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();

        if (!isNameValid || !isEmailValid || !isMessageValid) {
            showStatus("error", "Please fix the highlighted fields before submitting.");
            return;
        }

        const payload = new URLSearchParams({
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            message: messageInput.value.trim()
        });

        setLoadingState(true);

        try {
            const response = await fetch(CONTACT_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"
                },
                body: payload.toString()
            });

            let result = null;
            try {
                result = await response.json();
            } catch {
                result = null;
            }

            if (response.ok && result && result.success) {
                showStatus(
                    "success",
                    result.message || "Your message has been submitted successfully."
                );
                contactForm.reset();
                setFieldError(nameInput, nameError, "");
                setFieldError(emailInput, emailError, "");
                setFieldError(messageInput, messageError, "");
            } else {
                const errorMessage =
                    (result && result.message) ||
                    "Unable to submit your message right now. Please try again.";
                showStatus("error", errorMessage);
            }
        } catch (error) {
            showStatus(
                "error",
                "Could not connect to the Maincrafts server. Please make sure the Spring Boot backend is running on localhost:8080."
            );
        } finally {
            setLoadingState(false);
        }
    });
});
