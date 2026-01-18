document.addEventListener('DOMContentLoaded', () => {
    let currentImageIndex = 0;
    const images = document.querySelectorAll('.hero-image');
    const totalImages = images.length;

    function switchImage() {
        images[currentImageIndex].classList.remove('active');
        currentImageIndex = (currentImageIndex + 1) % totalImages;
        images[currentImageIndex].classList.add('active');
    }

    setInterval(switchImage, 3000); // Switch image every 3 seconds

    // Function to check if an element is in the viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight)
        );
    }

    // Function to handle scroll event
    function handleScroll() {
        const elements = document.querySelectorAll('.slide-from-bottom');
        elements.forEach(element => {
            if (isInViewport(element)) {
                element.classList.add('slide');
            }
        });

        // Show/hide scroll to top button based on scroll position
        const scrollToTopBtn = document.getElementById('scrollToTop');
        if (document.documentElement.scrollTop > 500) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    }

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);

    // Initial check on page load
    handleScroll();

    // Add click event listener to scroll to top when the button is clicked
    const scrollToTopBtn = document.getElementById('scrollToTop');
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0, // Scroll to the top of the page
            behavior: 'smooth' // Smooth scrolling behavior
        });
    });
});

