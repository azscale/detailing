// Animacja pojawiania się kart podczas przewijania
const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "all 0.6s ease-out";
    observer.observe(card);
});

// Efekt smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

const slider = document.getElementById('before-after-slider');
const beforeImg = document.querySelector('.img-before');

if (slider) {
    slider.addEventListener('input', (e) => {
        const value = e.target.value;
        beforeImg.style.width = `${value}%`;
    });
}

// Dodatkowy efekt: Paralaksa dla tła Hero
window.addEventListener('scroll', () => {
    const scroll = window.pageYOffset;
    const hero = document.querySelector('header');
    hero.style.backgroundPositionY = -(scroll * 0.5) + 'px';
});