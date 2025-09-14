// Warren Buffett Value Investing Academy - Interactive Features

// Data from the application
const buffettQuotes = [
    "我們的投資策略是：當別人恐懼時我們貪婪，當別人貪婪時我們恐懼。",
    "時間是好投資的朋友，壞投資的敵人。",
    "價格是你付出的，價值是你得到的。",
    "永遠不要投資你不了解的業務。"
];

const valuePrinciples = {
    safety_margin: {
        title: "安全邊際",
        description: "以低於內在價值的價格買入股票，提供犯錯的緩衝空間。這是巴菲特投資哲學的核心，確保即使估值有誤，仍能獲得合理回報。",
        key_points: ["價格遠低於估值", "降低投資風險", "提供錯誤緩衝"]
    },
    mr_market: {
        title: "市場先生",
        description: "利用市場的情緒化波動，在恐慌時買入，狂熱時賣出。市場先生每天都會報價，但我們只在價格對我們有利時才與他交易。",
        key_points: ["市場情緒化", "逆向思考", "長期視角"]
    },
    economic_moat: {
        title: "護城河",
        description: "尋找具有持續競爭優勢的公司，能夠長期維持盈利能力。強大的護城河能保護公司免受競爭對手的侵害。",
        key_points: ["競爭優勢", "品牌價值", "持續盈利"]
    },
    circle_competence: {
        title: "能力圈",
        description: "只投資自己了解的行業和公司，避免投資複雜難懂的業務。待在能力圈內可以大大提高投資成功的機率。",
        key_points: ["專注熟悉領域", "深度研究", "避免複雜投資"]
    }
};

// DOM Elements
const navLinks = document.querySelectorAll('.nav__link');
const principleCards = document.querySelectorAll('.principle-card');
const principleDetail = document.getElementById('principle-detail');
const detailTitle = document.getElementById('detail-title');
const detailDescription = document.getElementById('detail-description');
const detailPoints = document.getElementById('detail-points');
const rotatingQuote = document.getElementById('rotating-quote');
const emotionNeedle = document.getElementById('emotion-needle');
const emotionAdvice = document.getElementById('emotion-advice');
const navToggle = document.querySelector('.nav__toggle');
const navMenu = document.querySelector('.nav__menu');

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeQuoteRotation();
    initializePrincipleCards();
    initializeEmotionMeter();
    initializeCompoundCalculator();
    initializeMobileNav();
    initializeScrollAnimations();
});

// Navigation functionality
function initializeNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            updateActiveNav(this);
        });
    });

    // Update active navigation on scroll
    window.addEventListener('scroll', updateActiveNavOnScroll);
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80; // Account for fixed nav
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

function updateActiveNav(activeLink) {
    navLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
}

function updateActiveNavOnScroll() {
    const sections = document.querySelectorAll('.section');
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            const activeLink = document.querySelector(`a[href="#${sectionId}"]`);
            if (activeLink) {
                updateActiveNav(activeLink);
            }
        }
    });
}

// Quote rotation functionality
function initializeQuoteRotation() {
    if (!rotatingQuote) return;
    
    let currentQuoteIndex = 0;
    
    function rotateQuote() {
        currentQuoteIndex = (currentQuoteIndex + 1) % buffettQuotes.length;
        rotatingQuote.style.opacity = '0';
        
        setTimeout(() => {
            rotatingQuote.textContent = buffettQuotes[currentQuoteIndex];
            rotatingQuote.style.opacity = '1';
        }, 300);
    }
    
    // Rotate quote every 5 seconds
    setInterval(rotateQuote, 5000);
}

// Principle cards functionality
function initializePrincipleCards() {
    if (!principleCards.length) return;
    
    principleCards.forEach(card => {
        card.addEventListener('click', function() {
            const principle = this.getAttribute('data-principle');
            showPrincipleDetail(principle);
            updateActivePrincipleCard(this);
        });
    });
}

function showPrincipleDetail(principleKey) {
    const principle = valuePrinciples[principleKey];
    if (!principle) return;
    
    detailTitle.textContent = principle.title;
    detailDescription.textContent = principle.description;
    
    // Clear and populate key points
    detailPoints.innerHTML = '';
    principle.key_points.forEach(point => {
        const li = document.createElement('li');
        li.textContent = point;
        detailPoints.appendChild(li);
    });
    
    // Smooth scroll to detail section
    principleDetail.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function updateActivePrincipleCard(activeCard) {
    principleCards.forEach(card => card.classList.remove('active'));
    activeCard.classList.add('active');
}

// Emotion meter functionality
function initializeEmotionMeter() {
    if (!emotionNeedle) return;
    
    // Set initial position
    setEmotion('neutral');
}

function setEmotion(emotion) {
    const needle = emotionNeedle;
    const advice = emotionAdvice;
    
    let position, adviceText;
    
    switch(emotion) {
        case 'fear':
            position = '16.66%'; // 1/6 of the way
            adviceText = '😱 市場恐慌時刻！這是巴菲特所說的"貪婪"時機。尋找被低估的優質公司，準備進場投資。';
            break;
        case 'neutral':
            position = '50%'; // Center
            adviceText = '😐 市場情緒中性，適合進行理性分析。專注於公司基本面，尋找具有競爭優勢的投資標的。';
            break;
        case 'greed':
            position = '83.33%'; // 5/6 of the way
            adviceText = '🤑 市場過度樂觀！這是巴菲特所說的"恐懼"時機。謹慎評估估值，考慮減持高估股票。';
            break;
        default:
            position = '50%';
            adviceText = '選擇市場情緒來獲得投資建議';
    }
    
    needle.style.left = position;
    advice.textContent = adviceText;
}

// Compound interest calculator
function initializeCompoundCalculator() {
    // Set initial calculation
    calculateCompound();
}

function calculateCompound() {
    const initialAmount = parseFloat(document.getElementById('initial-amount')?.value) || 100000;
    const annualRate = parseFloat(document.getElementById('annual-rate')?.value) || 7;
    const years = parseFloat(document.getElementById('investment-years')?.value) || 30;
    const monthlyInvestment = parseFloat(document.getElementById('monthly-investment')?.value) || 0;
    
    // Compound interest formula: A = P(1 + r/n)^(nt) + PMT * [((1 + r/n)^(nt) - 1) / (r/n)]
    const rate = annualRate / 100;
    const compoundFrequency = 12; // Monthly compounding
    const totalMonths = years * 12;
    
    // Calculate final amount with initial investment
    const finalAmountFromInitial = initialAmount * Math.pow(1 + rate/compoundFrequency, compoundFrequency * years);
    
    // Calculate final amount from monthly investments
    let finalAmountFromMonthly = 0;
    if (monthlyInvestment > 0) {
        finalAmountFromMonthly = monthlyInvestment * 
            ((Math.pow(1 + rate/compoundFrequency, totalMonths) - 1) / (rate/compoundFrequency));
    }
    
    const finalAmount = finalAmountFromInitial + finalAmountFromMonthly;
    const totalInvested = initialAmount + (monthlyInvestment * totalMonths);
    const totalProfit = finalAmount - totalInvested;
    
    // Update display
    const finalAmountElement = document.getElementById('final-amount');
    const totalInvestedElement = document.getElementById('total-invested');
    const totalProfitElement = document.getElementById('total-profit');
    
    if (finalAmountElement) {
        finalAmountElement.textContent = `NT$ ${Math.round(finalAmount).toLocaleString()}`;
    }
    if (totalInvestedElement) {
        totalInvestedElement.textContent = `NT$ ${Math.round(totalInvested).toLocaleString()}`;
    }
    if (totalProfitElement) {
        totalProfitElement.textContent = `NT$ ${Math.round(totalProfit).toLocaleString()}`;
    }
}

// Mobile navigation
function initializeMobileNav() {
    if (!navToggle || !navMenu) return;
    
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('show');
        this.textContent = navMenu.classList.contains('show') ? '✕' : '☰';
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('show');
            navToggle.textContent = '☰';
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('show');
            navToggle.textContent = '☰';
        }
    });
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.card, .principle-card, .scenario-card, .bias-card, .tip, .brand-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('zh-TW', {
        style: 'currency',
        currency: 'TWD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Add smooth scrolling for all internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add interactive effects to cards
function addCardInteractivity() {
    const cards = document.querySelectorAll('.card, .principle-card, .scenario-card, .bias-card, .resource-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Initialize card interactivity after DOM is loaded
document.addEventListener('DOMContentLoaded', addCardInteractivity);

// Add progress indicator functionality
function createProgressIndicator() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #1e3a8a, #fbbf24);
        z-index: 1000;
        transition: width 0.1s ease-out;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Initialize progress indicator
document.addEventListener('DOMContentLoaded', createProgressIndicator);

// Add interactive checklist functionality
function initializeChecklist() {
    const checkboxes = document.querySelectorAll('.checklist-item input[type="checkbox"]');
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const item = this.closest('.checklist-item');
            if (this.checked) {
                item.style.backgroundColor = 'var(--color-bg-3)';
                item.style.opacity = '0.8';
            } else {
                item.style.backgroundColor = 'transparent';
                item.style.opacity = '1';
            }
        });
    });
}

// Initialize checklist after DOM is loaded
document.addEventListener('DOMContentLoaded', initializeChecklist);

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        if (navMenu && navMenu.classList.contains('show')) {
            navMenu.classList.remove('show');
            navToggle.textContent = '☰';
        }
    }
});

// Add loading state management
function showLoading(element) {
    element.style.opacity = '0.6';
    element.style.pointerEvents = 'none';
}

function hideLoading(element) {
    element.style.opacity = '1';
    element.style.pointerEvents = 'auto';
}

// Export functions for external use if needed
window.ValueInvestingAcademy = {
    scrollToSection,
    setEmotion,
    calculateCompound,
    formatCurrency
};

// Add error handling for missing elements
function safeQuerySelector(selector) {
    const element = document.querySelector(selector);
    if (!element) {
        console.warn(`Element not found: ${selector}`);
    }
    return element;
}

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
const throttledScrollHandler = throttle(updateActiveNavOnScroll, 100);
window.removeEventListener('scroll', updateActiveNavOnScroll);
window.addEventListener('scroll', throttledScrollHandler);

// Add accessibility improvements
function improveAccessibility() {
    // Add ARIA labels to interactive elements
    const interactiveElements = document.querySelectorAll('button, .card, .principle-card');
    interactiveElements.forEach(element => {
        if (!element.getAttribute('aria-label') && !element.getAttribute('aria-labelledby')) {
            const text = element.textContent || element.innerText;
            if (text) {
                element.setAttribute('aria-label', text.trim());
            }
        }
    });
    
    // Add focus indicators
    const focusableElements = document.querySelectorAll('button, a, input, [tabindex]');
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid var(--color-accent-gold)';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
}

// Initialize accessibility improvements
document.addEventListener('DOMContentLoaded', improveAccessibility);