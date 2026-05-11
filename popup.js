document.addEventListener('DOMContentLoaded', function() {

    const popupOverlay = document.createElement('div');
    popupOverlay.className = 'popup-overlay';
    popupOverlay.innerHTML = `
        <div class="popup-content">
            <span class="popup-close"><i class="fas fa-times"></i></span>
            <h2><i class="fas fa-check-circle"></i> Товар добавлен!</h2>
            <p>Отличный выбор! Менеджер свяжется с вами в ближайшее время.</p>
            <button class="popup-btn">Продолжить покупки</button>
        </div>
    `;
    document.body.appendChild(popupOverlay);

    function openPopup(productName) {
        popupOverlay.querySelector('p').textContent = `"${productName}" добавлен в корзину! Менеджер свяжется с вами.`;
        popupOverlay.classList.add('active');
    }

    function closePopup() {
        popupOverlay.classList.remove('active');
    }

    const buyButtons = document.querySelectorAll('.buy-btn, .cheap-btn');
    buyButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const productElement = this.closest('.product, .monkey');
            if (productElement) {
                const productName = productElement.querySelector('h3').textContent;
                openPopup(productName);
            }
        });
    });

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

    document.querySelectorAll('nav a[href^="index.html#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            const targetId = href.split('#')[1];
            if (targetId) {
                e.preventDefault();
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

});