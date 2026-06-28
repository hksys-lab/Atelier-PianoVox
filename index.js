const toggleBtn = document.querySelector('.toggle_btn');
const dropDownMenu = document.querySelector('.dropdown_menu');

toggleBtn.onclick = function() {
    dropDownMenu.classList.toggle('open');
    const isOpen = dropDownMenu.classList.contains('open');
    
    // Troca o ícone
    const icon = toggleBtn.querySelector('i');
    if (isOpen) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
}


// Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Fade in on scroll
        const fadeElements = document.querySelectorAll('.fade-in');
        
        const fadeInObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1
        });

        fadeElements.forEach(element => {
            fadeInObserver.observe(element);
        });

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

        // ===== Carousel de Depoimentos =====
    const track = document.getElementById('depoimentosTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.querySelectorAll('.dot');
    
    if (track && prevBtn && nextBtn && dots.length > 0) {
        let currentIndex = 0;
        const cards = Array.from(document.querySelectorAll('.depoimento-card'));
        const totalCards = cards.length;
        
        function getCardsPerView() {
            const width = window.innerWidth;
            if (width <= 600) return 1;
            if (width <= 900) return 2;
            return 3;
        }

        function updateCarousel() {
            const cardsPerView = getCardsPerView();
            const maxIndex = Math.max(0, totalCards - cardsPerView);
            
            // Limita o índice
            currentIndex = Math.max(0, Math.min(currentIndex, maxIndex));
            
            // Calcula o offset baseado no índice atual
            if (cards[currentIndex]) {
                const firstCard = cards[0];
                const targetCard = cards[currentIndex];
                const firstCardLeft = firstCard.offsetLeft;
                const targetCardLeft = targetCard.offsetLeft;
                const offset = targetCardLeft - firstCardLeft;
                
                track.style.transform = `translateX(-${offset}px)`;
            }
            
            // Atualiza dots
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
            
            // Desabilita/habilita botões
            prevBtn.disabled = currentIndex === 0;
            nextBtn.disabled = currentIndex >= maxIndex;
            
            // Estilo visual para botões desabilitados
            if (currentIndex === 0) {
                prevBtn.style.opacity = '0.4';
                prevBtn.style.cursor = 'not-allowed';
            } else {
                prevBtn.style.opacity = '1';
                prevBtn.style.cursor = 'pointer';
            }
            
            if (currentIndex >= maxIndex) {
                nextBtn.style.opacity = '0.4';
                nextBtn.style.cursor = 'not-allowed';
            } else {
                nextBtn.style.opacity = '1';
                nextBtn.style.cursor = 'pointer';
            }
        }
        
        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });
        
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const cardsPerView = getCardsPerView();
            const maxIndex = Math.max(0, totalCards - cardsPerView);
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateCarousel();
            }
        });
        
        dots.forEach((dot) => {
            dot.addEventListener('click', (e) => {
                e.preventDefault();
                const index = parseInt(e.target.getAttribute('data-index'));
                if (!isNaN(index)) {
                    const cardsPerView = getCardsPerView();
                    const maxIndex = Math.max(0, totalCards - cardsPerView);
                    currentIndex = Math.min(index, maxIndex);
                    updateCarousel();
                }
            });
        });
        
        // Atualiza no resize com debounce
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                currentIndex = 0; // Reseta para o primeiro
                updateCarousel();
            }, 300);
        });
        
        // Inicializa após carregar imagens
        window.addEventListener('load', () => {
            setTimeout(() => {
                updateCarousel();
            }, 100);
        });
        
        // Inicializa imediatamente também
        setTimeout(() => {
            updateCarousel();
        }, 150);
    }