(function(){
'use strict';
var tries=0;
function start(){
var L=window.Lampa,$=window.$;
if(!L||!L.Listener||!$){if(++tries<30)setTimeout(start,1000);return;}
if(window.daDiagnosticV4)return;window.daDiagnosticV4=true;
var videos=[
{title:'1. MP4 — MDN flower',url:'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'},
{title:'2. MOV — Big Buck Bunny 720p',url:'https://download.blender.org/peach/bigbuckbunny_movies/big_buck_bunny_720p_h264.mov'},
{title:'3. HLS — Apple BipBop',url:'https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_ts/master.m3u8'},
{title:'4. MP4 — Big Buck Bunny 4K',url:'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/2160/Big_Buck_Bunny_2160_10s_1MB.mp4'},
{title:'5. HLS — Mux adaptive',url:'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'}
];
function back(){if(L.Controller)L.Controller.toggle('full');}
function menu(){L.Select.show({title:'DA v4 Video Tests',items:videos.map(function(v){return {title:v.title,url:v.url};}),onBack:back,onSelect:function(v){L.Select.show({title:v.title,items:[{title:'PLAY',play:true},{title:v.url}],onBack:menu,onSelect:function(a){if(!a.play){menu();return;}try{L.Player.play({url:v.url,title:v.title});}catch(e){L.Noty.show('DA Player: '+e.message);back();}}});}});}
L.Listener.follow('full',function(e){if(e.type!=='complite')return;try{var r=$(e.object.activity.render()),t=r.find('.full-start-new__buttons, .full-start__buttons').first();if(!t.length||r.find('.da-test-v4').length)return;var b=$('<div class="full-start__button selector da-test-v4" style="background:#1769d2;color:white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M8 5v14l11-7z"/></svg><span>DA 4K</span></div>');b.on('hover:enter click',menu);t.append(b);}catch(e){L.Noty.show('DA UI: '+e.message);}});
L.Noty.show('DA v4 ready');
}start();
})();