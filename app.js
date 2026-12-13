'use strict';
(function(){
  var TABS=[
    {id:'home',label:'Главная',icon:'🏠'},
    {id:'iq',label:'IQ',icon:'🧠'},
    {id:'eq',label:'EQ',icon:'❤️'},
    {id:'sq',label:'SQ',icon:'🤝'},
    {id:'aq',label:'AQ',icon:'🔄'},
    {id:'mbti',label:'Тип личности',icon:'🧩'},
    {id:'psychotypes',label:'Психотипы',icon:'🗂️'},
    {id:'classification',label:'Упрощённая классификация',icon:'🔺'},
    {id:'classification-info',label:'Классификация',icon:'📚'},
    {id:'assistant',label:'Ассистент',icon:'💬'}
  ];
  var content=document.getElementById('tab-content');
  var menu=document.getElementById('main-menu');

  function renderNav(){
    menu.innerHTML='';
    TABS.forEach(function(t){
      var b=document.createElement('button');
      b.type='button'; b.className='tab-btn'; b.dataset.tab=t.id;
      b.innerHTML='<span class="ic">'+t.icon+'</span><span>'+t.label+'</span>';
      b.addEventListener('click', function(){ YI.play('click'); showTab(t.id); });
      menu.appendChild(b);
    });
    markActive();
  }
  function markActive(){
    menu.querySelectorAll('.tab-btn').forEach(function(b){
      b.classList.toggle('active', b.dataset.tab===current);
    });
  }
  function renderHome(){
    var saved=YI.allResults();
    var stat = saved.length? '<div class="stat-row"><div class="stat"><b>'+saved.length+'</b><span class="muted">результатов сохранено</span></div></div>' : '';
    content.innerHTML =
      '<h1>Кто ты на самом деле?</h1>'+
      '<p class="muted">Пять тестов, 16 психотипов, 6 типов иерархии и ассистент, который ответит почти на что угодно.</p>'+
      '<div class="card"><b>С чего начать</b><br>Пройди любой тест — всё работает прямо в браузере, результаты остаются на твоём устройстве.</div>'+
      stat+
      '<div class="type-grid">'+
      TABS.filter(function(t){return t.id!=='home';}).map(function(t){
        return '<div class="type-card" style="border-color:var(--accent)" data-tab="'+t.id+'"><b>'+t.icon+' '+t.label+'</b><small>'+tabHint(t.id)+'</small></div>';
      }).join('')+'</div>';
    content.querySelectorAll('[data-tab]').forEach(function(c){
      c.addEventListener('click', function(){ YI.play('click'); showTab(c.dataset.tab); });
    });
  }
  function tabHint(id){
    return {
      iq:'20 задач на логику с разбором',
      eq:'Эмоциональный интеллект, шкала 1–10',
      sq:'Социальный интеллект, шкала 1–10',
      aq:'Адаптивность, шкала 1–10',
      mbti:'48 вопросов и живое предсказание',
      psychotypes:'Подробно о всех 16 типах',
      classification:'Тест из 30 вопросов: альфа…сигма',
      'classification-info':'Читать про деление на типы',
      assistant:'Отвечает на любой вопрос'
    }[id]||'';
  }
  var current='home';
  function showTab(id){
    current=id;
    document.body.setAttribute('data-theme','');
    if(id==='home'){ renderHome(); markActive(); return; }
    if(id==='psychotypes'){ YI.renderPsychotypes(content); markActive(); return; }
    if(id==='classification-info'){ YI.renderClassificationInfo(content); markActive(); return; }
    if(id==='assistant'){ YI.renderAssistant(content); markActive(); return; }
    var t=YI.registry[id];
    content.innerHTML='';
    if(t){ t.mount(content); } else { renderHome(); }
    markActive();
    window.scrollTo({top:0, behavior:'smooth'});
  }
  YI.showTab = showTab;

  var logo=document.getElementById('logo');
  logo.addEventListener('click', function(){ showTab('home'); });
  logo.addEventListener('keydown', function(e){ if(e.key==='Enter') showTab('home'); });
  YI.initSoundToggle(document.getElementById('sound-toggle'));
  renderNav();
  renderHome();

  if('serviceWorker' in navigator){
    try{ navigator.serviceWorker.register('sw.js'); }catch(e){}
  }
})();
