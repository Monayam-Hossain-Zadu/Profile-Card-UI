document.querySelector('.arrows').addEventListener('click', function() {
    var card = this.closest('.card');
    card.classList.toggle('active');
});