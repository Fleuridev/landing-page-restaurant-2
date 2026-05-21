document.addEventListener('DOMContentLoaded', () => {

    // =========================================
    // 1. MENU MOBILE
    // =========================================
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });

        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.querySelector('i').classList.remove('fa-times');
                hamburger.querySelector('i').classList.add('fa-bars');
            });
        });
    }

    // =========================================
    // 2. ACTIVE LINK AU SCROLL
    // =========================================
    const sections = document.querySelectorAll('section');
    const navLi = document.querySelectorAll('.nav-links ul li a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 250)) {
                current = section.getAttribute('id');
            }
        });

        navLi.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href') === `#${current}`) {
                a.classList.add('active');
            }
        });
    });

    // =========================================
    // 3. ANIMATIONS CINÉMATIQUES AU SCROLL
    // =========================================
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // =========================================
    // 4. GESTION DU FORMULAIRE DE CONTACT
    // =========================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const inputs = contactForm.querySelectorAll('input, textarea');
            let filled = true;
            inputs.forEach(input => {
                if (input.value.trim() === '') {
                    filled = false;
                }
            });

            if (filled) {
                const btn = contactForm.querySelector('.btn');
                const originalText = btn.innerText;
                btn.innerText = '✓ Envoyé !';
                btn.style.background = '#2ecc71';
                btn.style.transform = 'scale(1.05)';
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = 'var(--primary-color)';
                    btn.style.transform = 'scale(1)';
                    contactForm.reset();
                }, 3000);
                alert('Merci ! Votre message a été envoyé avec succès.');
            } else {
                alert('Veuillez remplir tous les champs.');
            }
        });
    }

    // =========================================
    // 5. BOUTONS COMMANDER
    // =========================================
    const cartButtons = document.querySelectorAll('.add-cart');
    cartButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const originalContent = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Ajout...';
            this.style.background = '#27ae60';
            this.style.transform = 'scale(0.95)';

            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-check"></i> Ajouté !';
                this.style.transform = 'scale(1)';
                
                setTimeout(() => {
                    this.innerHTML = originalContent;
                    this.style.background = 'var(--secondary-color)';
                }, 1500);
            }, 800);
        });
    });

    console.log('✨ Fusion Restaurant - Version Cinématique & Premium chargée');
});