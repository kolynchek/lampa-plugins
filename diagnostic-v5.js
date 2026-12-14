(function(){
'use strict';
var tries=0;
function start(){
var L=window.Lampa,$=window.$;
if(!L||!L.Listener||!$){if(++tries<30)setTimeout(start,1000);return;}
if(window.daDiagnosticV5)return;window.daDiagnosticV5=true;
var videos=[
['Control MP4 Mozilla','https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'],
['H264 720p sample','https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4'],
['H264 1080p sample','https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_1MB.mp4'],
['H264 2160p sample','https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/2160/Big_Buck_Bunny_2160_10s_1MB.mp4'],
['HEVC 2160p sample','https://test-videos.co.uk/vids/bigbuckbunny/mp4/h265/2160/Big_Buck_Bunny_2160_10s_1MB.mp4'],
['HLS Apple','https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_ts/master.m3u8'],
['HLS Mux','https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8']];
function back(){if(L.Controller)L.Controller.toggle('full');}
function probe(url,method,range,done){try{var x=new XMLHttpRequest(),finished=false;function finish(s){if(!finished){finished=true;done(s);}}x.open(method,url,true);x.timeout=8000;if(range)x.setRequestHeader('Range','bytes=0-1023');x.onreadystatechange=function(){if(x.readyState===2){var s='HTTP '+x.status;try{s+=' | '+(x.getResponseHeader('Content-Range')||x.getResponseHeader('Content-Type')||'headers hidden');}catch(e){}finish(s);x.abort();}};x.onload=function(){finish('HTTP '+x.status);};x.onerror=function(){finish('Network/CORS error');};x.ontimeout=function(){finish('Timeout');};x.send();}catch(e){done(e.message);}}
function details(v){var h='Pending',r='Pending';function show(){L.Select.show({title:v[0],items:[{title:'HEAD: '+h},{title:'Range: '+r},{title:'PLAY VIDEO',play:true},{title:'Refresh results',refresh:true}],onBack:menu,onSelect:function(a){if(a.play){try{L.Player.play({url:v[1],title:v[0]});}catch(e){L.Noty.show(e.message);back();}}else show();}});}probe(v[1],'HEAD',false,function(s){h=s;});probe(v[1],'GET',true,function(s){r=s;});show();}
function menu(){L.Select.show({title:'DA v5 Video Diagnostics',items:videos.map(function(v,i){return {title:v[0],idx:i};}),onBack:back,onSelect:function(a){details(videos[a.idx]);}});}
L.Listener.follow('full',function(e){if(e.type!=='complite')return;try{var r=$(e.object.activity.render()),t=r.find('.full-start-new__buttons, .full-start__buttons').first();if(!t.length||r.find('.da-test-v5').length)return;var b=$('<div class="full-start__button selector da-test-v5" style="background:#1769d2;color:white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M8 5v14l11-7z"/></svg><span>DA v5</span></div>');b.on('hover:enter click',menu);t.append(b);}catch(e){L.Noty.show('DA UI: '+e.message);}});
L.Noty.show('DA v5 ready');
}start();
})();