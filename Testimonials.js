document.addEventListener('DOMContentLoaded', () => {
    let currentSlideIndex = 0;
    const slides = document.querySelectorAll('.testimonial-slide');
    const totalSlides = slides.length;
    const dotContainer = document.querySelector('.testimonial-dots');

    function showSlide(n) {
        slides.forEach(slide => slide.style.display = 'none');
        currentSlideIndex = (n + totalSlides) % totalSlides; // Ensure positive index
        slides[currentSlideIndex].style.display = 'block';
        updateDots();
    }

    function changeSlide(n) {
        showSlide(currentSlideIndex + n);
    }

    function updateDots() {
        const dots = document.querySelectorAll('.testimonial-dot');
        dots.forEach(dot => dotContainer.removeChild(dot));

        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('span');
            dot.classList.add('testimonial-dot');
            if (i === currentSlideIndex) {
                dot.classList.add('active');
            }
            dot.addEventListener('click', () => showSlide(i));
            dotContainer.appendChild(dot);
        }
    }

    document.querySelector('.prev').addEventListener('click', () => changeSlide(-1));
    document.querySelector('.next').addEventListener('click', () => changeSlide(1));

    // Display the first slide initially
    showSlide(0);
});
