// Menu móvil
const hamburger = document.querySelector('.hamburger');


hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Cerrar menu al hacer click en un enlace

// Smooth scroll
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

// Formulario de contacto
const form = document.querySelector('.contacto-form');
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simular envío
    const button = form.querySelector('button');
    const originalText = button.textContent;
    
    button.textContent = 'Enviando...';
    button.disabled = true;
    
    setTimeout(() => {
        alert('¡Mensaje enviado correctamente! Te contactaremos pronto.');
        form.reset();
        button.textContent = originalText;
        button.disabled = false;
    }, 2000);
});

// Animación al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos
document.querySelectorAll('.servicio-card, .nosotros-text, .contacto-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style
    } 
});

// Navegación de la página
const navMenu = document.querySelector('.nav-menu');
navMenu.innerHTML = `
    <li><a href="index.html" class="nav-link">Inicio</a></li>
    <li><a href="nosotros.html" class="nav-link">Nosotros</a></li>
    <li><a href="servicios.html" class="nav-link">Servicios</a></li>
    <li><a href="contacto.html" class="nav-link">Contacto</a></li>
    <li><a href="login.html" class="nav-link">Mi Cuenta</a></li>
    <li><a href="https://wa.me/18495149819" class="nav-link whatsapp" target="_blank">
        <i class="fab fa-whatsapp"></i> WhatsApp
    </a></li>
`;