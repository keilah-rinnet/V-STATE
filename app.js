// Mobile menu toggle functionality (map feature removed)
const menu = document.querySelector('.navbar__menu');
const menuBtn = document.querySelector('#mobile-menu');

if (menu && menuBtn) {
    // Toggle menu and icon active state, update aria-expanded
    menuBtn.addEventListener('click', () => {
        const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
        menu.classList.toggle('active');
        menuBtn.classList.toggle('is-active');
        menuBtn.setAttribute('aria-expanded', String(!expanded));
    });

    // Close the mobile menu when any nav link is clicked
    const navLinks = document.querySelectorAll('.navbar__links, .navbar__btn a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // If menu is open on small screens, close it after click
            if (menu.classList.contains('active')) {
                menu.classList.remove('active');
            }
            if (menuBtn.classList.contains('is-active')) {
                menuBtn.classList.remove('is-active');
            }
            menuBtn.setAttribute('aria-expanded', 'false');
        });
    });
}
