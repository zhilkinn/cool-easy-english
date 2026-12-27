const all=s=>document.querySelectorAll(s)
function layout(){
 const w=document.documentElement.clientWidth
 all('.t-rec').forEach(el=>{
  el.style.display=w<parseInt(el.dataset.screenmin)||w>=parseInt(el.dataset.screenmax)?'none':''
  const art=el.querySelector('.t396__artboard')
  if(!art)return
  const grid=[1200,960,640,480,320].find(n=>w>=n)||320
  art.style.zoom=art.dataset.artboardUpscale==='grid'?w/grid:1
 })
}
layout();window.onresize=layout
all('.t668__trigger-button').forEach(b=>b.onclick=()=>{const c=document.getElementById(b.getAttribute('aria-controls'));c.hidden=!c.hidden;b.setAttribute('aria-expanded',!c.hidden)})
all('.tn-atom__gallery').forEach(g=>{let i=0;const img=g.querySelector('img'),list=img.dataset.list.split(',');g.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>img.src=list[i=(i+(j?1:-1)+list.length)%list.length])})
all('.t280').forEach(m=>m.onclick=e=>{if(e.target.closest('button'))m.classList.toggle('open');else m.classList.remove('open')})
all('.t-submit').forEach(b=>b.onclick=e=>{e.preventDefault();alert('Это копия для просмотра. Заявка не отправлена.')})
all('[data-vkvideoid]').forEach(v=>{const a=v.parentElement;a.onclick=()=>window.open('https://vk.com/video'+v.dataset.vkvideoid,'_blank','noopener')})
function jump(){let id=location.hash.slice(1);if(!id)return;let width=document.documentElement.clientWidth;if(/^(main|aboutus|courses)(big|small)$/.test(id))id=id.replace(/big|small/,(width<(id.startsWith('courses')?640:980)?'small':'big'));document.getElementById(id)?.scrollIntoView()}
window.onhashchange=jump;window.onload=jump
