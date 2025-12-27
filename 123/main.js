// For Resources page: simple search filter
const searchInput = document.getElementById('searchInput');
const resourceCards = document.getElementsByClassName('resource-card');

if(searchInput){
    searchInput.addEventListener('keyup', function(){
        const query = searchInput.value.toLowerCase();
        Array.from(resourceCards).forEach(card => {
            const title = card.getElementsByTagName('h3')[0].innerText.toLowerCase();
            card.style.display = title.includes(query) ? 'block' : 'none';
        });
    });
}
