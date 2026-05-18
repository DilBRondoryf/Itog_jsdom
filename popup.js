document.addEventListener('DOMContentLoaded', () => {
    const popup = document.createElement('div');
    popup.className = 'popup-overlay';
    popup.innerHTML = `
        <div class="popup-content">
            <span class="popup-close"><i class="fas fa-times"></i></span>
            <h2><i class="fas fa-check-circle"></i> Товар добавлен!</h2>
            <p>Отличный выбор! Менеджер свяжется с вами.</p>
            <button class="popup-btn">Продолжить покупки</button>
        </div>
    `;
    document.body.appendChild(popup);

    const open = (productName) => {
        popup.querySelector('p').textContent = `"${productName}" добавлен в корзину! Менеджер свяжется с вами.`;
        popup.classList.add('active');
    };
    const close = () => popup.classList.remove('active');

    document.querySelectorAll('.buy-btn, .cheap-btn').forEach(btn => {
        btn.onclick = (e) => {
            e.preventDefault();
            const product = btn.closest('.product, .monkey');
            if (product) open(product.querySelector('h3').textContent);
        };
    });

    popup.querySelector('.popup-close').onclick = close;
    popup.querySelector('.popup-btn').onclick = close;
    popup.onclick = (e) => e.target === popup && close();
    document.onkeydown = (e) => e.key === 'Escape' && popup.classList.contains('active') && close();

    document.querySelectorAll('nav a[href^="index.html#"]').forEach(anchor => {
        anchor.onclick = (e) => {
            const id = anchor.getAttribute('href').split('#')[1];
            if (id) {
                e.preventDefault();
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
            }
        };
    });
});