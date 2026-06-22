/* ==========================================================================
   NEERAJ FITNESS GYM - INTERACTIVE LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       STICKY NAVIGATION & ACTIVE LINKS
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Sticky Navbar
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link Highlighting
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       MOBILE MENU (HAMBURGER)
       ========================================================================== */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* ==========================================================================
       SCROLL TO TOP BUTTON
       ========================================================================== */
    const scrollTopBtn = document.getElementById('scroll-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('active');
        } else {
            scrollTopBtn.classList.remove('active');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ==========================================================================
       TESTIMONIALS SLIDER
       ========================================================================== */
    const track = document.getElementById('testimonial-track');
    const dots = document.querySelectorAll('.testimonial-dot');
    let currentIndex = 0;
    const totalSlides = dots.length;
    let autoSlideInterval;

    function updateSlider(index) {
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
        currentIndex = index;
    }

    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const targetIndex = parseInt(e.target.getAttribute('data-index'));
            updateSlider(targetIndex);
            resetAutoSlide();
        });
    });

    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            let nextIndex = (currentIndex + 1) % totalSlides;
            updateSlider(nextIndex);
        }, 5000); // Shift every 5 seconds
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    startAutoSlide();

    /* ==========================================================================
       BMI CALCULATOR LOGIC
       ========================================================================== */
    const tabMetric = document.getElementById('tab-metric');
    const tabImperial = document.getElementById('tab-imperial');
    const inputsMetric = document.getElementById('inputs-metric');
    const inputsImperial = document.getElementById('inputs-imperial');
    const calcBtn = document.getElementById('bmi-calc-btn');

    // Values & Result DOMs
    const bmiScoreText = document.getElementById('bmi-score-text');
    const bmiStatusText = document.getElementById('bmi-status-text');
    const bmiAdviceText = document.getElementById('bmi-advice-text');
    const bmiGaugeCircle = document.getElementById('bmi-gauge-circle');

    let currentUnitMode = 'metric'; // 'metric' or 'imperial'

    // Tab Switching
    tabMetric.addEventListener('click', () => {
        tabMetric.classList.add('active');
        tabImperial.classList.remove('active');
        inputsMetric.style.display = 'grid';
        inputsImperial.style.display = 'none';
        currentUnitMode = 'metric';
    });

    tabImperial.addEventListener('click', () => {
        tabImperial.classList.add('active');
        tabMetric.classList.remove('active');
        inputsImperial.style.display = 'grid';
        inputsMetric.style.display = 'none';
        currentUnitMode = 'imperial';
    });

    // Calculate Action
    calcBtn.addEventListener('click', () => {
        let weight = 0;
        let heightInMeters = 0;
        let bmi = 0;

        if (currentUnitMode === 'metric') {
            const wVal = parseFloat(document.getElementById('weight-metric').value);
            const hVal = parseFloat(document.getElementById('height-metric').value);

            if (!wVal || !hVal || wVal <= 0 || hVal <= 0) {
                alert('Please enter valid weight and height numbers.');
                return;
            }

            weight = wVal;
            heightInMeters = hVal / 100;
            bmi = weight / (heightInMeters * heightInMeters);
        } else {
            const wVal = parseFloat(document.getElementById('weight-imperial').value);
            const hFt = parseFloat(document.getElementById('height-ft').value);
            const hIn = parseFloat(document.getElementById('height-in').value) || 0;

            if (!wVal || !hFt || wVal <= 0 || hFt <= 0) {
                alert('Please enter valid weight and height values.');
                return;
            }

            weight = wVal;
            const totalInches = (hFt * 12) + hIn;
            bmi = (weight / (totalInches * totalInches)) * 703;
        }

        displayBMI(bmi);
    });

    function displayBMI(bmi) {
        const formattedBmi = bmi.toFixed(1);
        bmiScoreText.textContent = formattedBmi;

        let status = '';
        let advice = '';
        let strokeColor = '';

        if (bmi < 18.5) {
            status = 'Underweight';
            advice = 'Focus on a structured calorie surplus program. Neeraj Fitness Gym has heavy strength equipment to help you build lean muscle safely.';
            strokeColor = '#f1c40f'; // Yellow
        } else if (bmi >= 18.5 && bmi < 24.9) {
            status = 'Normal Weight';
            advice = 'Great job! Maintain your physique with our hybrid strength and cardio equipment. Join Neeraj Sankhyan\'s coaching to fine-tune your performance.';
            strokeColor = '#2ecc71'; // Green
        } else if (bmi >= 25 && bmi < 29.9) {
            status = 'Overweight';
            advice = 'Target high-intensity cardio training coupled with structured weight training to build metabolic muscle and burn fat efficiently.';
            strokeColor = '#e67e22'; // Orange
        } else {
            status = 'Obese';
            advice = 'Begin with our low-impact cardio programs and guided strength training under the personal supervision of Neeraj Sankhyan to protect your joints.';
            strokeColor = '#e74c3c'; // Red
        }

        // Update Text
        bmiStatusText.textContent = status;
        bmiStatusText.style.color = strokeColor;
        bmiAdviceText.textContent = advice;

        // Animate Circle Gauge (dasharray = 471, represents circumference of r=75 circle)
        // Clamp BMI between 15 and 35 for scaling dashboard representation
        const clampedBmi = Math.max(15, Math.min(35, bmi));
        const percentage = (clampedBmi - 15) / (35 - 15);
        const offset = 471 - (percentage * 471);
        
        bmiGaugeCircle.style.stroke = strokeColor;
        bmiGaugeCircle.style.strokeDashoffset = offset;
    }

    /* ==========================================================================
       MEMBERSHIP ENQUIRY FORM & MODAL
       ========================================================================== */
    const inquiryForm = document.getElementById('inquiry-form');
    const successModal = document.getElementById('success-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalDismissBtn = document.getElementById('modal-dismiss-btn');
    const modalWhatsappBtn = document.getElementById('modal-whatsapp-btn');
    
    // Enroll buttons redirects to form
    const enrollBtn = document.getElementById('pricing-enroll-btn');
    if (enrollBtn) {
        enrollBtn.addEventListener('click', () => {
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => {
                document.getElementById('form-name').focus();
            }, 800);
        });
    }

    // Inquiry Form Submit
    inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('form-name').value;
        const phone = document.getElementById('form-phone').value;
        const interest = document.getElementById('form-purpose').value;
        const msg = document.getElementById('form-message').value;

        // Build WhatsApp Redirection Message Link
        const encodedText = encodeURIComponent(
            `Hi Neeraj, I want to join your gym!\n\n` +
            `*Name:* ${name}\n` +
            `*Phone:* ${phone}\n` +
            `*Program:* ${interest}\n` +
            `*Message:* ${msg}`
        );
        const whatsappUrl = `https://wa.me/919882281051?text=${encodedText}`;

        // Bind link to modal button
        modalWhatsappBtn.setAttribute('href', whatsappUrl);

        // Open Modal
        successModal.classList.add('active');

        // Reset Form
        inquiryForm.reset();
    });

    // Close Modal
    function closeModal() {
        successModal.classList.remove('active');
    }

    modalCloseBtn.addEventListener('click', closeModal);
    modalDismissBtn.addEventListener('click', closeModal);
    modalWhatsappBtn.addEventListener('click', closeModal);

    // Click outside modal content to close
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            closeModal();
        }
    });

    /* ==========================================================================
       SCROLL REVEAL ANIMATIONS (IntersectionObserver)
       ========================================================================== */
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

});
