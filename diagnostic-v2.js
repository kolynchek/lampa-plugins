(function(){
'use strict';
var L=window.Lampa, attempts=0, network='Pending';
function start(){L=window.Lampa;if(!L||!L.Listener||!L.Noty){if(++attempts<30)setTimeout(start,1000);return;}if(window.daDiagnosticV2)return;window.daDiagnosticV2=true;
function report(){var checks=['JavaScript: OK','Listener: '+typeof L.Listener.follow,'Template: '+typeof (L.Template&&L.Template.get),'Activity: '+typeof (L.Activity&&L.Activity.active),'jQuery: '+typeof window.$,'Network: '+network];if(L.Select&&typeof L.Select.show==='function'){L.Select.show({title:'DA Diagnostic v2',items:checks.map(function(s){return {title:s};}),onSelect:function(){if(L.Controller)L.Controller.toggle('full');},onBack:function(){if(L.Controller)L.Controller.toggle('full');}});}else L.Noty.show(checks.join(' | '));}
try{L.Listener.follow('full',function(e){if(e.type!=='complite')return;try{var root=e.object.activity.render();var $=window.$;if(!$||!root)return;var r=$(root);if(r.find('.da-test-v2').length)return;var target=r.find('.full-start-new__buttons, .full-start__buttons').first();if(!target.length){L.Noty.show('DA v2: button container not found');return;}var b=$('<div class="full-start__button selector da-test-v2" style="background:#1769d2;color:white"><span>DA TEST</span></div>');b.on('hover:enter click',report);target.append(b);L.Noty.show('DA v2: button added');}catch(err){L.Noty.show('DA UI: '+err.message);}});}catch(err){L.Noty.show('DA listener: '+err.message);}
try{var x=new XMLHttpRequest();x.open('GET','https://kolynchek.github.io/lampa-plugins/test.js?da='+Date.now(),true);x.timeout=8000;x.onload=function(){network='HTTP '+x.status;};x.onerror=function(){network='ERROR';};x.ontimeout=function(){network='TIMEOUT';};x.send();}catch(err){network=err.message;}
L.Noty.show('DA v2 ready');}
start();
})();
