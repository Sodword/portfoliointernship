        // Typing Animation
        const typedTextSpan = document.querySelector(".typed-text");
        const textArray = ["Frontend Developer", "Graphic Designer", "UI/UX Specialist"];
        let textArrayIndex = 0;
        let charIndex = 0;

        function type() {
            if (charIndex < textArray[textArrayIndex].length) {
                typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, 100);
            } else {
                setTimeout(erase, 2000);
            }
        }

        function erase() {
            if (charIndex > 0) {
                typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, 50);
            } else {
                textArrayIndex++;
                if (textArrayIndex >= textArray.length) textArrayIndex = 0;
                setTimeout(type, 500);
            }
        }

        document.addEventListener("DOMContentLoaded", function() {
            if (textArray.length) setTimeout(type, 1000);
        });

        // Mobile Menu
        const hamburger = document.querySelector(".hamburger");
        const navLinks = document.querySelector(".nav-links");

        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            hamburger.querySelector('i').classList.toggle('fa-bars');
            hamburger.querySelector('i').classList.toggle('fa-times');
        });

        // Sticky Navbar
        window.addEventListener("scroll", () => {
            const nav = document.querySelector("nav");
            nav.classList.toggle("sticky", window.scrollY > 0);
        });

        // Theme Toggle
        const themeBtn = document.getElementById("theme-toggle");
        themeBtn.addEventListener("click", () => {
            document.body.getAttribute("data-theme") === "light" 
                ? document.body.removeAttribute("data-theme") 
                : document.body.setAttribute("data-theme", "light");
            
            const icon = themeBtn.querySelector("i");
            icon.classList.toggle("fa-moon");
            icon.classList.toggle("fa-sun");
        });

        // Reveal Animations
        const observerOptions = { threshold: 0.15 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("reveal");
                }
            });
        }, observerOptions);

        document.querySelectorAll("section").forEach(section => observer.observe(section));

        // Project Filter
        const filterBtns = document.querySelectorAll(".filter-btn");
        const projects = document.querySelectorAll(".project-card");

        filterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                filterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                
                const filter = btn.getAttribute("data-filter");
                projects.forEach(project => {
                    if (filter === "all" || project.getAttribute("data-category") === filter) {
                        project.style.display = "block";
                    } else {
                        project.style.display = "none";
                    }
                });
            });
        });