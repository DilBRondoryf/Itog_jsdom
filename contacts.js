document.addEventListener('DOMContentLoaded', function() {
    const popupOverlay = document.createElement('div');
    popupOverlay.className = 'popup-overlay';
    popupOverlay.innerHTML = `
        <div class="popup-content">
            <span class="popup-close"><i class="fas fa-times"></i></span>
            <h2><i class="fas fa-paper-plane"></i> Сообщение отправлено!</h2>
            <p>Мы получили ваше сообщение и ответим в ближайшее время.</p>
            <button class="popup-btn">Хорошо</button>
        </div>
    `;
    document.body.appendChild(popupOverlay);

    function openPopup() {
        popupOverlay.classList.add('active');
    }

    function closePopup() {
        popupOverlay.classList.remove('active');
    }

    const contactSubmitBtn = document.querySelector('.contact-submit-btn');
    if (contactSubmitBtn) {
        contactSubmitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openPopup();
        });
    }

    popupOverlay.querySelector('.popup-close').addEventListener('click', closePopup);
    popupOverlay.querySelector('.popup-btn').addEventListener('click', closePopup);
    popupOverlay.addEventListener('click', function(e) {
        if (e.target === popupOverlay) closePopup();
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && popupOverlay.classList.contains('active')) {
            closePopup();
        }
    });

    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        header.addEventListener('click', function() {
            accordionItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            item.classList.toggle('active');
        });

        header.setAttribute('tabindex', '0');
        header.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    if (!document.getElementById('carousel-dynamic-styles')) {
        const carouselStyles = document.createElement('style');
        carouselStyles.id = 'carousel-dynamic-styles';
        carouselStyles.textContent = `
            .carousel-container {
                background: rgba(255,255,255,0.1);
                border-radius: 15px;
                padding: 30px 25px;
                text-align: center;
                position: relative;
                min-height: 180px;
            }
            .carousel-slides {
                position: relative;
                min-height: 120px;
            }
            .carousel-slide {
                display: none;
                color: white;
                font-size: 1.1rem;
                animation: fadeSlide 0.5s ease;
            }
            .carousel-slide.active {
                display: block;
            }
            .carousel-slide p {
                font-style: italic;
                margin-bottom: 15px;
                color: #f0f0f0;
                line-height: 1.6;
            }
            .carousel-slide strong {
                color: #ffd700;
                font-size: 1rem;
            }
            .carousel-controls {
                display: flex;
                justify-content: center;
                align-items: center;
                margin-top: 25px;
                gap: 25px;
            }
            .carousel-prev, .carousel-next {
                background: #84299b;
                color: white;
                border: none;
                width: 45px;
                height: 45px;
                border-radius: 50%;
                cursor: pointer;
                font-size: 1.3rem;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .carousel-prev:hover, .carousel-next:hover {
                background: #6d0f85;
                transform: scale(1.15);
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            }
            .carousel-dots {
                display: flex;
                gap: 12px;
            }
            .dot {
                width: 14px;
                height: 14px;
                border-radius: 50%;
                background: rgba(255,255,255,0.3);
                cursor: pointer;
                transition: all 0.3s ease;
                border: 2px solid transparent;
            }
            .dot.active {
                background: #ffd700;
                transform: scale(1.3);
                border-color: #fff;
                box-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
            }
            .dot:hover {
                background: rgba(255,255,255,0.6);
                transform: scale(1.2);
            }
            @keyframes fadeSlide {
                from { 
                    opacity: 0; 
                    transform: translateY(15px); 
                }
                to { 
                    opacity: 1; 
                    transform: translateY(0); 
                }
            }
        `;
        document.head.appendChild(carouselStyles);
    }

    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');

    if (slides.length === 0) {
        console.error('❌ Слайды не найдены! Проверьте HTML.');
        return;
    }

    let currentSlide = 0;
    const totalSlides = slides.length;

    function showSlide(index) {
        // Скрываем все слайды
        slides.forEach(s => s.classList.remove('active'));
        // Убираем активность со всех точек
        dots.forEach(d => d.classList.remove('active'));
        
        // Показываем нужный слайд
        slides[index].classList.add('active');
        if (dots[index]) {
            dots[index].classList.add('active');
        }
        
        currentSlide = index;
        console.log('🔄 Показан слайд:', index + 1);
    }

    function nextSlide() {
        let newIndex = currentSlide + 1;
        if (newIndex >= totalSlides) newIndex = 0;
        showSlide(newIndex);
    }

    function prevSlide() {
        let newIndex = currentSlide - 1;
        if (newIndex < 0) newIndex = totalSlides - 1;
        showSlide(newIndex);
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            console.log('👆 Клик: следующий слайд');
            nextSlide();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            console.log('👆 Клик: предыдущий слайд');
            prevSlide();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            const slideIndex = parseInt(this.getAttribute('data-index'));
            console.log('👆 Клик по точке:', slideIndex + 1);
            showSlide(slideIndex);
        });
    });

    document.addEventListener('keydown', function(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevSlide();
        }
    });

    let carouselInterval = setInterval(nextSlide, 5000);
    console.log('⏱️ Автоперелистывание запущено (каждые 5 сек)');

    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', () => {
            clearInterval(carouselInterval);
            console.log('⏸️ Автоперелистывание остановлено (мышь над каруселью)');
        });
        carouselContainer.addEventListener('mouseleave', () => {
            carouselInterval = setInterval(nextSlide, 5000);
            console.log('▶️ Автоперелистывание возобновлено');
        });
    }

    showSlide(0);
});