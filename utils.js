'use strict';
window.YI = window.YI || {};
YI.registry = {};
YI.registerTest = function(id, def){ YI.registry[id] = def; };
YI.esc = function(s){ return String(s).replace(/[&<>"']/g, function(c){
  return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
YI.shuffle = function(arr){ var a = arr.slice();
  for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; }
  return a; };

YI.scaleHTML = function(){ var h='<div class="scale-row" role="group" aria-label="Шкала согласия от 1 до 10">';
  for(var i=1;i<=10;i++){ h+='<button type="button" class="scale-btn" data-val="'+i+'">'+i+'</button>'; }
  h+='</div><div class="scale-hint"><span>1 — не согласен</span><span>10 — полностью согласен</span></div>';
  return h; };
YI.scaleVal = function(row){ var b=row.querySelector('.scale-btn.sel'); return b? +b.dataset.val : 0; };

YI.runScaleTest = function(container, cfg){
  var idx=0, answers=[];
  function render(){
    if(idx >= cfg.statements.length){ finish(); return; }
    container.innerHTML =
      '<h1>'+cfg.icon+' '+YI.esc(cfg.title)+'</h1>'+
      '<div class="progress"><div style="width:'+(idx/cfg.statements.length*100)+'%"></div></div>'+
      '<div class="q-card"><div class="qnum">Вопрос '+(idx+1)+' из '+cfg.statements.length+'</div>'+
      '<div class="q-text">'+YI.esc(cfg.statements[idx])+'</div>'+ YI.scaleHTML() +'</div>'+
      '<div class="muted">Отвечай честно — шкала считается по всем ответам.</div>';
    container.querySelectorAll('.scale-btn').forEach(function(btn){
      btn.addEventListener('click', function(){
        YI.play('click');
        btn.parentNode.querySelectorAll('.scale-btn').forEach(function(b){ b.classList.remove('sel'); });
        btn.classList.add('sel');
        answers[idx]=+btn.dataset.val;
        setTimeout(function(){ idx++; render(); }, 180);
      });
    });
  }
  function finish(){
    var avg = answers.reduce(function(a,b){return a+b;},0)/answers.length;
    var pct = Math.round((avg-1)/9*100);
    var v = cfg.verdict(avg, pct);
    YI.save('result_'+cfg.id, {pct:pct, date:new Date().toISOString().slice(0,10)});
    container.innerHTML =
      '<h1>'+cfg.icon+' '+YI.esc(cfg.title)+' — результат</h1>'+
      '<div class="result-box"><div class="muted">Уровень</div>'+
      '<div class="result-type" style="color:'+v.color+'">'+YI.esc(v.title)+'</div>'+
      '<div class="bar"><div style="width:'+pct+'%;background:'+v.color+'"></div></div>'+
      '<div class="muted">'+pct+'% выраженности</div></div>'+
      '<div class="card">'+v.desc+'</div>'+
      '<button type="button" class="big-btn" id="again">Пройти заново</button>';
    container.querySelector('#again').addEventListener('click', function(){ idx=0; answers=[]; render(); });
  }
  render();
};
