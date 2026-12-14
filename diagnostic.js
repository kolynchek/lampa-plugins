(function(){
'use strict';
var tries=0;
function run(){
var L=window.Lampa;
if(!L || !L.Noty || typeof L.Noty.show!=='function'){if(++tries<30)setTimeout(run,1000);return;}
var lines=[];
function check(name,fn){try{lines.push(name+': '+(fn()?'OK':'NO'));}catch(e){lines.push(name+': ERROR');}}
check('JavaScript',function(){return true;});
check('Promise',function(){return typeof Promise==='function';});
check('Listener',function(){return L.Listener && typeof L.Listener.follow==='function';});
check('Activity',function(){return L.Activity && typeof L.Activity.active==='function';});
check('Template',function(){return L.Template && typeof L.Template.get==='function';});
check('DOM',function(){return typeof document.createElement==='function';});
check('jQuery',function(){return typeof window.$==='function';});
check('Reguest API',function(){return typeof L.Reguest==='function';});
function report(network){lines.push(network);var i=0;function next(){if(i<lines.length){L.Noty.show('DA '+lines[i++]);setTimeout(next,3500);}}next();}
try{var x=new XMLHttpRequest();x.open('GET','https://kolynchek.github.io/lampa-plugins/test.js?da='+Date.now(),true);x.timeout=8000;x.onload=function(){report('HTTP '+x.status);};x.onerror=function(){report('Network ERROR');};x.ontimeout=function(){report('Network TIMEOUT');};x.send();}catch(e){report('XHR ERROR');}
}
run();
})();
