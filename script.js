// ===================================
// SMOOTH SCROLLING & ACTIVE NAV
// ===================================
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
});

// Smooth scroll for navigation links
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  });
});

// ===================================
// ENHANCED TYPEWRITER EFFECT
// ===================================
document.addEventListener('DOMContentLoaded', () => {
  const typewriterElement = document.getElementById('typewriter');
  const cursor = document.querySelector('.cursor');
  const roles = [
    "student",
    "junior software developer",
    "pianist",
    "cyber security enthusiast"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;
  let deletingSpeed = 50;
  let pauseDuration = 1500;

  function type() {
    const currentRole = roles[roleIndex];

    if (!isDeleting && charIndex <= currentRole.length) {
      // Typing
      typewriterElement.textContent = currentRole.substring(0, charIndex);
      charIndex++;

      if (charIndex > currentRole.length) {
        // Pause at end before deleting
        setTimeout(() => {
          isDeleting = true;
          type();
        }, pauseDuration);
        return;
      }

      setTimeout(type, typingSpeed);
    } else if (isDeleting && charIndex >= 0) {
      // Deleting
      typewriterElement.textContent = currentRole.substring(0, charIndex);
      charIndex--;

      if (charIndex < 0) {
        // Move to next role
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(type, 500);
        return;
      }

      setTimeout(type, deletingSpeed);
    }
  }

  // Start typewriter effect
  type();
});

// ===================================
// PROJECTS RENDERING
// ===================================
const projects = [
  {
    title: "Great Key Educational Consult",
    description: "A comprehensive educational platform offering home tuition, vacation classes, and homeschooling services with modern web design and user-friendly navigation.",
    image: "greatkey_screenshot.png",
    demoUrl: "https://www.greatkeyeducationalconsult.org",
    codeUrl: "https://github.com/theernestmensah",
    tags: ["HTML", "CSS", "JavaScript", "Education"]
  },
  {
    title: "AfriBlaze",
    description: "An e-commerce platform showcasing authentic African products with secure payment integration and modern UI.",
    image: "Screenshot 2025-02-22 162810.png",
    demoUrl: "https://yourportfolio.com",
    codeUrl: "https://github.com/yourusername/afriblaze",
    tags: ["HTML", "CSS", "JavaScript", "E-commerce"]
  },
  {
    title: "Weather Dashboard",
    description: "Real-time weather application with API integration, location services, and detailed forecasts.",
    image: "Screenshot 2025-02-22 162810.png",
    demoUrl: "https://yourweatherapp.com",
    codeUrl: "https://github.com/yourusername/weather-app",
    tags: ["API", "JavaScript", "Responsive Design"]
  },
  {
    title: "Portfolio Website",
    description: "A stunning personal portfolio featuring glassmorphism design and smooth animations.",
    image: "Screenshot 2025-02-22 162810.png",
    demoUrl: "#",
    codeUrl: "https://github.com/yourusername/portfolio",
    tags: ["HTML", "CSS", "Modern UI"]
  }
];

function displayProjects() {
  const projectGrid = document.querySelector('.project-grid');

  // Keep the first project card (static example) and add dynamic ones
  const staticCard = projectGrid.querySelector('.project-card');

  projects.forEach((project, index) => {
    // Skip first project if it's already shown as static
    if (index === 0) return;

    const projectCard = document.createElement('div');
    projectCard.className = 'project-card';
    projectCard.style.opacity = '0';
    projectCard.style.transform = 'translateY(30px)';

    projectCard.innerHTML = `
      <img src="${project.image}" alt="${project.title}" loading="lazy">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="project-links">
        <a href="${project.demoUrl}" class="btn" target="_blank" rel="noopener">Live Demo</a>
        <a href="${project.codeUrl}" class="btn-outline" target="_blank" rel="noopener">View Code</a>
      </div>
    `;

    projectGrid.appendChild(projectCard);

    // Animate card entrance
    setTimeout(() => {
      projectCard.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
      projectCard.style.opacity = '1';
      projectCard.style.transform = 'translateY(0)';
    }, 100 * index);
  });
}

// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.project-card, .about-container, .contact-container');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
  });
});

// ===================================
// DARK/LIGHT MODE TOGGLE
// ===================================
const darkModeToggle = document.getElementById('darkModeToggle');
const darkIcon = document.getElementById('darkIcon');
const lightIcon = document.getElementById('lightIcon');

// Check for saved theme preference or default to dark mode
const currentTheme = localStorage.getItem('theme') || 'dark';

function setTheme(theme) {
  if (theme === 'light') {
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
    darkIcon.style.display = 'none';
    lightIcon.style.display = 'inline-block';
  } else {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
    darkIcon.style.display = 'inline-block';
    lightIcon.style.display = 'none';
  }
  localStorage.setItem('theme', theme);
}

// Set initial theme
setTheme(currentTheme);

// Toggle theme on button click
darkModeToggle.addEventListener('click', () => {
  const newTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
  setTheme(newTheme);
});

// ===================================
// FOOTER YEAR UPDATE
// ===================================
document.getElementById('year').textContent = new Date().getFullYear();

// ===================================
// BACK TO TOP BUTTON
// ===================================
const backToTopButton = document.querySelector('.back-to-top');

backToTopButton.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Show/hide back to top button based on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTopButton.style.opacity = '1';
    backToTopButton.style.pointerEvents = 'auto';
  } else {
    backToTopButton.style.opacity = '0';
    backToTopButton.style.pointerEvents = 'none';
  }
});

// ===================================
// SKILL BARS ANIMATION ON SCROLL
// ===================================
const skillBars = document.querySelectorAll('.progress');
let skillsAnimated = false;

function animateSkills() {
  const skillsSection = document.querySelector('.about');
  const sectionTop = skillsSection.offsetTop;
  const sectionHeight = skillsSection.offsetHeight;
  const scrollY = window.scrollY;

  if (scrollY > sectionTop - window.innerHeight / 2 &&
    scrollY < sectionTop + sectionHeight &&
    !skillsAnimated) {
    skillBars.forEach(bar => {
      bar.style.animation = 'slideInProgress 1.5s cubic-bezier(0.4, 0, 0.2, 1) forwards';
    });
    skillsAnimated = true;
  }
}

window.addEventListener('scroll', animateSkills);

// ===================================
// INITIALIZE ON LOAD
// ===================================
document.addEventListener('DOMContentLoaded', () => {
  displayProjects();

  // Add smooth entrance animation to hero
  const heroText = document.querySelector('.hero-text');
  const heroImage = document.querySelector('.hero-image');

  setTimeout(() => {
    heroText.style.opacity = '1';
    heroText.style.transform = 'translateY(0)';
  }, 100);

  setTimeout(() => {
    heroImage.style.opacity = '1';
    heroImage.style.transform = 'translateY(0)';
  }, 300);

  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});

// ===================================
// FORM VALIDATION & ENHANCEMENT
// ===================================
const contactForm = document.querySelector('.fs-form');

contactForm.addEventListener('submit', (e) => {
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  // Basic validation (browser handles required fields)
  if (nameInput.value.trim().length < 2) {
    e.preventDefault();
    alert('Please enter a valid name');
    nameInput.focus();
    return;
  }

  if (messageInput.value.trim().length < 10) {
    e.preventDefault();
    alert('Please enter a message with at least 10 characters');
    messageInput.focus();
    return;
  }

  // If validation passes, form will submit
  console.log('Form submitted successfully');
});