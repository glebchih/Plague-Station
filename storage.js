'use strict';
window.YI = window.YI || {};
YI.save = function(key, val){ try{ localStorage.setItem('yi_'+key, JSON.stringify(val)); }catch(e){} };
YI.load = function(key){ try{ var v=localStorage.getItem('yi_'+key); return v? JSON.parse(v): null; }catch(e){ return null; } };
YI.allResults = function(){ var out=[]; try{
  for(var i=0;i<localStorage.length;i++){ var k=localStorage.key(i);
    if(k.indexOf('yi_result_')===0){ out.push({key:k.slice(10), val:JSON.parse(localStorage.getItem(k))}); } } }catch(e){}
  return out; };
YI.clearAll = function(){ try{ Object.keys(localStorage).forEach(function(k){ if(k.indexOf('yi_')===0) localStorage.removeItem(k); }); }catch(e){} };
