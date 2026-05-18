document.addEventListener('DOMContentLoaded', () => {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <span class="lightbox-close"><i class="fas fa-times"></i></span>
        <img src="" alt="Изображение товара">
        <p class="lightbox-caption"></p>
    `;
    document.body.appendChild(lightbox);

    const img = lightbox.querySelector('img');
    const caption = lightbox.querySelector('.lightbox-caption');
    const gallery = Array.from(document.querySelectorAll('.gallery-img'));
    let currentIndex = 0;

    const open = (src, alt, index) => {
        img.src = src;
        caption.textContent = alt;
        lightbox.classList.add('active');
        currentIndex = index;
    };
    const close = () => lightbox.classList.remove('active');

    const next = () => {
        currentIndex = (currentIndex + 1) % gallery.length;
        const nextImg = gallery[currentIndex];
        img.src = nextImg.src;
        caption.textContent = nextImg.alt;
    };
    const prev = () => {
        currentIndex = (currentIndex - 1 + gallery.length) % gallery.length;
        const prevImg = gallery[currentIndex];
        img.src = prevImg.src;
        caption.textContent = prevImg.alt;
    };

    gallery.forEach((item, i) => {
        item.onclick = () => open(item.src, item.alt, i);
    });

    lightbox.querySelector('.lightbox-close').onclick = close;
    lightbox.onclick = (e) => e.target === lightbox && close();

    document.onkeydown = (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowRight') next();
        if (e.key === 'ArrowLeft') prev();
    };
});