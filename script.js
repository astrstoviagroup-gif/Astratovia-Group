// DOM Elements
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links li');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinksItems.forEach(item => {
    item.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            
            // Stagger animation for service cards
            if (entry.target.classList.contains('service-card')) {
                const cards = document.querySelectorAll('.service-card');
                cards.forEach((card, index) => {
                    card.style.transitionDelay = `${index * 0.1}s`;
                });
            }
        }
    });
}, observerOptions);

// Observe elements for animation
const animateElements = document.querySelectorAll('.service-card, .why-us-card, .contact-item, .about-content');
animateElements.forEach(el => observer.observe(el));

// Form submission handling with Formspree
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formStatus = this.querySelector('.form-status');
        const submitBtn = this.querySelector('button[type="submit"]');
        
        // Change button text to indicate loading
        const originalBtnText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        try {
            const response = await fetch(this.action, {
                method: 'POST',
                body: new FormData(this),
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                // Show success message
                formStatus.textContent = 'Thank you! Your message has been sent successfully.';
                formStatus.className = 'form-status success';
                this.reset();
            } else {
                // Show error message
                const data = await response.json();
                formStatus.textContent = data.error || 'Something went wrong. Please try again.';
                formStatus.className = 'form-status error';
            }
        } catch (error) {
            // Show error message
            formStatus.textContent = 'Something went wrong. Please try again.';
            formStatus.className = 'form-status error';
        }
        
        // Reset button
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
    });
}

// Newsletter form handling
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input').value;
        
        if (email) {
            alert('Thank you for subscribing to our newsletter!');
            this.reset();
        }
    });
}

// Add CSS for scroll animations
const style = document.createElement('style');
style.textContent = `
    .service-card,
    .why-us-card,
    .contact-item {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .service-card.animate,
    .why-us-card.animate,
    .contact-item.animate {
        opacity: 1;
        transform: translateY(0);
    }
    
    .about-content {
        opacity: 0;
        transform: translateX(30px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    .about-content.animate {
        opacity: 1;
        transform: translateX(0);
    }
`;
document.head.appendChild(style);

// Trigger initial animations on page load
window.addEventListener('load', () => {
    // Add animate class to hero elements
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.querySelectorAll('h1, p, .hero-buttons, .hero-stats').forEach(el => {
            el.style.opacity = '1';
        });
    }
});

// Active link highlighting based on scroll position
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const navbarHeight = navbar.offsetHeight;
        
        if (scrollY >= sectionTop - navbarHeight - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinksItems.forEach(li => {
        li.querySelector('a')?.classList.remove('active');
        if (li.querySelector('a')?.getAttribute('href') === `#${current}`) {
            li.querySelector('a')?.classList.add('active');
        }
    });
});

// Add active class styles
const activeStyle = document.createElement('style');
activeStyle.textContent = `
    .nav-links a.active {
        color: var(--accent-color) !important;
    }
`;
document.head.appendChild(activeStyle);

// AI Chatbot Functionality
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotContainer = document.getElementById('chatbotContainer');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');
const chatbotMessages = document.getElementById('chatbotMessages');
const suggestionBtns = document.querySelectorAll('.suggestion-btn');

// Toggle chatbot
if (chatbotToggle && chatbotContainer) {
    chatbotToggle.addEventListener('click', () => {
        chatbotContainer.classList.toggle('active');
    });
}

if (chatbotClose && chatbotContainer) {
    chatbotClose.addEventListener('click', () => {
        chatbotContainer.classList.remove('active');
    });
}

// Chatbot responses - AI knowledge base
const chatbotResponses = {
    greetings: [
        "Hello! How can I help you today?",
        "Hi there! I'm here to brainstorm with you. What would you like to discuss?",
        "Welcome! Let's talk about how we can transform your business."
    ],
    itServices: {
        keywords: ['it solutions', 'software', 'development', 'web', 'mobile', 'app'],
        response: "Our IT Solutions include custom software development, web applications, mobile apps, and enterprise solutions. We streamline your operations with tailored technology. Would you like to discuss a specific project?"
    },
    businessConsulting: {
        keywords: ['consulting', 'business', 'strategy', 'process', 'efficiency'],
        response: "Our Business Consulting services help optimize your processes, increase efficiency, and drive growth. We provide strategic advisory to navigate the digital landscape. What challenges are you facing?"
    },
    cloudSolutions: {
        keywords: ['cloud', 'migration', 'infrastructure', 'aws', 'azure'],
        response: "We offer cloud migration, infrastructure management, and scalable cloud architectures. Our cloud solutions help modern businesses reduce costs and improve flexibility. Are you considering cloud migration?"
    },
    digitalTransformation: {
        keywords: ['digital', 'transformation', 'modernize', 'upgrade', 'innovation'],
        response: "Digital Transformation is about modernizing your business to stay competitive. We provide end-to-end strategies that leverage technology to transform your operations, customer experience, and business model. Where would you like to start?"
    },
    itSupport: {
        keywords: ['support', 'help', 'technical', 'maintenance', '24/7'],
        response: "Our IT Support includes 24/7 technical support and managed services to keep your systems running smoothly. We provide proactive monitoring and rapid issue resolution. How can we support your team?"
    },
    contact: {
        keywords: ['contact', 'email', 'phone', 'reach', 'talk'],
        response: "You can reach us at luxiadigitalgroupe@gmail.com or use the contact form on this page. We'd love to hear about your project! Would you like to schedule a consultation?"
    },
    pricing: {
        keywords: ['price', 'cost', 'pricing', 'budget', 'quote'],
        response: "Our pricing varies based on project scope and requirements. We offer customized solutions tailored to your needs. Let's discuss your project to get a detailed quote."
    },
    timeline: {
        keywords: ['time', 'timeline', 'how long', 'when', 'deadline'],
        response: "Project timelines depend on complexity and scope. During our initial consultation, we'll provide a detailed timeline. What type of project are you considering?"
    },
    default: "That's a great topic! Let's brainstorm how we can help. Tell me more about your business challenges or the project you have in mind. Our team of experts is ready to assist you."
};

// Find matching response
function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Check for greeting
    const greetingKeywords = ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon'];
    if (greetingKeywords.some(keyword => lowerMessage.includes(keyword))) {
        return chatbotResponses.greetings[Math.floor(Math.random() * chatbotResponses.greetings.length)];
    }
    
    // Check each category
    for (const [category, data] of Object.entries(chatbotResponses)) {
        if (category === 'greetings' || category === 'default') continue;
        
        if (data.keywords && data.keywords.some(keyword => lowerMessage.includes(keyword))) {
            return data.response;
        }
    }
    
    return chatbotResponses.default;
}

// Add message to chat
function addMessage(message, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${isUser ? 'chatbot-message-user' : 'chatbot-message-bot'}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'chatbot-message-content';
    
    const p = document.createElement('p');
    p.textContent = message;
    
    contentDiv.appendChild(p);
    messageDiv.appendChild(contentDiv);
    chatbotMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

// Show typing indicator
function showTyping() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chatbot-message chatbot-message-bot';
    typingDiv.id = 'typingIndicator';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'chatbot-message-content';
    
    const typing = document.createElement('div');
    typing.className = 'typing-indicator';
    typing.innerHTML = '<span></span><span></span><span></span>';
    
    contentDiv.appendChild(typing);
    typingDiv.appendChild(contentDiv);
    chatbotMessages.appendChild(typingDiv);
    
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

// Remove typing indicator
function removeTyping() {
    const typing = document.getElementById('typingIndicator');
    if (typing) {
        typing.remove();
    }
}

// Send message
function sendMessage() {
    const message = chatbotInput.value.trim();
    
    if (!message) return;
    
    // Add user message
    addMessage(message, true);
    chatbotInput.value = '';
    
    // Show typing indicator
    showTyping();
    
    // Simulate AI response delay
    setTimeout(() => {
        removeTyping();
        const response = getBotResponse(message);
        addMessage(response, false);
    }, 1500);
}

// Event listeners
if (chatbotSend) {
    chatbotSend.addEventListener('click', sendMessage);
}

if (chatbotInput) {
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

// Suggestion buttons
if (suggestionBtns) {
    suggestionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const message = btn.getAttribute('data-message');
            chatbotInput.value = message;
            sendMessage();
        });
    });
}

