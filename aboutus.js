// Wait until the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Scroll to Top Button
    const scrollToTopButton = document.getElementById('scrollToTop');

    // Function to scroll to the top
    scrollToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Show/Hide Scroll to Top Button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) { // Show the button after scrolling down 300px
            scrollToTopButton.style.display = 'block';
        } else {
            scrollToTopButton.style.display = 'none';
        }
    });

    // Slide-in Effect for Containers
    const slideInContainers = document.querySelectorAll('.info-section, .categories-info-section, .event-services-section, .container');

    const slideInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-in');
                observer.unobserve(entry.target); // Stop observing the container once it has slid in
            }
        });
    }, {
        threshold: 0.1 // Trigger the animation when 10% of the container is visible
    });

    slideInContainers.forEach(container => {
        slideInObserver.observe(container);
    });
});
