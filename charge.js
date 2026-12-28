/* Trading Family · la visite, posée en plein écran par-dessus la leçon systeme.io */
(function(){"use strict";
var B="https://cdn.jsdelivr.net/gh/TradingFamily10/tf-reels-media@20480189af91af433fae4e9e797f7f31bf562ef0/",W=window;try{if(W.parent!==W&&W.parent.document&&W.parent.document.body)W=W.parent}catch(e){W=window}
var D=W.document;if(D.getElementById("tfv-cadre"))return;
var c=D.createElement("div");c.id="tfv-cadre";c.setAttribute("style","position:fixed;top:0;left:0;right:0;bottom:0;width:100%;height:100vh;height:100dvh;z-index:2147483000;background:#0B0A08;display:flex;align-items:center;justify-content:center");
c.innerHTML='<p style="margin:0;color:#B3AA97;font:400 17px/1.6 Archivo,Helvetica,Arial,sans-serif">L\u2019aper\u00e7u s\u2019ouvre\u2026</p>';D.body.appendChild(c);
D.documentElement.style.overflow="hidden";D.body.style.overflow="hidden";
var essai=0;
function ouvre(){essai++;W.fetch(B+"index.html").then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(h){
 var f=D.createElement("iframe");f.title="Haute Pr\u00e9cision, l\u2019aper\u00e7u";f.allow="autoplay; fullscreen; clipboard-write; encrypted-media; picture-in-picture";f.allowFullscreen=true;
 f.setAttribute("style","position:absolute;top:0;left:0;width:100%;height:100%;border:0;display:block;background:#0B0A08");f.srcdoc=h;c.appendChild(f);f.addEventListener("load",function(){var p=c.querySelector("p");if(p)p.remove();try{f.contentWindow.focus()}catch(e){}});try{D.title="Haute Pr\u00e9cision, l\u2019aper\u00e7u"}catch(e){}
}).catch(function(){if(essai<3)return setTimeout(ouvre,1200*essai);c.innerHTML='<div style="text-align:center;padding:24px;color:#DDD6C8;font:400 17px/1.6 Archivo,Helvetica,Arial,sans-serif"><p style="margin:0 0 18px">L\u2019aper\u00e7u ne se charge pas. V\u00e9rifie ta connexion.</p><button type="button" style="min-height:48px;padding:0 26px;border:0;border-radius:99px;background:#C9A35A;color:#15100A;font:600 16px Archivo,Arial,sans-serif;cursor:pointer">R\u00e9essayer</button></div>';c.querySelector("button").onclick=function(){essai=0;ouvre()}})}
ouvre()})();
