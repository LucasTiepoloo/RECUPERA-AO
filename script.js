const detailsButton = document.querySelector('#details-button');
const details = document.querySelector('#details');
const likeButton = document.querySelector('#like-button');
const likeCount = document.querySelector('#like-count');

let likes = Number(likeCount.textContent);

 detailsButton.addEventListener('click', () => {
  const isOpen = detailsButton.getAttribute('aria-expanded') === 'true';

  detailsButton.setAttribute('aria-expanded', String(!isOpen));
  details.hidden = isOpen;
  detailsButton.firstChild.textContent = isOpen ? 'Ver detalhes ' : 'Fechar detalhes ';
  detailsButton.lastElementChild.textContent = isOpen ? '+' : '−';
});

likeButton.addEventListener('click', () => {
  const isLiked = likeButton.classList.toggle('is-liked');
  likes += isLiked ? 1 : -1;
  likeCount.textContent = likes;
  likeButton.setAttribute('aria-label', isLiked ? 'Remover Nebula Run da sua lista' : 'Adicionar Nebula Run à sua lista');
});
