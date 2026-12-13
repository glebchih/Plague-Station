'use strict';
window.YI = window.YI || {};
YI.soundOn = YI.load('sound') !== false;
YI.play = function(kind){
  if(!YI.soundOn) return;
  try{
    if(!YI._ctx) YI._ctx = new (window.AudioContext||window.webkitAudioContext)();
    var ctx=YI._ctx, o=ctx.createOscillator(), g=ctx.createGain();
    var f = kind==='done'? 660 : 440;
    o.type='sine'; o.frequency.value=f;
    g.gain.value=.06; o.connect(g); g.connect(ctx.destination);
    o.start(); o.frequency.exponentialRampToValueAtTime(f*(kind==='done'?1.6:.7), ctx.currentTime+.12);
    g.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime+.18);
    o.stop(ctx.currentTime+.2);
  }catch(e){}
};
YI.initSoundToggle = function(btn){
  function paint(){ btn.textContent = YI.soundOn? '🔊' : '🔇'; }
  paint();
  btn.addEventListener('click', function(){ YI.soundOn=!YI.soundOn; YI.save('sound', YI.soundOn); paint(); YI.play('click'); });
};
