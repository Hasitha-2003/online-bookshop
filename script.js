let search = document.querySelector('.search-box');
let searchIcon = document.querySelector('#search-icon');

if(searchIcon) {
    searchIcon.onclick = function(){
        search.classList.toggle('active');
    }
}

// Select the hamburger icon and the navbar elements
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

// Check if elements exist on the page before firing listener
if(menuIcon && navbar) {
    menuIcon.addEventListener('click', () => {
        // Toggle the visible drop-down styling
        navbar.classList.toggle('active');
        
        // Swap between structural icons
        if(menuIcon.classList.contains('fa-bars')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-xmark');
        } else {
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        }
    });
}