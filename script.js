// Menu mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Validação do formulário
const contactForm = document.getElementById('contact-form');
const modal = document.getElementById('confirmation-modal');
const closeModal = document.querySelector('.close');

// Função para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Função para mostrar erro
function showError(inputId, message) {
    const errorElement = document.getElementById(`${inputId}-error`);
    const inputElement = document.getElementById(inputId);
    
    errorElement.textContent = message;
    inputElement.style.borderColor = '#e74c3c';
}

// Função para limpar erro
function clearError(inputId) {
    const errorElement = document.getElementById(`${inputId}-error`);
    const inputElement = document.getElementById(inputId);
    
    errorElement.textContent = '';
    inputElement.style.borderColor = '#ddd';
}

// Validação em tempo real
document.getElementById('nome').addEventListener('input', function() {
    if (this.value.trim().length < 2) {
        showError('nome', 'Nome deve ter pelo menos 2 caracteres');
    } else {
        clearError('nome');
    }
});

document.getElementById('email').addEventListener('input', function() {
    if (!isValidEmail(this.value)) {
        showError('email', 'Por favor, insira um email válido');
    } else {
        clearError('email');
    }
});

document.getElementById('mensagem').addEventListener('input', function() {
    if (this.value.trim().length < 10) {
        showError('mensagem', 'Mensagem deve ter pelo menos 10 caracteres');
    } else {
        clearError('mensagem');
    }
});

// Envio do formulário
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    
    let isValid = true;
    
    // Validação final
    if (nome.length < 2) {
        showError('nome', 'Nome deve ter pelo menos 2 caracteres');
        isValid = false;
    }
    
    if (!isValidEmail(email)) {
        showError('email', 'Por favor, insira um email válido');
        isValid = false;
    }
    
    if (mensagem.length < 10) {
        showError('mensagem', 'Mensagem deve ter pelo menos 10 caracteres');
        isValid = false;
    }
    
    if (isValid) {
        // Simular envio
        console.log('Formulário enviado:', { nome, email, mensagem });
        
        // Limpar formulário
        contactForm.reset();
        
        // Mostrar modal de confirmação
        modal.style.display = 'block';
    }
});

// Fechar modal
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Scroll suave para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Highlight do menu ativo durante o scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const headerHeight = document.querySelector('header').offsetHeight;
        
        if (scrollY >= (sectionTop - headerHeight - 50)) {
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

// Efeito de digitação na introdução (opcional)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Inicializar efeito de digitação quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    const introText = "Olá! Meu nome é Bruno Lica. Sou estagiario de dados apaixonado por tecnologia e sempre em busca de novos aprendizados.";
    const introElement = document.querySelector('.sobre-texto p:first-child');
    
    if (introElement) {
        typeWriter(introElement, introText);
    }
});

// Sistema de tema claro/escuro
const themeToggle = document.createElement('button');
themeToggle.textContent = '🌙';
themeToggle.className = 'theme-toggle btn';
themeToggle.style.position = 'fixed';
themeToggle.style.bottom = '20px';
themeToggle.style.right = '20px';
themeToggle.style.zIndex = '1000';

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

document.body.appendChild(themeToggle);