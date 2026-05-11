document.addEventListener('DOMContentLoaded', function() {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <span class="lightbox-close"><i class="fas fa-times"></i></span>
        <img src="" alt="Изображение товара">
        <p class="lightbox-caption"></p>
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    
    const galleryImages = Array.from(document.querySelectorAll('.gallery-img'));
    let currentImageIndex = 0;

    function openLightbox(imgSrc, imgAlt, index) {
        lightboxImg.src = imgSrc;
        lightboxCaption.textContent = imgAlt;
        lightbox.classList.add('active');
        currentImageIndex = index;
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        setTimeout(() => {
            lightboxImg.src = '';
        }, 300);
    }

    function showNextImage() {
        currentImageIndex++;
        if (currentImageIndex >= galleryImages.length) {
            currentImageIndex = 0;
        }
        const nextImg = galleryImages[currentImageIndex];
        lightboxImg.src = nextImg.src;
        lightboxCaption.textContent = nextImg.alt;
    }

    function showPrevImage() {
        currentImageIndex--;
        if (currentImageIndex < 0) {
            currentImageIndex = galleryImages.length - 1;
        }
        const prevImg = galleryImages[currentImageIndex];
        lightboxImg.src = prevImg.src;
        lightboxCaption.textContent = prevImg.alt;
    }
    
    galleryImages.forEach((img, index) => {
        img.addEventListener('click', function() {
            openLightbox(this.src, this.alt, index);
        });
        
        img.setAttribute('tabindex', '0');
        img.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(this.src, this.alt, index);
            }
        });
    });

    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function(e) {
        if (lightbox.classList.contains('active')) {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                showNextImage();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                showPrevImage();
            }
        }
    });

});