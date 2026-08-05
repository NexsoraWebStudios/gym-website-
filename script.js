/* ==========================================================================
   TITANX FITNESS - INTERACTIVE ENGINE & UI CONTROLLER
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // --------------------------------------------------
    // 1. Loading Screen Handler
    // --------------------------------------------------
    const loader = document.getElementById("loader");
    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.style.opacity = "0";
            setTimeout(() => { loader.style.display = "none"; }, 500);
        }, 600);
    });

    // --------------------------------------------------
    // 2. Navbar Scrolling & Mobile Menu Toggle
    // --------------------------------------------------
    const navbar = document.getElementById("navbar");
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-item").forEach(item => {
        item.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });

    // --------------------------------------------------
    // 3. Theme Toggle (Dark Mode / Light Mode)
    // --------------------------------------------------
    const themeBtn = document.getElementById("theme-toggle");
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
        const icon = themeBtn.querySelector("i");
        if (document.body.classList.contains("light-theme")) {
            icon.className = "fa-solid fa-sun";
        } else {
            icon.className = "fa-solid fa-moon";
        }
    });

    // --------------------------------------------------
    // 4. Scroll Reveal Animations (IntersectionObserver)
    // --------------------------------------------------
    const observerOptions = { threshold: 0.15 };
    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("animated");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll(".animate-on-scroll").forEach(el => {
        scrollObserver.observe(el);
    });

    // --------------------------------------------------
    // 5. Schedule Filter Logic
    // --------------------------------------------------
    const filterBtns = document.querySelectorAll(".filter-btn");
    const scheduleRows = document.querySelectorAll("#schedule-body tr");

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const day = btn.getAttribute("data-day");
            scheduleRows.forEach(row => {
                if (day === "all" || row.getAttribute("data-day") === day) {
                    row.style.display = "table-row";
                } else {
                    row.style.display = "none";
                }
            });
        });
    });

    // --------------------------------------------------
    // 6. BMI Calculator Logic
    // --------------------------------------------------
    const calcBmiBtn = document.getElementById("calc-bmi-btn");
    calcBmiBtn.addEventListener("click", () => {
        const height = parseFloat(document.getElementById("bmi-height").value);
        const weight = parseFloat(document.getElementById("bmi-weight").value);
        const resultBox = document.getElementById("bmi-result");
        const valSpan = document.getElementById("bmi-val");
        const statusSpan = document.getElementById("bmi-status");

        if (height > 0 && weight > 0) {
            const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
            let status = "";
            if (bmi < 18.5) status = "Underweight";
            else if (bmi < 24.9) status = "Optimal Normal Weight";
            else if (bmi < 29.9) status = "Overweight";
            else status = "Obese";

            valSpan.textContent = bmi;
            statusSpan.textContent = status;
            resultBox.classList.remove("hidden");
        } else {
            alert("Please enter valid positive numbers for height and weight.");
        }
    });

    // --------------------------------------------------
    // 7. Daily Calorie Calculator Logic
    // --------------------------------------------------
    const calcCalBtn = document.getElementById("calc-cal-btn");
    calcCalBtn.addEventListener("click", () => {
        const age = parseFloat(document.getElementById("cal-age").value);
        const gender = document.getElementById("cal-gender").value;
        const height = parseFloat(document.getElementById("cal-height").value);
        const weight = parseFloat(document.getElementById("cal-weight").value);
        const activity = parseFloat(document.getElementById("cal-activity").value);
        const resultBox = document.getElementById("cal-result");
        const valSpan = document.getElementById("cal-val");

        if (age > 0 && height > 0 && weight > 0) {
            let bmr = 0;
            if (gender === "male") {
                bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
            } else {
                bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
            }
            const tdee = Math.round(bmr * activity);
            valSpan.textContent = tdee;
            resultBox.classList.remove("hidden");
        } else {
            alert("Please complete all calorie calculator fields.");
        }
    });

    // --------------------------------------------------
    // 8. Transformation Before/After Slider Control
    // --------------------------------------------------
    const baSlider = document.getElementById("ba-slider-input");
    const afterImgBox = document.getElementById("after-img-box");
    const baLine = document.getElementById("ba-line");

    if (baSlider) {
        baSlider.addEventListener("input", (e) => {
            const val = e.target.value;
            afterImgBox.style.width = `${val}%`;
            baLine.style.left = `${val}%`;
        });
    }

    // --------------------------------------------------
    // 9. Lightbox Modal Control
    // --------------------------------------------------
    const lightbox = document.getElementById("lightbox-modal");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxClose = document.querySelector(".lightbox-close");

    document.querySelectorAll(".gallery-item img").forEach(img => {
        img.addEventListener("click", () => {
            lightbox.style.display = "flex";
            lightboxImg.src = img.src;
        });
    });

    lightboxClose.addEventListener("click", () => {
        lightbox.style.display = "none";
    });

    // --------------------------------------------------
    // 10. Testimonial Slider Mechanism
    // --------------------------------------------------
    const track = document.getElementById("testimonial-track");
    const slides = document.querySelectorAll(".testimonial-slide");
    const prevBtn = document.getElementById("prev-test");
    const nextBtn = document.getElementById("next-test");
    let currentIndex = 0;

    function updateSlide() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    nextBtn.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlide();
    });

    prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlide();
    });

    // --------------------------------------------------
    // 11. FAQ Accordion Control
    // --------------------------------------------------
    document.querySelectorAll(".faq-item").forEach(item => {
        item.addEventListener("click", () => {
            item.classList.toggle("active");
        });
    });

    // --------------------------------------------------
    // 12. Membership Registration Modal Control
    // --------------------------------------------------
    const modal = document.getElementById("membership-modal");
    const modalClose = document.querySelector(".modal-close");
    const joinButtons = document.querySelectorAll('a[href="#membership-modal"]');

    joinButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            modal.style.display = "flex";
        });
    });

    modalClose.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
        if (e.target === lightbox) {
            lightbox.style.display = "none";
        }
    });

    // Form Submission Handling
    const regForm = document.getElementById("registration-form");
    regForm.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Thank you for applying to TitanX Fitness! Our VIP Concierge team will contact you shortly.");
        modal.style.display = "none";
        regForm.reset();
    });

});