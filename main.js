{
const $=i=>document.getElementById(i);
const ZH={navP:'作品',navF:'关注',h:'独立游戏工作室，\n做一些可以玩的小世界',f:'第一时间知道新游戏',fp:'有新东西可玩时，我们会写信告诉你。',mail:'邮箱地址',sub:'订阅',priv:'只发送我们游戏的消息，每封邮件里都可以退订。',lic:'字体许可',play:'现在就玩',soon:'制作中',ok:'就差一步，请到邮箱里确认订阅。',demo:'这是预览版，没有发送任何内容。'};
const EN={play:'Play now',soon:'In development',ok:'Almost there. Check your inbox to confirm.',demo:'This is a preview, so nothing was sent.'};
document.querySelectorAll('[data-t]').forEach(e=>EN[e.dataset.t]=e.textContent);
let lang='';
try{lang=localStorage.getItem('lang')}catch{}
if(lang!='en'&&lang!='zh')lang=/^zh/i.test(navigator.language)?'zh':'en';

function words(){
 const T=lang=='zh'?ZH:EN;
 document.documentElement.lang=lang=='zh'?'zh-CN':'en';
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T[e.dataset.t]);
 $('projects').setAttribute('aria-label',T.navP);
 $('lang').textContent=lang=='zh'?'English':'中文';$('lang').lang=lang=='zh'?'en':'zh';
 $('projects').innerHTML=PROJECTS.map(p=>{const [name,line]=p[lang],tag=p.url?'a':'div';
  return `<article><${tag}${p.url?` href="${p.url}"`:''}><img src="img/${p.img}.webp" width="900" height="1125" alt=""><h3>${name}</h3>${line?`<p>${line}</p>`:''}<p class="state${p.out?' play':''}">${p.out?T.play:T.soon}</p></${tag}></article>`}).join('');
 $('ways').innerHTML=FOLLOW.ways.map(w=>`<li><a href="${w.url}"><b>${w.name}</b><span>${w[lang]||''}</span></a></li>`).join('');
}
$('lang').addEventListener('click',()=>{lang=lang=='zh'?'en':'zh';try{localStorage.setItem('lang',lang)}catch{}words()});

if(FOLLOW.signup){
 const T=()=>lang=='zh'?ZH:EN;
 $('signup').hidden=false;$('email').name=FOLLOW.field;
 $('signup').addEventListener('submit',e=>{
  if(FOLLOW.signup=='demo'){e.preventDefault();$('said').textContent=T().demo;return}
  $('signup').action=FOLLOW.signup;$('signup').target='_blank';$('said').textContent=T().ok;
 });
}
words();
}
