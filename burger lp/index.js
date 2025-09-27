
document.addEventListener('DOMContentLoaded', function () {
    const navMenu = document.querySelector('.nav-menu');
    const hero = document.querySelector('.hero');

    const heroBottom = hero.offsetTop + hero.offsetHeight;

    window.addEventListener('scroll', function () {
        if (window.scrollY >= heroBottom) {
            navMenu.classList.add('nav-fixed');
        } else {
            navMenu.classList.remove('nav-fixed');
        }
    });
});
