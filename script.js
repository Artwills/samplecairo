document.addEventListener("DOMContentLoaded", () => {

    // 1. Sticky Header
    const header = document.querySelector(".header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 100) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }
    });

    // 2. Mobile Hamburger Menu
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        const icon = hamburger.querySelector("i");
        if (icon.classList.contains("fa-bars")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");
        } else {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
        }
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll(".nav-links li a").forEach(link => {
        link.addEventListener("click", () => {
            if (navLinks.classList.contains("active")) {
                navLinks.classList.remove("active");
                const icon = hamburger.querySelector("i");
                icon.classList.remove("fa-times");
                icon.classList.add("fa-bars");
            }
        });
    });

    // 3. Testimonial Carousel
    const carousel = document.querySelector(".testimonial-carousel");
    if (carousel) {
        const slides = carousel.querySelectorAll(".testimonial-slide");
        let currentSlide = 0;

        function showSlide(index) {
            slides.forEach((slide, i) => {
                slide.classList.remove("active");
                if (i === index) {
                    slide.classList.add("active");
                }
            });
        }
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }
        setInterval(nextSlide, 7000); // Cycle every 7 seconds
        showSlide(0);
    }

    // 4. Gallery Lightbox
    const modal = document.querySelector(".lightbox-modal");
    if (modal) {
        const modalImg = document.getElementById("lightbox-img");
        const modalCaption = document.querySelector(".lightbox-caption");
        const galleryItems = document.querySelectorAll(".gallery-item img");
        const closeBtn = document.querySelector(".lightbox-close");

        galleryItems.forEach(item => {
            item.addEventListener("click", () => {
                modal.style.display = "block";
                modalImg.src = item.src;
                modalCaption.textContent = item.dataset.caption || '';
            });
        });
        function closeModal() {
            modal.style.display = "none";
        }
        closeBtn.addEventListener("click", closeModal);
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // 5. Contact Form Validation
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");
        const formSuccess = document.getElementById("form-success");

        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            let isValid = validateForm();
            if (isValid) {
                console.log("Form Submitted:", { name: name.value, email: email.value, message: message.value });
                formSuccess.style.display = "block";
                contactForm.reset();
                setTimeout(() => {
                    formSuccess.style.display = "none";
                }, 5000);
            }
        });

        function validateForm() {
            let valid = true;
            clearError(name); clearError(email); clearError(message);
            if (name.value.trim() === "") { setError(name, "Name is required"); valid = false; }
            if (email.value.trim() === "") { setError(email, "Email is required"); valid = false; }
            else if (!isValidEmail(email.value.trim())) { setError(email, "A valid email is required"); valid = false; }
            if (message.value.trim() === "") { setError(message, "Message cannot be empty"); valid = false; }
            return valid;
        }
        function setError(input, msg) {
            const fg = input.parentElement;
            fg.classList.add("error");
            fg.querySelector(".error-message").textContent = msg;
        }
        function clearError(input) {
            input.parentElement.classList.remove("error");
        }
        function isValidEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }
    }

    // 6. Main Navigation Smooth Scroll (for all # links)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 70; // Height of sticky header
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // 7. Active Nav Link Highlighting on Scroll
    const sections = document.querySelectorAll("section[id]");
    const navLi = document.querySelectorAll(".nav-links li a");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= (sectionTop - 100)) { // 100px offset
                current = section.getAttribute("id");
            }
        });

        navLi.forEach(a => {
            a.classList.remove("active");
            if (a.getAttribute("href") === "#" + current) {
                a.classList.add("active");
            }
        });
        
        // Handle home separately
        if (window.scrollY < 400) {
             navLi.forEach(a => a.classList.remove("active"));
             document.querySelector('.nav-links a[href="#home"]').classList.add('active');
        }
    });

    // 8. NEW: Fade-in on Page Load (Hero Text)
    const loadItems = document.querySelectorAll('.reveal-on-load');
    loadItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('visible');
        }, index * 200); // Staggered load: 0ms, 200ms, 400ms
    });

    // 9. NEW: Fade-in on Scroll (Sections, Cards, etc.)
    const scrollItems = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, { threshold: 0.1 }); // Trigger when 10% of the item is visible

    scrollItems.forEach(item => {
        observer.observe(item);
    });

});