// Mobile Navbar Toggle
const menuIcon = document.querySelector('#menu-icon');
const navbarUl = document.querySelector('.navbar ul');

menuIcon.addEventListener('click', () => {
    navbarUl.classList.toggle('active');
});

// Close mobile navbar when clicking a link
document.querySelectorAll('.navbar ul li a').forEach(link => {
    link.addEventListener('click', () => {
        navbarUl.classList.remove('active');
    });
});
