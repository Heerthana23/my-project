// === Image Slider ===
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.slider .prev');
const nextBtn = document.querySelector('.slider .next');

function showSlide(n) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === n);
    });
}

function nextSlide() {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
}

function prevSlide() {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide(slideIndex);
}

// Auto change slide every 4 seconds
let sliderInterval = setInterval(nextSlide, 4000);

if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetInterval();
    });
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetInterval();
    });
}

function resetInterval() {
    clearInterval(sliderInterval);
    sliderInterval = setInterval(nextSlide, 4000);
}

// Show the first slide on page load
if (slides.length) showSlide(slideIndex);


// === Mobile Navigation Toggle ===
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('nav ul');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navList.classList.toggle('show');
    });
    // Optional: Close nav when a link is clicked (mobile UX)
    navList.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navList.classList.remove('show'));
    });
}

// === Contact Form Validation and Alert ===
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let valid = true;

        // Name validation
        const name = document.getElementById('name');
        const errorName = document.getElementById('error-name');
        if (!name.value.trim()) {
            errorName.textContent = 'Name is required.';
            valid = false;
        } else {
            errorName.textContent = '';
        }

        // Email validation
        const email = document.getElementById('email');
        const errorEmail = document.getElementById('error-email');
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            errorEmail.textContent = 'Email is required.';
            valid = false;
        } else if (!emailPattern.test(email.value.trim())) {
            errorEmail.textContent = 'Enter a valid email.';
            valid = false;
        } else {
            errorEmail.textContent = '';
        }

        // Date validation
        const date = document.getElementById('date');
        const errorDate = document.getElementById('error-date');
        if (!date.value) {
            errorDate.textContent = 'Please select a date.';
            valid = false;
        } else {
            errorDate.textContent = '';
        }

        // Message validation
        const message = document.getElementById('message');
        const errorMessage = document.getElementById('error-message');
        if (!message.value.trim()) {
            errorMessage.textContent = 'Message is required.';
            valid = false;
        } else {
            errorMessage.textContent = '';
        }

        // If all valid, show popup and reset form
        if (valid) {
            alert('Thank you for contacting us! We have received your message.');
            contactForm.reset();
        }
    });
}