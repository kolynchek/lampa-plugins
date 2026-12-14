(function(){
'use strict';
var tries=0;
function start(){
var L=window.Lampa,$=window.$;
if(!L||!L.Listener||!$){if(++tries<30)setTimeout(start,1000);return;}
if(window.daDiagnosticV3)return;window.daDiagnosticV3=true;
var video='https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
var results={},errors=[];
window.addEventListener('error',function(e){errors.push(String(e.message||'Unknown error').slice(0,160));if(errors.length>5)errors.shift();});
function test(name,url){results[name]='Pending';try{var x=new XMLHttpRequest();x.open('GET',url,true);x.timeout=10000;x.onload=function(){results[name]='HTTP '+x.status;};x.onerror=function(){results[name]='Network/CORS error';};x.ontimeout=function(){results[name]='Timeout';};x.send();}catch(e){results[name]=e.message;}}
test('GitHub Pages','https://kolynchek.github.io/lampa-plugins/test.js');
test('Public JSON','https://jsonplaceholder.typicode.com/todos/1');
test('Public HTTPS','https://api.github.com/');
results['Lampa Reguest']=typeof L.Reguest;
try{if(typeof L.Reguest==='function'){var req=new L.Reguest();results['Lampa request']='Pending';req.silent('https://jsonplaceholder.typicode.com/todos/1',function(){results['Lampa request']='OK';},function(){results['Lampa request']='Error';});setTimeout(function(){if(results['Lampa request']==='Pending')results['Lampa request']='No callback';},12000);}}catch(e){results['Lampa request']=e.message;}
function back(){if(L.Controller)L.Controller.toggle('full');}
function menu(){var items=Object.keys(results).map(function(k){return {title:k+': '+results[k]};});items.push({title:'Player.play: '+typeof(L.Player&&L.Player.play)});items.push({title:'JS errors: '+(errors.join(' / ')||'None observed')});items.push({title:'PLAY TEST — Big Buck Bunny',play:true});L.Select.show({title:'DA Diagnostic v3',items:items,onBack:back,onSelect:function(a){if(a.play){try{if(!L.Player||typeof L.Player.play!=='function')throw Error('Player unavailable');L.Player.play({url:video,title:'Big Buck Bunny — test'});}catch(e){L.Noty.show('DA Player: '+e.message);back();}}else back();}});}
L.Listener.follow('full',function(e){if(e.type!=='complite')return;try{var r=$(e.object.activity.render()),t=r.find('.full-start-new__buttons, .full-start__buttons').first();if(!t.length||r.find('.da-test-v3').length)return;var b=$('<div class="full-start__button selector da-test-v3" style="background:#1769d2;color:white"><span>DA TEST v3</span></div>');b.on('hover:enter click',menu);t.append(b);}catch(e){L.Noty.show('DA UI: '+e.message);}});
L.Noty.show('DA v3 ready');
}start();
})();