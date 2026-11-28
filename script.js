
// Select elements
const revealElements = document.querySelectorAll(
    'section:not(.hero), .skill-card, .project-card, .about-content'
);

// Add reveal class
revealElements.forEach(element => {
    element.classList.add('reveal');
});

// Scroll Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

// Observe elements
revealElements.forEach(element => {
    observer.observe(element);
});

// Active Navbar Link
const sections = document.querySelectorAll('main section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');

        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Skills Animation

const progressBars = document.querySelectorAll('.progress');

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            skillsObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5
});

progressBars.forEach(bar => {
    skillsObserver.observe(bar);
});

// Back To Top

const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

