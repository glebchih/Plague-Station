'use strict';
YI.CLASS_TYPES = [{"id": "alpha", "name": "Альфа", "color": "#3b82f6", "desc": "Прирождённый лидер: харизматичный, амбициозный, уверенный в себе, склонный брать на себя ответственность и вести за собой других. Часто ассоциируется с напористым характером и стремлением к доминированию.", "role": "Вершина иерархии"}, {"id": "beta", "name": "Бета", "color": "#14b8a6", "desc": "Более спокойный и приземлённый тип, ценящий личные отношения выше карьерных амбиций. Беты часто выступают как надёжные исполнители и умелые организаторы, помогающие воплощать идеи альф в жизнь. Они эмпатичны, умеют выстраивать глубокие связи, но реже стремятся к лидерству.", "role": "Правая рука и организатор"}, {"id": "delta", "name": "Дельта", "color": "#22c55e", "desc": "Уравновешенный, практичный человек, который ценит внутренний комфорт, гармонию и стабильность. Дельты не стремятся к власти или грандиозным целям, но отличаются трудолюбием, умением налаживать контакты и поддерживать баланс между работой и личной жизнью. В некоторых трактовках их описывают как людей, переживших травмирующий опыт.", "role": "Надёжная середина"}, {"id": "gamma", "name": "Гамма", "color": "#f59e0b", "desc": "В разных трактовках — либо идеальный исполнитель, надёжный и стабильный человек, который отлично справляется с чёткими задачами, либо, наоборот, безынициативный и не стремящийся к лидерству. Мнения о гаммах противоречивы: одни видят в них надёжных хранителей традиций, другие — людей, не стремящихся к развитию.", "role": "Исполнитель, порядок"}, {"id": "omega", "name": "Омега", "color": "#f97316", "desc": "В популярной культуре часто изображается как человек, избегающий ответственности, слабый, боящийся перемен. Однако в некоторых интерпретациях омега — это интроверт с богатым внутренним миром, который просто не нуждается в одобрении окружающих и занимается тем, что ему действительно интересно.", "role": "Тихий внутренний мир"}, {"id": "sigma", "name": "Сигма", "color": "#8b5cf6", "desc": "Самодостаточный, независимый, не стремящийся к социальной иерархии и не играющий по общепринятым правилам. Сигмы часто воспринимаются как загадочные одиночки, которые не привязываются к людям ради статуса, а выбирают общение по интересам.", "role": "Вне иерархии — по силе характера близок к альфе"}];
YI.CLASS_QUESTIONS = [["Я легко беру на себя ответственность за общее дело.", "alpha"], ["Люди следуют за мной, даже когда я не прошу об этом.", "alpha"], ["Мне важно быть первым и лучшим в том, что я делаю.", "alpha"], ["В споре я чаще веду обсуждение, чем соглашаюсь с большинством.", "alpha"], ["Я ставлю большие цели и иду к ним, не оглядываясь.", "alpha"], ["Я охотно поддерживаю чужую инициативу и довожу её до результата.", "beta"], ["Отношения для меня важнее карьерных рывков.", "beta"], ["Меня ценят как надёжного организатора и помощника.", "beta"], ["Я умею выстраивать глубокие и тёплые связи.", "beta"], ["Мне комфортнее быть правой рукой, чем первым лицом.", "beta"], ["Я лучше всего справляюсь с чёткими и понятными задачами.", "gamma"], ["Я надёжный и стабильный исполнитель.", "gamma"], ["Я верен привычкам и традициям.", "gamma"], ["Резкие перемены я встречаю настороженно.", "gamma"], ["Мне важно, чтобы у всего был заведённый порядок.", "gamma"], ["Я ценю внутренний комфорт и гармонию выше гонки за статусом.", "delta"], ["Я легко налаживаю контакты без напряжения.", "delta"], ["Я поддерживаю баланс между работой и личной жизнью.", "delta"], ["Мне важна стабильность, а не грандиозные цели.", "delta"], ["Я практичен и умею радоваться простым вещам.", "delta"], ["Мне не нужно одобрение окружающих, чтобы чувствовать себя хорошо.", "omega"], ["Я избегаю ответственности за других людей.", "omega"], ["Перемены меня скорее тревожат, чем привлекают.", "omega"], ["Я глубоко погружён в свои интересы и внутренний мир.", "omega"], ["Я охотно остаюсь на краю социальной сцены.", "omega"], ["Самодостаточность — моя основа: иерархии мне не нужны.", "sigma"], ["Я играю по собственным правилам, а не по общепринятым.", "sigma"], ["Я выбираю общение по интересам, а не ради статуса.", "sigma"], ["Меня часто считают загадочным одиночкой.", "sigma"], ["Социальные ритуалы и позёрство мне чужды.", "sigma"]];

YI.PYRAMID_HTML = function(){
  var rows=[['АЛЬФА','#3b82f6','130px'],['БЕТА','#14b8a6','170px'],['ДЕЛЬТА','#22c55e','210px'],['ГАММА','#f59e0b','250px'],['ОМЕГА','#f97316','290px']];
  var h='<div class="pyramid-wrap"><div class="pyr">';
  rows.forEach(function(r){
    h+='<div class="pyr-row" style="width:'+r[2]+';background:'+r[1]+'">'+r[0]+'</div>';
  });
  h+='</div><div class="sigma-side">СИГМА<br><span style="font-weight:400;color:#e4ddff">самый сильный по характеру тип — вне иерархии</span></div></div>';
  return h;
};

YI.typeColor = function(id){ var t=YI.CLASS_TYPES.filter(function(x){return x.id===id;})[0]; return t? t.color:'#7c6cf7'; };
YI.typeName  = function(id){ var t=YI.CLASS_TYPES.filter(function(x){return x.id===id;})[0]; return t? t.name:'—'; };

YI.registerTest('classification', {
  icon:'🔺', title:'Упрощённая классификация',
  mount:function(container){
    var idx=0, scores={alpha:0,beta:0,gamma:0,delta:0,omega:0,sigma:0};
    function render(){
      if(idx>=YI.CLASS_QUESTIONS.length){ finish(); return; }
      var q=YI.CLASS_QUESTIONS[idx];
      container.innerHTML =
        '<h1>🔺 Упрощённая классификация</h1>'+
        '<div class="progress"><div style="width:'+(idx/YI.CLASS_QUESTIONS.length*100)+'%"></div></div>'+
        '<div class="q-card"><div class="qnum">Вопрос '+(idx+1)+' из '+YI.CLASS_QUESTIONS.length+'</div>'+
        '<div class="q-text">'+YI.esc(q[0])+'</div>'+ YI.scaleHTML() +'</div>';
      container.querySelectorAll('.scale-btn').forEach(function(btn){
        btn.addEventListener('click', function(){
          YI.play('click');
          btn.parentNode.querySelectorAll('.scale-btn').forEach(function(b){ b.classList.remove('sel'); });
          btn.classList.add('sel');
          if(+btn.dataset.val>=6) scores[q[1]]++;
          idx++; setTimeout(render,160);
        });
      });
    }
    function finish(){
      var total=YI.CLASS_QUESTIONS.length;
      var perc={};
      Object.keys(scores).forEach(function(k){ perc[k]=Math.round(scores[k]/total*100); });
      var best=Object.keys(perc).sort(function(a,b){ return perc[b]-perc[a]; })[0];
      var color=YI.typeColor(best);
      YI.save('result_classification',{type:best,date:new Date().toISOString().slice(0,10)});
      document.body.setAttribute('data-theme',best);
      var bars='';
      ['alpha','beta','delta','gamma','omega','sigma'].forEach(function(k){
        bars+='<div style="display:flex;align-items:center;gap:8px;margin:6px 0">'+
          '<b style="width:70px;color:'+YI.typeColor(k)+'">'+YI.typeName(k)+'</b>'+
          '<div class="bar" style="flex:1;margin:0"><div style="width:'+perc[k]+'%;background:'+YI.typeColor(k)+'"></div></div>'+
          '<span class="muted">'+perc[k]+'%</span></div>';
      });
      container.innerHTML =
        '<h1>🔺 Упрощённая классификация — результат</h1>'+
        '<div class="result-box"><div class="muted">Твой тип</div>'+
        '<div class="result-type" style="color:'+color+'">'+YI.typeName(best)+'</div>'+
        '<p class="muted">'+YI.esc(YI.CLASS_TYPES.filter(function(t){return t.id===best;})[0].desc)+'</p></div>'+
        '<h2>Расклад по всем типам</h2>'+bars+
        YI.PYRAMID_HTML()+
        '<div class="banner warn">Такое деление — популярная модель из интернета, а не общепризнанная психологическая классификация. Она стереотипна: реальные люди почти никогда не помещаются в один «ящик». Используй результат как игру и повод для размышлений, а не как характеристику личности.</div>'+
        '<button type="button" class="big-btn" id="to-info">Подробнее о типах — вкладка «Классификация»</button>'+
        '<button type="button" class="ghost-btn" id="again">Пройти заново</button>';
      container.querySelector('#to-info').addEventListener('click', function(){ YI.showTab('classification-info'); });
      container.querySelector('#again').addEventListener('click', function(){ scores={alpha:0,beta:0,gamma:0,delta:0,omega:0,sigma:0}; idx=0; render(); });
      YI.play('done');
    }
    render();
  }
});
