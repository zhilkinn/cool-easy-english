const reviews = document.querySelector('[data-review-images]');
if (reviews) {
  const sources = reviews.dataset.reviewImages.split(',');
  const photo = reviews.querySelector('img');
  const photoLink = reviews.querySelector('.review-image a');
  const count = reviews.querySelector('.review-count');
  let current = 0;

  reviews.querySelectorAll('[data-review-shift]').forEach(button => {
    button.addEventListener('click', () => {
      current = (current + Number(button.dataset.reviewShift) + sources.length) % sources.length;
      const path = sources[current];
      photo.src = path;
      photo.alt = 'Отзыв ученика ' + (current + 1) + ' из ' + sources.length;
      photoLink.href = path;
      count.textContent = (current + 1) + ' / ' + sources.length;
    });
  });
}

const signup = document.querySelector('.signup-form');
if (signup) signup.querySelector('button[type=submit]').disabled = false;
signup?.addEventListener('submit', event => {
  event.preventDefault();
  signup.querySelector('.signup-status').textContent = 'Это версия для просмотра. Заявка не отправлена.';
});
