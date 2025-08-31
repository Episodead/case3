document.addEventListener('DOMContentLoaded', () => {
    const imageUrls = [
        'images/image1.jpg',
        'images/image2.jpg',
        'images/image3.jpg',
        'images/image4.jpg',

    ];

    const currentImageElement = document.getElementById('current-image');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const imageCounter = document.getElementById('image-counter');
    let currentSlideIndex = 0;
    const totalSlides = imageUrls.length;

    function updateSlide() {
        currentImageElement.src = imageUrls[currentSlideIndex];
        currentImageElement.alt = `Слайд ${currentSlideIndex + 1}`; // Обновляем alt текст
        imageCounter.textContent = `Изображение ${currentSlideIndex + 1} из ${totalSlides}`;
    }

    nextBtn.addEventListener('click', () => {
        currentSlideIndex++;
        if (currentSlideIndex >= totalSlides) {
            currentSlideIndex = 0; 
        }
        updateSlide();
    });
    prevBtn.addEventListener('click', () => {
        currentSlideIndex--;
        if (currentSlideIndex < 0) {
            currentSlideIndex = totalSlides - 1;
        }
        updateSlide();
    });
    updateSlide();
});
    updateSlide();
