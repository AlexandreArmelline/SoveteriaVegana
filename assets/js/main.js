/* ============================================
   NEON SCOOP — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. PARTÍCULAS NO CANVAS
    // ==========================================
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouseX = 0, mouseY = 0;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.5 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.6 + 0.2;
            this.hue = Math.random() > 0.5 ? 180 : 300;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            const dx = mouseX - this.x;
            const dy = mouseY - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
                const force = (150 - dist) / 150;
                this.x -= dx * force * 0.01;
                this.y -= dy * force * 0.01;
            }

            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            const color = this.hue === 180 ? '0, 240, 255' : '255, 0, 170';
            ctx.fillStyle = `rgba(${color}, ${this.opacity})`;
            ctx.fill();

            ctx.shadowBlur = 10;
            ctx.shadowColor = this.hue === 180 ? 'rgba(0, 240, 255, 0.3)' : 'rgba(255, 0, 170, 0.3)';
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    function initParticles(count = 80) {
        particles = [];
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }
    initParticles();

    function connectParticles() {
        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    const opacity = (120 - dist) / 120 * 0.2;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.strokeStyle = `rgba(0, 240, 255, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        connectParticles();
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // ==========================================
    // 2. CARDÁPIO (SABORES) — FOTOS GRATUITAS (Unsplash)
    // ==========================================
    const sabores = [
        {
            img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80',
            nome: 'Morango Cibernético',
            desc: 'Morango orgânico com leite de coco e um toque de hibisco.',
            tag: 'Frutas'
        },
        {
            img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80',
            nome: 'Chocolate Algorítmico',
            desc: 'Cacau 70% com leite de amêndoas e nibs de cacau.',
            tag: 'Clássico'
        },
        {
            img: 'https://images.unsplash.com/photo-1516559828984-fb3b99548b21?auto=format&fit=crop&w=600&q=80',
            nome: 'Matcha Matrix',
            desc: 'Matcha cerimonial com leite de aveia e hortelã.',
            tag: 'Premium'
        },
        {
            img: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80',
            nome: 'Manga Neon',
            desc: 'Manga fresca com maracujá e um toque de gengibre.',
            tag: 'Frutas'
        },
        {
            img: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=600&q=80',
            nome: 'Blueberry Glitch',
            desc: 'Mirtilo silvestre com leite de castanha e limão.',
            tag: 'Frutas'
        },
        {
            img: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=600&q=80',
            nome: 'Coco Synthwave',
            desc: 'Coco queimado com leite de coco e raspas de laranja.',
            tag: 'Premium'
        },
        {
            img: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80',
            nome: 'Pistache Pixel',
            desc: 'Pistache italiano com leite de arroz e baunilha.',
            tag: 'Premium'
        },
        {
            img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80',
            nome: 'Banana Split 2.0',
            desc: 'Banana caramelizada com cacau e castanha-do-pará.',
            tag: 'Clássico'
        },
    ];

    const grid = document.getElementById('saboresGrid');

    sabores.forEach(s => {
        const card = document.createElement('div');
        card.className = 'sabor-card';
        card.innerHTML = `
            <div class="sabor-card__img-wrapper">
                <img
                    src="${s.img}"
                    alt="${s.nome}"
                    class="sabor-card__img"
                    loading="lazy"
                />
                <div class="sabor-card__img-overlay"></div>
            </div>
            <div class="sabor-card__body">
                <h3 class="sabor-card__name">${s.nome}</h3>
                <p class="sabor-card__desc">${s.desc}</p>
                <span class="sabor-card__tag">${s.tag}</span>
            </div>
        `;
        grid.appendChild(card);
    });

    // ==========================================
    // 3. ANIMAÇÃO DOS NÚMEROS (STATS)
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat__number');

    function animateNumbers() {
        statNumbers.forEach(el => {
            const target = parseInt(el.getAttribute('data-target'));
            const increment = Math.ceil(target / 60);
            let current = 0;

            const update = () => {
                current += increment;
                if (current >= target) {
                    el.textContent = target + '+';
                    return;
                }
                el.textContent = current;
                requestAnimationFrame(update);
            };
            update();
        });
    }

    const statsSection = document.querySelector('.sobre__stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateNumbers();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(statsSection);
    }

    // ==========================================
    // 4. FORMULÁRIO DE CONTATO
    // ==========================================
    const form = document.getElementById('contatoForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensagem = document.getElementById('mensagem').value.trim();

            if (!nome || !email || !mensagem) {
                showToast('⚠️ Preencha todos os campos.', 'error');
                return;
            }

            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'ENVIANDO...';
            btn.disabled = true;

            setTimeout(() => {
                btn.textContent = '✓ ENVIADO!';
                btn.style.background = 'linear-gradient(135deg, #00ff88, #00cc66)';
                showToast('✓ Mensagem enviada com sucesso!', 'success');
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                    form.reset();
                }, 2000);
            }, 1200);
        });
    }

    // ==========================================
    // 4.1 TOAST (feedback visual)
    // ==========================================
    function showToast(message, type = 'success') {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = `toast toast--${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);

        requestAnimationFrame(() => {
            toast.classList.add('toast--visible');
        });

        setTimeout(() => {
            toast.classList.remove('toast--visible');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }

    // ==========================================
    // 5. MENU MOBILE
    // ==========================================
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.querySelector('.nav__list').classList.toggle('active');
        });

        document.querySelectorAll('.nav__link').forEach(link => {
            link.addEventListener('click', () => {
                nav.querySelector('.nav__list').classList.remove('active');
            });
        });
    }

    // ==========================================
    // 6. HEADER SCROLL EFFECT
    // ==========================================
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 100) {
            header.style.borderColor = 'rgba(0, 240, 255, 0.3)';
        } else {
            header.style.borderColor = '';
        }
        lastScroll = currentScroll;
    });

});
