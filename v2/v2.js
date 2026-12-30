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

const contact = document.getElementById('write-school');
const intro = document.getElementById('intro');
const extra = document.getElementById('extra');
const defaultIntro = intro.textContent;
const defaultExtra = extra.textContent;
const interests = {
  school: 'Я учусь в школе.', student: 'Я учусь в вузе.',
  group: 'Интересуют занятия в мини-группе.', mixed: 'Интересует формат Mixed.',
  individual: 'Интересуют индивидуальные занятия.',
  'exam-price': 'Хочу узнать стоимость подготовки к международному экзамену.',
  other: 'Интересует подготовка к экзамену.'
};
const exams = ['IELTS','TOEFL','ОГЭ','ЕГЭ'];
let source = 'general';
function prepareMessage(path) {
  source = path || 'general';
  const parent = path === 'parent';
  const exam = exams.includes(path);
  intro.textContent = parent ? 'Познакомимся с ребёнком и обсудим, что даётся ему сложнее всего.' : defaultIntro;
  extra.textContent = parent ? 'План останется у вас. Можно продолжить самостоятельно или с преподавателем школы.' :
    exam ? 'Оценим, что реально успеть к дате экзамена. План останется у тебя.' : defaultExtra;
  const message = parent ? 'Здравствуйте! Хочу записать ребёнка на бесплатный пробный урок.' :
    'Здравствуйте! Хочу записаться на бесплатный пробный урок.';
  const goal = exam ? 'Готовлюсь к ' + path + '.' : interests[path];
  contact.href = 'https://t.me/cooleasyenglish?text=' + encodeURIComponent(
    [message, goal, 'Когда можно позаниматься?'].filter(Boolean).join(' '));
}
function track(event){
  (window.dataLayer ||= []).push({event, source});
}
prepareMessage();
document.querySelectorAll('a[href="#request"]').forEach(link => {
  link.addEventListener('click', () => {
    prepareMessage(link.dataset.path);
    track('trial_click');
  });
});
contact.addEventListener('click', () => track('telegram_click'));
document.querySelectorAll('a[href^="tel:"]').forEach(link => link.addEventListener('click', () => track('phone_click')));
