// ============================================
// GERENCIAMENTO DE IDIOMA
// ============================================

let currentLang = localStorage.getItem('codnodo-lang') || 'pt';

// Inicializar idioma ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    initMobileMenu();
    initScrollSpy();
    initFAQ();
    initSmoothScroll();
    initAnimations();
    updateWhatsAppLinks();
});

// Função para trocar idioma
function initLanguage() {
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }
    
    // Aplicar idioma salvo
    applyLanguage(currentLang);
}

function toggleLanguage() {
    currentLang = currentLang === 'pt' ? 'en' : 'pt';
    localStorage.setItem('codnodo-lang', currentLang);
    applyLanguage(currentLang);
    updateWhatsAppLinks();
}

function applyLanguage(lang) {
    // Atualizar todos os elementos com data-lang
    const ptElements = document.querySelectorAll('[data-lang="pt"]');
    const enElements = document.querySelectorAll('[data-lang="en"]');
    
    if (lang === 'pt') {
        ptElements.forEach(el => el.classList.remove('hidden'));
        enElements.forEach(el => el.classList.add('hidden'));
        
        // Atualizar botão de idioma
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.innerHTML = '<span data-lang="pt">PT</span><span data-lang="en" class="hidden">EN</span>';
        }
        
        // Atualizar lang do HTML
        document.documentElement.lang = 'pt-BR';
    } else {
        ptElements.forEach(el => el.classList.add('hidden'));
        enElements.forEach(el => el.classList.remove('hidden'));
        
        // Atualizar botão de idioma
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.innerHTML = '<span data-lang="pt" class="hidden">PT</span><span data-lang="en">EN</span>';
        }
        
        // Atualizar lang do HTML
        document.documentElement.lang = 'en';
    }
}

// ============================================
// ATUALIZAR LINKS DO WHATSAPP
// ============================================

function updateWhatsAppLinks() {
    const whatsappLinks = document.querySelectorAll('[data-whatsapp-pt], [data-whatsapp-en]');
    
    whatsappLinks.forEach(link => {
        if (currentLang === 'pt') {
            if (link.dataset.whatsappPt) {
                link.href = link.dataset.whatsappPt;
            }
        } else {
            if (link.dataset.whatsappEn) {
                link.href = link.dataset.whatsappEn;
            }
        }
    });
}

// ============================================
// FAQ ACCORDION
// ============================================

function initFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // Fechar todos os outros itens
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });
            
            // Abrir/fechar o item clicado
            if (!isActive) {
                faqItem.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
            } else {
                question.setAttribute('aria-expanded', 'false');
            }
        });
    });
}

// ============================================
// SMOOTH SCROLL
// ============================================

function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Ignorar links vazios
            if (href === '#' || href === '') {
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// MENU MOBILE
// ============================================

function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const nav = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (mobileMenuToggle && nav) {
        mobileMenuToggle.addEventListener('click', () => {
            const isActive = nav.classList.contains('active');
            nav.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
            mobileMenuToggle.setAttribute('aria-expanded', !isActive);
        });
        
        // Fechar menu ao clicar em um link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth < 1024) {
                    nav.classList.remove('active');
                    mobileMenuToggle.classList.remove('active');
                    mobileMenuToggle.setAttribute('aria-expanded', 'false');
                }
            });
        });
        
        // Fechar menu ao clicar fora
        document.addEventListener('click', (e) => {
            if (window.innerWidth < 1024 && 
                nav.classList.contains('active') &&
                !nav.contains(e.target) &&
                !mobileMenuToggle.contains(e.target)) {
                nav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

// ============================================
// SCROLL SPY - DESTACAR SEÇÃO ATIVA
// ============================================

function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (sections.length === 0 || navLinks.length === 0) return;
    
    function updateActiveSection() {
        const scrollPosition = window.pageYOffset + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveSection);
    updateActiveSection(); // Chamar uma vez ao carregar
}

// ============================================
// ANIMAÇÕES ON SCROLL
// ============================================

function initAnimations() {
    // Verificar se o Intersection Observer é suportado
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Adicionar delay escalonado para animação
                    setTimeout(() => {
                        entry.target.classList.add('fade-in-up');
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observar elementos que devem animar
        const animateElements = document.querySelectorAll(
            '.service-card, .why-item, .pain-item, .portfolio-card, .project-card, .faq-item'
        );
        
        animateElements.forEach(el => {
            observer.observe(el);
        });
        
        // Animar títulos de seção
        const sectionTitles = document.querySelectorAll('.section-title');
        const titleObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('scale-in');
                    titleObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        sectionTitles.forEach(title => {
            titleObserver.observe(title);
        });
    }
}

// ============================================
// TRACKING DE CLIQUES NO WHATSAPP (OPCIONAL)
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    
    whatsappLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Aqui você pode adicionar tracking de analytics
            // Exemplo: gtag('event', 'whatsapp_click', { ... });
            console.log('WhatsApp link clicked');
        });
    });
});

// ============================================
// HEADER SCROLL EFFECT (OPCIONAL)
// ============================================

let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.99)';
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    } else {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    }
    
    lastScroll = currentScroll;
});

