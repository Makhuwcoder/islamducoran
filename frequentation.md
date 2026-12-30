---
noindex: true
sitemap: false
layout: default
title: "Fréquentation"
permalink: /frequentation/
description: "Fréquentation publique d'islamducoran.fr : visiteurs, pages les plus lues, lectures et téléchargements par document."
---
<div class="site-main site-main--wide"><div class="page-body freq">
<div class="freq__tete">
  <div>
    <div class="freq__sur">islamducoran.fr · Transparence</div>
    <h1 class="freq__h1">Fréquentation du site</h1>
    <p class="freq__sous">Visiteurs, lectures en ligne et téléchargements, document par document. Mesure sans cookie ni donnée personnelle.</p>
  </div>
  <div class="freq__periodes" id="freq-periodes" role="group" aria-label="Période">
    <button type="button" data-p="7j">7 jours</button>
    <button type="button" data-p="30j" class="is-on">30 jours</button>
    <button type="button" data-p="12m">12 mois</button>
  </div>
</div>
<div id="freq-vide" class="freq__vide" hidden>Les statistiques sont en cours de collecte. Revenez dans quelques jours.</div>
<div id="freq-corps" hidden>
  <div class="freq__kpis" id="freq-kpis"></div>
  <div class="freq__carte">
    <div class="freq__ct">Fréquentation — <span id="freq-pl"></span> <span class="freq__leg"><i style="background:#7a5a14"></i>Pages vues <i style="background:#1f5a4a"></i>Visiteurs</span></div>
    <svg id="freq-svg" viewBox="0 0 760 230" role="img" aria-label="Courbes des pages vues et des visiteurs"></svg>
  </div>
  <div class="freq__carte" id="freq-docs-c">
    <div class="freq__ct">Documents les plus consultés <small>PDF et ebooks EPUB</small></div>
    <div class="freq__tw"><table class="freq__t"><thead><tr><th>Document</th><th>Lectures</th><th>Téléchargements</th><th>Taux</th></tr></thead><tbody id="freq-docs"></tbody></table></div>
  </div>
  <div class="freq__grille" id="freq-panneaux"></div>
  <p class="freq__maj" id="freq-maj"></p>
</div>
<script id="freq-data" type="application/json">{{ site.data.frequentation | jsonify }}</script>
</div></div>
<script>
(function(){
  var D; try { D = JSON.parse(document.getElementById('freq-data').textContent); } catch(e) { D = null; }
  if (!D || !D.periodes) { document.getElementById('freq-vide').hidden = false; return; }
  document.getElementById('freq-corps').hidden = false;
  var LAB = {'7j':'7 derniers jours','30j':'30 derniers jours','12m':'12 derniers mois'};
  function n(v){ return String(Math.round(v||0)).replace(/\B(?=(\d{3})+(?!\d))/g,' '); }
  function esc(s){ var d=document.createElement('div'); d.textContent=s==null?'':String(s); return d.innerHTML; }
  function dur(s){ var m=Math.floor(s/60); return m+' min '+('0'+Math.round(s%60)).slice(-2); }
  function line(arr,max){ var k=arr.length; return arr.map(function(p,i){ return Math.round(k<2?0:i/(k-1)*760)+','+Math.round(220-(p.y/max)*190); }).join(' '); }
  function panel(t,rows,fmt){
    if(!rows||!rows.length) return '';
    var m=Math.max.apply(null,rows.map(function(r){return r.y;}))||1;
    return '<div class="freq__carte"><div class="freq__ct">'+t+'</div>'+rows.map(function(r){
      return '<div class="freq__lig"><span>'+esc(fmt?fmt(r.x):r.x||'Direct')+'</span><b>'+n(r.y)+'</b></div><div class="freq__bar"><i style="width:'+Math.round(r.y/m*100)+'%"></i></div>';}).join('')+'</div>';
  }
  function show(k){
    var P=D.periodes[k]; if(!P) return;
    document.getElementById('freq-pl').textContent=LAB[k];
    var lec=(P.evenements||{}).Lecture||0, dl=(P.evenements||{}).Telechargement||0;
    var K=[['Visiteurs',n(P.visiteurs)],['Pages vues',n(P.pages_vues)],['Lectures en ligne',n(lec)],['Téléchargements',n(dl)],['Durée moyenne',dur(P.duree)]];
    document.getElementById('freq-kpis').innerHTML=K.map(function(x){return '<div class="freq__kpi"><span>'+x[0]+'</span><b>'+x[1]+'</b></div>';}).join('');
    var a=(P.serie||{}).pages||[], b=(P.serie||{}).visiteurs||[], mx=Math.max.apply(null,a.concat(b).map(function(p){return p.y;}).concat([1]))*1.1;
    document.getElementById('freq-svg').innerHTML='<line x1="0" y1="40" x2="760" y2="40" stroke="#d9c9a0"/><line x1="0" y1="100" x2="760" y2="100" stroke="#d9c9a0"/><line x1="0" y1="160" x2="760" y2="160" stroke="#d9c9a0"/><line x1="0" y1="220" x2="760" y2="220" stroke="#8a7440"/><polyline points="'+line(a,mx)+'" fill="none" stroke="#7a5a14" stroke-width="3" stroke-linejoin="round"/><polyline points="'+line(b,mx)+'" fill="none" stroke="#1f5a4a" stroke-width="3" stroke-linejoin="round"/>';
    var docs=P.documents||[];
    document.getElementById('freq-docs-c').hidden=!docs.length;
    document.getElementById('freq-docs').innerHTML=docs.map(function(d){
      var r=d.lectures?Math.round(d.telechargements/d.lectures*100)+' %':'—';
      return '<tr><td>'+esc(d.nom)+'</td><td>'+n(d.lectures)+'</td><td><b>'+n(d.telechargements)+'</b></td><td>'+r+'</td></tr>';}).join('');
    document.getElementById('freq-panneaux').innerHTML=
      panel('Pages les plus lues',P.pages,function(x){x=String(x||'').replace(/^\/+|\/+$/g,'');if(!x)return 'Accueil';x=x.replace(/\//g,' › ');return x.charAt(0).toUpperCase()+x.slice(1);})+panel('Sources de trafic',P.sources,function(x){return x?x.replace(/^https?:\/\//,''):'Accès direct';})+
      panel('Appareils',P.appareils)+panel('Pays',P.pays,function(x){try{return new Intl.DisplayNames(['fr'],{type:'region'}).of(x);}catch(e){return x;}})+panel('Navigateurs',P.navigateurs);
    document.querySelectorAll('#freq-periodes button').forEach(function(b){b.classList.toggle('is-on',b.dataset.p===k);});
  }
  document.querySelectorAll('#freq-periodes button').forEach(function(b){b.onclick=function(){show(b.dataset.p);};});
  document.getElementById('freq-maj').textContent='Mise à jour quotidienne · dernière actualisation : '+(D.genere||'');
  show('30j');
})();
</script>
