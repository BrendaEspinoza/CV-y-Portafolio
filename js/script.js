// Variable global para el modo oscuro
let isDarkMode = false;

// Inicialización
document.addEventListener('DOMContentLoaded', function () {
    initializeDarkMode();
    initializeContactForm();
    initializeHoverEffects();
    initializeSmoothScroll();
});

// 1. Modo claro/oscuro
function initializeDarkMode() {
    // Verificar preferencia guardada
    const savedTheme = localStorage.getItem('theme');
    isDarkMode = savedTheme === 'dark';

    // Aplicar tema inicial
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }

    // Crear botón de toggle
    createDarkModeToggle();
}

function createDarkModeToggle() {
    // Crear botón flotante
    const toggleButton = document.createElement('button');
    toggleButton.id = 'dark-mode-toggle';
    toggleButton.className = 'dark-mode-toggle';
    toggleButton.setAttribute('aria-label', 'Alternar modo oscuro');
    toggleButton.innerHTML = isDarkMode ? '🌙' : '☀️';

    // Estilos del botón
    Object.assign(toggleButton.style, {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        border: 'none',
        background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
        color: 'white',
        fontSize: '24px',
        cursor: 'pointer',
        zIndex: '1000',
        boxShadow: '0 4px 15px rgba(99, 102, 241, 0.3)',
        transition: 'all 0.3s ease'
    });

    // Evento click
    toggleButton.addEventListener('click', toggleDarkMode);

    // Efecto hover
    toggleButton.addEventListener('mouseenter', () => {
        toggleButton.style.transform = 'scale(1.1)';
        toggleButton.style.boxShadow = '0 6px 20px rgba(99, 102, 241, 0.4)';
    });

    toggleButton.addEventListener('mouseleave', () => {
        toggleButton.style.transform = 'scale(1)';
        toggleButton.style.boxShadow = '0 4px 15px rgba(99, 102, 241, 0.3)';
    });

    // Agregar al body
    document.body.appendChild(toggleButton);
}

function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    updateDarkMode();

    // Guardar preferencia
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');

}

function updateDarkMode() {
    const toggleButton = document.getElementById('dark-mode-toggle');

    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        toggleButton.innerHTML = '🌙';
    } else {
        document.body.classList.remove('dark-mode');
        toggleButton.innerHTML = '☀️';
    }
}

// 2. Formulario de contacto con validación
function initializeContactForm() {
    const form = document.getElementById('contactForm');

    if (form) {
        // Validación en tiempo real
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // Obtener datos
            const name = form.querySelector('[name="name"]').value.trim();
            const email = form.querySelector('[name="email"]').value.trim();
            const message = form.querySelector('[name="message"]').value.trim();

            // Validación
            let hasError = false;

            if (name.length < 2) {
                showFieldError(form.querySelector('[name="name"]'), 'Mínimo 2 caracteres');
                hasError = true;
            }

            if (!isValidEmail(email)) {
                showFieldError(form.querySelector('[name="email"]'), 'Email inválido');
                hasError = true;
            }

            if (message.length < 10) {
                showFieldError(form.querySelector('[name="message"]'), 'Mínimo 10 caracteres');
                hasError = true;
            }

            if (hasError) {
                alert("Por favor corrige los errores del formulario");
                return;
            }

            // Simular envío
            const submitButton = form.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;

            submitButton.innerHTML = '<span class="spinner"></span> Enviando...';
            submitButton.disabled = true;

            setTimeout(() => {
                alert("Mensaje enviado correctamente");
                form.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 2000);
        });
    }
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    if (field.name === 'name' && value.length < 2) {
        isValid = false;
        errorMessage = 'Mínimo 2 caracteres';
    } else if (field.name === 'email' && !isValidEmail(value)) {
        isValid = false;
        errorMessage = 'Email inválido';
    } else if (field.name === 'message' && value.length < 10) {
        isValid = false;
        errorMessage = 'Mínimo 10 caracteres';
    }

    if (!isValid) {
        showFieldError(field, errorMessage);
    }

    return isValid;
}

function showFieldError(field, message) {
    clearFieldError(field);

    field.style.borderColor = '#ef4444';
    field.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';

    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.cssText = `
        color: #ef4444;
        font-size: 0.875rem;
        margin-top: 0.25rem;
        display: block;
    `;

    field.parentNode.appendChild(errorElement);
}

function clearFieldError(field) {
    field.style.borderColor = '';
    field.style.boxShadow = '';

    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

// 3. Efectos hover en proyectos e imágenes
function initializeHoverEffects() {
    // Efectos en tarjetas de proyectos
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        enhancedCardHover(card);
    });

    // Efectos en imágenes
    const images = document.querySelectorAll('.project-img, .profile-img');
    images.forEach(img => {
        enhancedImageHover(img);
    });

    // Efectos en botones
    const buttons = document.querySelectorAll('.btn, .project-btn');
    buttons.forEach(btn => {
        enhancedButtonHover(btn);
    });
}

function enhancedCardHover(card) {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-10px)';
        this.style.boxShadow = '0 10px 20px rgba(0,0,0,0.15)';
        this.style.transition = 'all 0.3s ease';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '';
    });
}

function enhancedImageHover(img) {
    img.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.05)';
        this.style.filter = 'brightness(1.1) contrast(1.05)';
        this.style.transition = 'all 0.3s ease';
    });

    img.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
        this.style.filter = 'brightness(1) contrast(1)';
    });
}

function enhancedButtonHover(btn) {
    btn.addEventListener('mouseenter', function () {
        // Crear onda expansiva
        const ripple = document.createElement('span');
        Object.assign(ripple.style, {
            position: 'absolute',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.3)',
            transform: 'scale(0)',
            animation: 'ripple 0.6s linear',
            pointerEvents: 'none'
        });

        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.marginLeft = -size / 2 + 'px';
        ripple.style.marginTop = -size / 2 + 'px';

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
}

// 4. Smooth scroll en navegación
function initializeSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Altura del header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Highlight sección activa
    window.addEventListener('scroll', function () {
        let current = '';
        const sections = document.querySelectorAll('section[id]');

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop &&
                window.pageYOffset < sectionTop + sectionHeight) {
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
}

// 5. Funciones auxiliares
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// 6.funciones globales

window.toggleDarkMode = toggleDarkMode;

window.toggleProjectDetails = function (projectId) {
    const details = document.getElementById(`project-details-${projectId}`);

    if (details.style.display === "none") {
        details.style.display = "block";
    } else {
        details.style.display = "none";
    }
};