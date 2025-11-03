document.addEventListener('DOMContentLoaded', () => {
    // === 1. Seletores de Elementos ===
    const mobileMenuIcon = document.querySelector('.mobile-menu-icon');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.main-nav a');
    const contactForm = document.querySelector('.contact-form');
    const header = document.querySelector('.main-header');
    const messageTextarea = document.getElementById('message');

    // === 2. Funcionalidade do Menu Mobile (Toggle) ===
    if (mobileMenuIcon && mainNav) {
        mobileMenuIcon.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            const isActive = mainNav.classList.contains('active');
            // Acessibilidade: Atualiza o estado expandido
            mobileMenuIcon.setAttribute('aria-expanded', isActive);
        });
    }

    // === 3. Fechar Menu ao Clicar em Link de Navegação ===
    if (navLinks.length > 0 && mainNav && mobileMenuIcon) {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                // Remove a classe 'active' para fechar o menu
                mainNav.classList.remove('active');
                // Acessibilidade: Atualiza para fechado
                mobileMenuIcon.setAttribute('aria-expanded', false);
            });
        });
    }

    // === 4. Fechar Menu Clicando Fora do Menu/Ícone ===
    if (mainNav && mobileMenuIcon) {
        document.addEventListener('click', (e) => {
            // Verifica se o clique não foi dentro do menu nem no ícone
            const isClickInsideMenu = e.target.closest('.main-nav');
            const isClickOnIcon = e.target.closest('.mobile-menu-icon');

            if (!isClickInsideMenu && !isClickOnIcon) {
                mainNav.classList.remove('active');
                mobileMenuIcon.setAttribute('aria-expanded', false);
            }
        });
    }

    // ---

    // === 5. Validação e Submissão do Formulário de Contato ===
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Pega os valores e remove espaços em branco no início/fim
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            // Validação de campos vazios
            if (!name || !email || !subject || !message) {
                alert('Por favor, preencha todos os campos obrigatórios (*)');
                return;
            }

            // Validação de email usando a função externa isValidEmail
            if (!isValidEmail(email)) {
                alert('Por favor, insira um email válido');
                return;
            }

            // Simulação de envio bem-sucedido
            alert(`Obrigado, ${name}! Sua mensagem foi recebida. Entraremos em contato em breve.`);
            contactForm.reset();
            // Limpa o localStorage após o envio bem-sucedido
            clearFormData();
        });
    }

    // ---

    // === 6. Rolagem Suave (Smooth Scrolling) ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            // Garante que não está apenas # e que o elemento alvo existe
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start' // Garante que o elemento fique no topo da viewport
                });
                // Fecha o menu móvel após a rolagem (melhoria de UX)
                if(mainNav && mobileMenuIcon && mainNav.classList.contains('active')) {
                     mainNav.classList.remove('active');
                     mobileMenuIcon.setAttribute('aria-expanded', false);
                }
            }
        });
    });

    // ---

    // === 7. Animação de Elementos ao Rolar (IntersectionObserver) ===
    // Opções CORRIGIDAS para o IntersectionObserver
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target); // Para de observar após a animação
                }
            });
        }, observerOptions);

        // Aplica estilos iniciais e observa os elementos
        document.querySelectorAll('.gallery-item, .testimonial-card').forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    }

    // ---

    // === 8. Sombra no Header ao Rolar (Scroll Event) ===
    if (header) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            // Altera a sombra do cabeçalho após rolar 50px
            if (scrollTop > 50) {
                header.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.15)';
            } else {
                header.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
            }
            // Não é necessário manter lastScrollTop neste caso simples
        });
    }


    // === 9. Limite de Caracteres na Textarea 'message' ===
    const maxChars = 1000;
    if (messageTextarea) {
        messageTextarea.addEventListener('input', () => {
            const currentLength = messageTextarea.value.length;
            if (currentLength > maxChars) {
                messageTextarea.value = messageTextarea.value.substring(0, maxChars);
                // Opcional: Adicionar feedback visual ao usuário
                // console.warn(`Limite de ${maxChars} caracteres atingido.`);
            }
        });
    }

    // === 10. Carregamento Lazy de Imagens (Lazy Loading) ===
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    // Usa data-src se existir, senão usa o src original (já que não foi carregado)
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        delete img.dataset.src; // Opcional: Remove para evitar re-carregamento
                    }
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        // Observa apenas imagens que têm o atributo data-src
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // === Logs de Confirmação ===
    console.log('✅ JavaScript principal carregado com sucesso!');
});

// ---

// === Funções Auxiliares Fora do DOMContentLoaded ===

/**
 * Valida o formato de um endereço de e-mail.
 * @param {string} email - O endereço de e-mail a ser validado.
 * @returns {boolean} - True se o e-mail for válido, False caso contrário.
 */
function isValidEmail(email) {
    // Regex padrão para validação de e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Formata um número de telefone no formato (XX) XXXXX-XXXX ou (XX) XXXX-XXXX.
 * @param {string} phone - O número de telefone não formatado.
 * @returns {string} - O número formatado ou o original se a formatação falhar.
 */
function formatPhoneNumber(phone) {
    const cleaned = phone.replace(/\D/g, ''); // Remove todos os não-dígitos
    // Captura DDD, 4 ou 5 dígitos centrais e 4 dígitos finais
    const match = cleaned.match(/^(\d{2})(\d{4,5})(\d{4})$/);
    if (match) {
        return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phone;
}

/**
 * Salva o estado atual dos campos do formulário no Local Storage.
 */
function saveFormData() {
    // O if dentro da função DOMContentLoaded já garante que o form existe
    const form = document.querySelector('.contact-form');
    if (!form || typeof(Storage) === 'undefined') return;

    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        // Salva sempre que o valor do campo muda
        input.addEventListener('input', () => { // Usar 'input' é mais responsivo que 'change'
            localStorage.setItem(`form_${input.id}`, input.value);
        });
    });
}

/**
 * Restaura os dados do formulário a partir do Local Storage.
 */
function restoreFormData() {
    const form = document.querySelector('.contact-form');
    if (!form || typeof(Storage) === 'undefined') return;

    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        const savedValue = localStorage.getItem(`form_${input.id}`);
        if (savedValue) {
            input.value = savedValue;
        }
    });
}

/**
 * Limpa os dados do formulário do Local Storage.
 */
function clearFormData() {
    const form = document.querySelector('.contact-form');
    if (!form || typeof(Storage) === 'undefined') return;

    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        localStorage.removeItem(`form_${input.id}`);
    });
}


// === Inicialização da Persistência de Dados (Local Storage) ===
// Garante que saveFormData e restoreFormData sejam chamados após o DOM estar pronto,
// independentemente de quando o script é carregado.
if (typeof(Storage) !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            saveFormData();
            restoreFormData();
        });
    } else {
        saveFormData();
        restoreFormData();
    }
} else {
    console.warn('⚠️ Local Storage não suportado. A persistência dos dados do formulário está desabilitada.');
}document.addEventListener('DOMContentLoaded', () => {
    // === 1. Seletores de Elementos ===
    const mobileMenuIcon = document.querySelector('.mobile-menu-icon');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.main-nav a');
    const contactForm = document.querySelector('.contact-form');
    const header = document.querySelector('.main-header');
    const messageTextarea = document.getElementById('message');

    // === 2. Funcionalidade do Menu Mobile (Toggle) ===
    if (mobileMenuIcon && mainNav) {
        mobileMenuIcon.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            const isActive = mainNav.classList.contains('active');
            // Acessibilidade: Atualiza o estado expandido
            mobileMenuIcon.setAttribute('aria-expanded', isActive);
        });
    }

    // === 3. Fechar Menu ao Clicar em Link de Navegação ===
    if (navLinks.length > 0 && mainNav && mobileMenuIcon) {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                // Remove a classe 'active' para fechar o menu
                mainNav.classList.remove('active');
                // Acessibilidade: Atualiza para fechado
                mobileMenuIcon.setAttribute('aria-expanded', false);
            });
        });
    }

    // === 4. Fechar Menu Clicando Fora do Menu/Ícone ===
    if (mainNav && mobileMenuIcon) {
        document.addEventListener('click', (e) => {
            // Verifica se o clique não foi dentro do menu nem no ícone
            const isClickInsideMenu = e.target.closest('.main-nav');
            const isClickOnIcon = e.target.closest('.mobile-menu-icon');

            if (!isClickInsideMenu && !isClickOnIcon) {
                mainNav.classList.remove('active');
                mobileMenuIcon.setAttribute('aria-expanded', false);
            }
        });
    }

    // ---

    // === 5. Validação e Submissão do Formulário de Contato ===
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Pega os valores e remove espaços em branco no início/fim
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            // Validação de campos vazios
            if (!name || !email || !subject || !message) {
                alert('Por favor, preencha todos os campos obrigatórios (*)');
                return;
            }

            // Validação de email usando a função externa isValidEmail
            if (!isValidEmail(email)) {
                alert('Por favor, insira um email válido');
                return;
            }

            // Simulação de envio bem-sucedido
            alert(`Obrigado, ${name}! Sua mensagem foi recebida. Entraremos em contato em breve.`);
            contactForm.reset();
            // Limpa o localStorage após o envio bem-sucedido
            clearFormData();
        });
    }

    // ---

    // === 6. Rolagem Suave (Smooth Scrolling) ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            // Garante que não está apenas # e que o elemento alvo existe
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start' // Garante que o elemento fique no topo da viewport
                });
                // Fecha o menu móvel após a rolagem (melhoria de UX)
                if(mainNav && mobileMenuIcon && mainNav.classList.contains('active')) {
                     mainNav.classList.remove('active');
                     mobileMenuIcon.setAttribute('aria-expanded', false);
                }
            }
        });
    });

    // ---

    // === 7. Animação de Elementos ao Rolar (IntersectionObserver) ===
    // Opções CORRIGIDAS para o IntersectionObserver
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target); // Para de observar após a animação
                }
            });
        }, observerOptions);

        // Aplica estilos iniciais e observa os elementos
        document.querySelectorAll('.gallery-item, .testimonial-card').forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    }

    // ---

    // === 8. Sombra no Header ao Rolar (Scroll Event) ===
    if (header) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            // Altera a sombra do cabeçalho após rolar 50px
            if (scrollTop > 50) {
                header.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.15)';
            } else {
                header.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
            }
            // Não é necessário manter lastScrollTop neste caso simples
        });
    }


    // === 9. Limite de Caracteres na Textarea 'message' ===
    const maxChars = 1000;
    if (messageTextarea) {
        messageTextarea.addEventListener('input', () => {
            const currentLength = messageTextarea.value.length;
            if (currentLength > maxChars) {
                messageTextarea.value = messageTextarea.value.substring(0, maxChars);
                // Opcional: Adicionar feedback visual ao usuário
                // console.warn(`Limite de ${maxChars} caracteres atingido.`);
            }
        });
    }

    // === 10. Carregamento Lazy de Imagens (Lazy Loading) ===
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    // Usa data-src se existir, senão usa o src original (já que não foi carregado)
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        delete img.dataset.src; // Opcional: Remove para evitar re-carregamento
                    }
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        // Observa apenas imagens que têm o atributo data-src
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // === Logs de Confirmação ===
    console.log('✅ JavaScript principal carregado com sucesso!');
});

// ---

// === Funções Auxiliares Fora do DOMContentLoaded ===

/**
 * Valida o formato de um endereço de e-mail.
 * @param {string} email - O endereço de e-mail a ser validado.
 * @returns {boolean} - True se o e-mail for válido, False caso contrário.
 */
function isValidEmail(email) {
    // Regex padrão para validação de e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Formata um número de telefone no formato (XX) XXXXX-XXXX ou (XX) XXXX-XXXX.
 * @param {string} phone - O número de telefone não formatado.
 * @returns {string} - O número formatado ou o original se a formatação falhar.
 */
function formatPhoneNumber(phone) {
    const cleaned = phone.replace(/\D/g, ''); // Remove todos os não-dígitos
    // Captura DDD, 4 ou 5 dígitos centrais e 4 dígitos finais
    const match = cleaned.match(/^(\d{2})(\d{4,5})(\d{4})$/);
    if (match) {
        return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phone;
}

/**
 * Salva o estado atual dos campos do formulário no Local Storage.
 */
function saveFormData() {
    // O if dentro da função DOMContentLoaded já garante que o form existe
    const form = document.querySelector('.contact-form');
    if (!form || typeof(Storage) === 'undefined') return;

    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        // Salva sempre que o valor do campo muda
        input.addEventListener('input', () => { // Usar 'input' é mais responsivo que 'change'
            localStorage.setItem(`form_${input.id}`, input.value);
        });
    });
}

/**
 * Restaura os dados do formulário a partir do Local Storage.
 */
function restoreFormData() {
    const form = document.querySelector('.contact-form');
    if (!form || typeof(Storage) === 'undefined') return;

    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        const savedValue = localStorage.getItem(`form_${input.id}`);
        if (savedValue) {
            input.value = savedValue;
        }
    });
}

/**
 * Limpa os dados do formulário do Local Storage.
 */
function clearFormData() {
    const form = document.querySelector('.contact-form');
    if (!form || typeof(Storage) === 'undefined') return;

    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        localStorage.removeItem(`form_${input.id}`);
    });
}


// === Inicialização da Persistência de Dados (Local Storage) ===
// Garante que saveFormData e restoreFormData sejam chamados após o DOM estar pronto,
// independentemente de quando o script é carregado.
if (typeof(Storage) !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            saveFormData();
            restoreFormData();
        });
    } else {
        saveFormData();
        restoreFormData();
    }
} else {
    console.warn('⚠️ Local Storage não suportado. A persistência dos dados do formulário está desabilitada.');
}