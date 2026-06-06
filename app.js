```javascript
document.addEventListener("DOMContentLoaded", function() {
    // Initialize Intersection Observer for card animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            } else {
                entry.target.classList.remove('fade-in');
            }
        });
    }, {
        threshold: 0.1
    });

    // Select all card elements and observe them
    const cards = document.querySelectorAll('.project-card, .contact-form-field');
    cards.forEach(card => observer.observe(card));

    // Interaction trackers for analytics
    document.addEventListener('click', function(event) {
        if (event.target.matches('.nav-link')) {
            console.log(`Clicked on navigation link: ${event.target.textContent}`);
        } else if (event.target.matches('.project-card, .contact-form-field')) {
            console.log(`Interacted with element: ${event.target.tagName}`);
        }
    });
});
```