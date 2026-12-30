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

const $ = id => document.getElementById(id);
const [who,person,goal,kind,score,when,draft] = ['who','person','goal','kind','score','when','draft'].map($);
const statusLine = document.querySelector('.signup-status');
const defaults = ['title','intro','extra'].map(id=>$(id).innerHTML);
function render(){
  const child = who.selectedIndex === 1, exam = goal.selectedIndex >= 2;
  for(const el of [score,when]){
    el.parentElement.hidden = !exam;
    if(!exam) el.value='';
  }
  $('title').innerHTML = child ? 'Бесплатный пробный урок для ребёнка' : defaults[0];
  $('intro').textContent = child ? 'Познакомимся с ребёнком и обсудим, что даётся ему сложнее всего.' : defaults[1];
  
  $('extra').textContent = exam ? 'Сравним текущий уровень с нужным баллом и оценим, что реально успеть к дате экзамена. План останется у вас.' : child ? 'План останется у вас. Можно продолжить самостоятельно или с преподавателем школы.' : defaults[2];
  const text=['Здравствуйте! Хочу записать'+(child?' ребёнка':'ся')+' на бесплатный пробный урок.'];
  if(person.selectedIndex<2) text.push((child?'Ребёнок учится':'Я учусь')+(person.selectedIndex?' в вузе.':' в школе.'));
  if(goal.selectedIndex) text.push('Цель — '+goal.value+'.');
  if(kind.selectedIndex) text.push('Формат — '+kind.value+'.');
  if(score.value.trim())text.push('Нужный балл — '+score.value.trim()+'.');
  if(when.value.trim())text.push('Экзамен — '+when.value.trim()+'.');
  draft.textContent=text.join(' ')+' Когда можно встретиться?';
  statusLine.textContent='';
}
function track(event,source){
  (window.dataLayer ||= []).push({event, source, goal:goal.value,format:kind.value, audience:person.value,role:who.value});
}
document.querySelectorAll('a[href="#request"],[data-path]').forEach(link=>link.addEventListener('click',()=>{
  const k=link.dataset.path;
  const choice=['school','parent','student','adult'].indexOf(k);
  if(choice>=0){
    who.selectedIndex=+(choice===1);
    person.selectedIndex=[0,0,1,2][choice];
    goal.selectedIndex=1;
  }
  if(['group','mixed','individual'].includes(k)){
    kind.selectedIndex=['','group','mixed','individual'].indexOf(k);
    goal.selectedIndex=1;
  }
  const exams = {IELTS:'IELTS', TOEFL:'TOEFL', 'ОГЭ':'ОГЭ', 'ЕГЭ':'ЕГЭ', other:'Другой экзамен', 'exam-price':'Подготовка к IELTS или TOEFL'};
  if(Object.hasOwn(exams,k)){
    kind.selectedIndex=0;
    if(k==='ОГЭ'||k==='ЕГЭ') person.selectedIndex=0;
    if(!(k==='exam-price' && ['IELTS','TOEFL'].includes(goal.value))){
      if(goal.value!==exams[k]) when.value=score.value='';
      goal.value=exams[k];
    }
  }
  render();
  if(link.hash==='#request')track('trial_click',k||link.closest('section')?.id||'navigation');
}));
document.querySelector('.signup-fields').addEventListener('input',e=>{
  if(e.target===who && who.selectedIndex===1)person.selectedIndex=0;
  if(e.target===kind && kind.selectedIndex && goal.selectedIndex>=2)goal.selectedIndex=1;
  if(e.target===goal){
    if(['ОГЭ','ЕГЭ'].includes(goal.value))person.selectedIndex=0;
    when.value=score.value='';
    if(goal.selectedIndex>=2)kind.selectedIndex=0;
  }
  render();
});
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(draft.textContent);statusLine.textContent='Текст скопирован. Его можно вставить в сообщение школе.';}
  catch{window.getSelection().selectAllChildren(draft);statusLine.textContent='Скопируйте выделенный текст вручную.';}
};
document.querySelectorAll('a[href^="tel:"]').forEach(a=>a.addEventListener('click',()=>track('phone_click','phone')));
render();
