const filterButtons = document.querySelectorAll('.filter-btn');
const galleryCards = document.querySelectorAll('.card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;

    galleryCards.forEach((card) => {
      const matches = filter === 'all' || card.classList.contains(filter);
      card.classList.toggle('is-hidden', !matches);
    });
  });
});
