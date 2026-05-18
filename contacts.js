document.addEventListener('DOMContentLoaded', () => {
    const popup = document.createElement('div');
    popup.className = 'popup-overlay';
    popup.innerHTML = `
        <div class="popup-content">
            <span class="popup-close"><i class="fas fa-times"></i></span>
            <h2><i class="fas fa-paper-plane"></i> Сообщение отправлено!</h2>
            <p>Мы получили ваше сообщение и ответим в ближайшее время.</p>
            <button class="popup-btn">Хорошо</button>
        </div>
    `;
    document.body.appendChild(popup);

    const openPopup = () => popup.classList.add('active');
    const closePopup = () => popup.classList.remove('active');

    document.querySelector('.contact-submit-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        openPopup();
    });

    popup.querySelector('.popup-close').onclick = closePopup;
    popup.querySelector('.popup-btn').onclick = closePopup;
    popup.onclick = (e) => e.target === popup && closePopup();
    document.onkeydown = (e) => e.key === 'Escape' && popup.classList.contains('active') && closePopup();

    document.querySelectorAll('.accordion-item').forEach(item => {
        const header = item.querySelector('.accordion-header');
        header.onclick = () => {
            document.querySelectorAll('.accordion-item').forEach(i => i !== item && i.classList.remove('active'));
            item.classList.toggle('active');
        };
    });

    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    const prev = document.querySelector('.carousel-prev');
    const next = document.querySelector('.carousel-next');
    let current = 0;

    if (slides.length) {
        const showSlide = (index) => {
            slides.forEach(s => s.classList.remove('active'));
            dots.forEach(d => d.classList.remove('active'));
            slides[index].classList.add('active');
            if (dots[index]) dots[index].classList.add('active');
            current = index;
        };

        const nextSlide = () => showSlide((current + 1) % slides.length);
        const prevSlide = () => showSlide((current - 1 + slides.length) % slides.length);

        if (next) next.onclick = nextSlide;
        if (prev) prev.onclick = prevSlide;
        dots.forEach((dot, i) => dot.onclick = () => showSlide(i));

        let interval = setInterval(nextSlide, 5000);
        const container = document.querySelector('.carousel-container');
        if (container) {
            container.onmouseenter = () => clearInterval(interval);
            container.onmouseleave = () => interval = setInterval(nextSlide, 5000);
        }

        showSlide(0);
    }
});