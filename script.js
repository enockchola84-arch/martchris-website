document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic Footer Year
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 2. Mobile Navigation Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
            });
        });
    }

    // 3. Full-Viewport Hero Slideshow with Bidirectional Text Animation
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const dotsContainer = document.getElementById('sliderDots');

    let currentSlide = 0;
    let slideInterval;
    const slideDuration = 6500; // 6.5 seconds per slide

    // Create pagination dots dynamically
    slides.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetTimer();
        });
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    function startTimer() {
        slideInterval = setInterval(nextSlide, slideDuration);
    }

    function resetTimer() {
        clearInterval(slideInterval);
        startTimer();
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetTimer();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetTimer();
        });
    }

    startTimer();

    // 4. Interactive Services Category Filter
    const tabBtns = document.querySelectorAll('.tab-btn');
    const serviceCards = document.querySelectorAll('.service-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            serviceCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 5. Contact Form Submission Handler (Opens pre-filled email client)
    const inquiryForm = document.getElementById('inquiryForm');
    const formFeedback = document.getElementById('formFeedback');

    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const service = document.getElementById('serviceSelect').value;
            const message = document.getElementById('message').value.trim();

            const subject = encodeURIComponent(`Website Inquiry: ${service} - ${name}`);
            const body = encodeURIComponent(
                `Client/Company: ${name}\n` +
                `Email: ${email}\n` +
                `Phone: ${phone}\n` +
                `Service Area: ${service}\n\n` +
                `Project / Supply Details:\n${message}`
            );

            formFeedback.textContent = 'Preparing your inquiry for Martchris Investments Ltd...';
            window.location.href = `mailto:info@martchrisinv.com?cc=martchrisinv@gmail.com&subject=${subject}&body=${body}`;
        });
    }
});
// Automatic Self-Playing Capabilities Slideshow (Images + Info)
    const capSlides = document.querySelectorAll('.capability-slide');
    const capProgress = document.getElementById('capabilityProgress');
    const capDuration = 5000; // 5 seconds per capability slide

    if (capSlides.length > 0) {
        let capIndex = 0;

        function animateProgressBar() {
            if (!capProgress) return;
            capProgress.style.transition = 'none';
            capProgress.style.width = '0%';
            // Force browser reflow so the animation restarts cleanly
            void capProgress.offsetWidth;
            capProgress.style.transition = `width ${capDuration}ms linear`;
            capProgress.style.width = '100%';
        }

        function advanceCapabilitySlide() {
            capSlides[capIndex].classList.remove('active');
            capIndex = (capIndex + 1) % capSlides.length;
            capSlides[capIndex].classList.add('active');
            animateProgressBar();
        }

        // Start immediately on page load
        animateProgressBar();
        setInterval(advanceCapabilitySlide, capDuration);
    }
    // Electronic Contact Form Submission Handler
    const inquiryForm = document.getElementById('inquiryForm');
    const formFeedback = document.getElementById('formFeedback');

    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const requestType = document.getElementById('requestType').value;
            const name = document.getElementById('fullName').value.trim();
            const company = document.getElementById('companyName').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const service = document.getElementById('serviceSelect').value;
            const message = document.getElementById('message').value.trim();

            const subject = encodeURIComponent(`${requestType} Request: ${service} - ${company}`);
            const body = encodeURIComponent(
                `Request Type: ${requestType}\n` +
                `Name: ${name}\n` +
                `Company / Organization: ${company}\n` +
                `Email: ${email}\n` +
                `Phone: ${phone}\n` +
                `Service / Supply Area: ${service}\n\n` +
                `Details:\n${message}`
            );

            formFeedback.textContent = 'Opening your email application to send your electronic inquiry...';
            window.location.href = `mailto:info@martchrisinv.com?cc=martchrisinv@gmail.com&subject=${subject}&body=${body}`;
        });
    }
