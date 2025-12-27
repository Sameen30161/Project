const profileIcon = document.querySelector('.pfp-icon');
const dropdown = document.querySelector('.dropdown-menu');

profileIcon.addEventListener('click', (event) => {
    event.stopPropagation(); // prevents closing instantly
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
});

// close dropdown when clicking outside
document.addEventListener('click', () => {
    dropdown.style.display = 'none';
});