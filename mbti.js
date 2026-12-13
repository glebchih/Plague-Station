'use strict';
YI.registerTest('mbti', {
  icon:'🧩', title:'Тест на тип личности',
  mount:function(container){
    var QS = [{"axis": "EI", "pole": "E", "t": "Мне легко подойти и заговорить с незнакомым человеком."}, {"axis": "EI", "pole": "E", "t": "В шумной компании я заряжаюсь энергией."}, {"axis": "EI", "pole": "E", "t": "После общения с людьми я чувствую подъём."}, {"axis": "EI", "pole": "E", "t": "Мне нравится быть в центре внимания."}, {"axis": "EI", "pole": "E", "t": "В свободный вечер я скорее пойду к друзьям, чем останусь один."}, {"axis": "EI", "pole": "E", "t": "Я охотно беру слово при большом количестве людей."}, {"axis": "EI", "pole": "E", "t": "Я быстро завожу новые знакомства."}, {"axis": "EI", "pole": "I", "t": "После оживлённого дня мне нужно побыть в тишине, чтобы восстановиться."}, {"axis": "EI", "pole": "I", "t": "Мне комфортно проводить целый день наедине с собой."}, {"axis": "EI", "pole": "I", "t": "В компании я чаще слушаю, чем говорю."}, {"axis": "EI", "pole": "I", "t": "Мне проще написать, чем позвонить."}, {"axis": "EI", "pole": "I", "t": "Я не стремлюсь быть в центре внимания."}, {"axis": "SN", "pole": "S", "t": "Я доверяю фактам больше, чем догадкам."}, {"axis": "SN", "pole": "S", "t": "Мне интереснее то, что происходит здесь и сейчас."}, {"axis": "SN", "pole": "S", "t": "Я замечаю детали, которые другие пропускают."}, {"axis": "SN", "pole": "S", "t": "Я предпочитаю проверенные способы новым экспериментам."}, {"axis": "SN", "pole": "S", "t": "Я живу скорее настоящим, чем воображаемым будущим."}, {"axis": "SN", "pole": "S", "t": "Практическая польза для меня важнее оригинальности идеи."}, {"axis": "SN", "pole": "S", "t": "Я хорошо помню подробности и мелочи."}, {"axis": "SN", "pole": "N", "t": "Я люблю искать скрытые закономерности и смыслы."}, {"axis": "SN", "pole": "N", "t": "Мечты о будущем занимают меня больше повседневных дел."}, {"axis": "SN", "pole": "N", "t": "Мне интересны абстрактные идеи и теории сами по себе."}, {"axis": "SN", "pole": "N", "t": "Однообразная рутина быстро гасит мой интерес."}, {"axis": "SN", "pole": "N", "t": "Я доверяю интуиции, даже когда не могу объяснить почему."}, {"axis": "TF", "pole": "T", "t": "В споре я ценю логику выше чувств."}, {"axis": "TF", "pole": "T", "t": "Решения я принимаю головой, а не сердцем."}, {"axis": "TF", "pole": "T", "t": "Справедливость и объективность для меня важнее гармонии в отношениях."}, {"axis": "TF", "pole": "T", "t": "Я считаю, что честный анализ полезнее утешения."}, {"axis": "TF", "pole": "T", "t": "Мне легко отстраниться от эмоций, чтобы оценить ситуацию."}, {"axis": "TF", "pole": "T", "t": "Я могу поставить жёсткую задачу, если это нужно для результата."}, {"axis": "TF", "pole": "T", "t": "Эффективность для меня важнее того, чтобы «всем было приятно»."}, {"axis": "TF", "pole": "F", "t": "Я легко чувствую настроение окружающих."}, {"axis": "TF", "pole": "F", "t": "В решениях я опираюсь на свои ценности и чувства."}, {"axis": "TF", "pole": "F", "t": "Мне важно, чтобы в коллективе было тепло и без конфликтов."}, {"axis": "TF", "pole": "F", "t": "Гармония отношений для меня важнее выигрыша в споре."}, {"axis": "TF", "pole": "F", "t": "Я подолгу переживаю ссоры и грубые слова."}, {"axis": "JP", "pole": "J", "t": "Я составляю планы и следую им."}, {"axis": "JP", "pole": "J", "t": "Мне важно закрывать дела до дедлайна, а не к нему."}, {"axis": "JP", "pole": "J", "t": "Я предпочитаю решить всё заранее."}, {"axis": "JP", "pole": "J", "t": "Незакрытые дела не дают мне покоя."}, {"axis": "JP", "pole": "J", "t": "Хаос и спонтанность нервируют меня."}, {"axis": "JP", "pole": "J", "t": "Я заранее готовлюсь к событиям."}, {"axis": "JP", "pole": "J", "t": "Я довожу начатое до конца, даже если стало неинтересно."}, {"axis": "JP", "pole": "P", "t": "Я легко импровизирую, когда план меняется."}, {"axis": "JP", "pole": "P", "t": "Я оставляю варианты открытыми до последнего."}, {"axis": "JP", "pole": "P", "t": "Строгий план душит мою свободу."}, {"axis": "JP", "pole": "P", "t": "Мне комфортно работать «по вдохновению», а не по графику."}, {"axis": "JP", "pole": "P", "t": "Я люблю начинать новое больше, чем завершать старое."}];
    var axes = ['EI','SN','TF','JP'];
    var tally = {E:0,I:0,S:0,N:0,T:0,F:0,J:0,P:0};
    var answered = [];
    var idx=0;
    function typePreview(){
      if(answered.length<4) return null;
      function pick(a){ var A=tally[a[0]],B=tally[a[1]];
        if(A===B) return a[1]==='I'||a[1]==='N'||a[1]==='F'||a[1]==='P' ? a[1] : a[0];
        return A>B? a[0]:a[1]; }
      return pick('EI')+pick('SN')+pick('TF')+pick('JP');
    }
    function render(){
      if(idx>=QS.length){ finish(); return; }
      var q=QS[idx];
      container.innerHTML =
        '<h1>🧩 Тест на тип личности</h1>'+
        '<div class="progress"><div style="width:'+(idx/QS.length*100)+'%"></div></div>'+
        '<div class="prewarn" id="pre">🔮 Пока похоже на: '+(typePreview()||'—')+'</div>'+
        '<div class="q-card"><div class="qnum">Утверждение '+(idx+1)+' из '+QS.length+'</div>'+
        '<div class="q-text">'+YI.esc(q.t)+'</div>'+ YI.scaleHTML() +'</div>';
      container.querySelectorAll('.scale-btn').forEach(function(btn){
        btn.addEventListener('click', function(){
          YI.play('click');
          btn.parentNode.querySelectorAll('.scale-btn').forEach(function(b){ b.classList.remove('sel'); });
          btn.classList.add('sel');
          var v=+btn.dataset.val;
          answered.push({v:v, q:q});
          if(v>=6) tally[q.pole]++; else tally[q.axis.split('').filter(function(c){return c!==q.pole;})[0]]++;
          idx++; setTimeout(render,180);
        });
      });
    }
    function finish(){
      function pick(a){ var A=tally[a[0]],B=tally[a[1]]; return A>B? a[0]:a[1]; }
      var code = pick('EI')+pick('SN')+pick('TF')+pick('JP');
      var t = YI.MBTI_TYPES.filter(function(x){return x.code===code;})[0];
      var dualCode = YI.MBTI_DUAL[code];
      YI.save('result_mbti',{code:code,date:new Date().toISOString().slice(0,10)});
      document.body.setAttribute('data-theme','');
      container.innerHTML =
        '<h1>🧩 Тест на тип личности — результат</h1>'+
        '<div class="result-box"><div class="muted">Твой тип</div>'+
        '<div class="result-type" style="color:'+t.color+'">'+t.code+' — '+YI.esc(t.label)+'</div>'+
        '<p class="muted">'+YI.esc(t.desc)+'</p></div>'+
        '<div class="card"><b>Сильные стороны:</b> '+YI.esc(t.strengths)+'</div>'+
        '<div class="card"><b>Слабые стороны:</b> '+YI.esc(t.weaknesses)+'</div>'+
        '<div class="card"><b>Дуальная пара:</b> '+t.code+' ⇄ '+dualCode+'. Дуал — «противоположный» партнёр: в общении с ним напряжение уходит, сильные стороны складываются.</div>'+
        '<div class="banner warn">MBTI — популярная, но не строго научная типология. Относись к результату как к поводу для размышлений, а не к приговору.</div>'+
        '<button type="button" class="big-btn" id="to-types">Подробно о типах — во вкладке «Психотипы»</button>'+
        '<button type="button" class="ghost-btn" id="again">Пройти заново</button>';
      container.querySelector('#to-types').addEventListener('click', function(){ YI.showTab('psychotypes'); });
      container.querySelector('#again').addEventListener('click', function(){ tally={E:0,I:0,S:0,N:0,T:0,F:0,J:0,P:0}; answered=[]; idx=0; render(); });
      YI.play('done');
    }
    render();
  }
});
