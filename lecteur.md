---
noindex: true
sitemap: false
layout: default
title: "Lecteur en ligne"
permalink: /lecteur/
description: "Lecture en ligne d'un PDF ou d'un ebook EPUB du site, avec téléchargement à la demande."
sitemap: false
---
<div class="site-main site-main--wide">
<div class="page-body kitab-hub lecteur">
  <p class="lecteur__nav no-print"><a class="kitab-btn" href="javascript:history.back()">← Retour</a></p>
  <h1 class="lecteur__titre" id="lec-titre">Lecteur</h1>
  <p class="lecteur__barre no-print">
    <a class="kitab-btn" id="lec-dl" href="#" download>⬇ Télécharger sur mon appareil</a>
    <a class="kitab-btn" id="lec-open" href="#" target="_blank" rel="noopener" hidden>↗ Ouvrir en plein écran</a>
  </p>
  <div id="lec-msg" class="lecteur__msg" hidden></div>
  <div id="lec-pdf" hidden></div>
  <div id="lec-epub" hidden>
    <div class="lecteur__epub-nav no-print">
      <button type="button" class="kitab-btn" id="ep-prev">◀ Précédent</button>
      <select id="ep-toc" aria-label="Sommaire"></select>
      <button type="button" class="kitab-btn" id="ep-next">Suivant ▶</button>
    </div>
    <div id="ep-view"></div>
  </div>
</div></div>
<script>
(function(){
  var q=new URLSearchParams(location.search), f=q.get('f')||'', t=q.get('t')||'';
  var msg=document.getElementById('lec-msg');
  function fail(s){msg.hidden=false;msg.textContent=s;}
  if(!/^\/downloads\/[A-Za-z0-9._-]+\.(pdf|epub)$/i.test(f)){fail("Document introuvable. Retournez à la page précédente.");return;}
  var isPdf=/\.pdf$/i.test(f);
  var docName=(t||f.split('/').pop());
  if(window.idcTrack) idcTrack('Lecture',{document:docName,format:isPdf?'PDF':'EPUB'});
  document.getElementById('lec-titre').textContent=t||f.split('/').pop();
  document.title=(t||'Lecteur')+' — islamducoran.fr';
  var dl=document.getElementById('lec-dl'); dl.href=f; dl.setAttribute('download',f.split('/').pop());
  dl.addEventListener('click',function(){if(window.idcTrack) idcTrack('Telechargement',{document:docName,format:isPdf?'PDF':'EPUB'});});
  dl.textContent=isPdf?'⬇ Télécharger le PDF sur mon appareil':'⬇ Télécharger l\'EPUB sur mon appareil';
  function load(src){return new Promise(function(ok,ko){var s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=function(){ko(new Error(src));};document.head.appendChild(s);});}
  if(isPdf){
    var box=document.getElementById('lec-pdf'); box.hidden=false;
    var op=document.getElementById('lec-open'); op.href=f; op.hidden=false;
    if(navigator.pdfViewerEnabled){
      var fr=document.createElement('iframe'); fr.src=f+'#view=FitH'; fr.title=t||'PDF'; fr.className='lecteur__iframe'; box.appendChild(fr);
    } else {
      msg.hidden=false; msg.textContent='Chargement du document…';
      var base='https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/';
      load(base+'pdf.min.js').then(function(){
        pdfjsLib.GlobalWorkerOptions.workerSrc=base+'pdf.worker.min.js';
        return pdfjsLib.getDocument(f).promise;
      }).then(function(pdf){
        msg.hidden=true;
        var w=Math.min(box.clientWidth||window.innerWidth,1000);
        var io=new IntersectionObserver(function(es){es.forEach(function(e){
          if(!e.isIntersecting||e.target.dataset.done)return; e.target.dataset.done=1;
          pdf.getPage(+e.target.dataset.p).then(function(pg){
            var v0=pg.getViewport({scale:1}), sc=w/v0.width, v=pg.getViewport({scale:sc*(window.devicePixelRatio||1)});
            var c=e.target; c.width=v.width; c.height=v.height; c.style.width=w+'px'; c.style.height=(v.height/(window.devicePixelRatio||1))+'px';
            pg.render({canvasContext:c.getContext('2d'),viewport:v});
          });
        });},{rootMargin:'600px'});
        pdf.getPage(1).then(function(p1){
          var v1=p1.getViewport({scale:1}), h=w/v1.width*v1.height;
          for(var i=1;i<=pdf.numPages;i++){var c=document.createElement('canvas'); c.dataset.p=i; c.className='lecteur__page'; c.style.width=w+'px'; c.style.height=h+'px'; box.appendChild(c); io.observe(c);}
        });
      }).catch(function(){fail("Lecture en ligne indisponible sur cet appareil : utilisez « Ouvrir en plein écran » ou « Télécharger ».");});
    }
  } else {
    var eb=document.getElementById('lec-epub'); eb.hidden=false;
    msg.hidden=false; msg.textContent='Chargement du livre…';
    load('https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js').then(function(){return load('https://cdn.jsdelivr.net/npm/epubjs@0.3.93/dist/epub.min.js');})
    .then(function(){return fetch(f).then(function(r){if(!r.ok)throw new Error('http');return r.arrayBuffer();});})
    .then(function(buf){
      var book=ePub(buf);
      var rend=book.renderTo('ep-view',{width:'100%',height:'78vh',flow:'scrolled-doc',allowScriptedContent:false});
      rend.themes.default({body:{'font-family':'Georgia, serif','line-height':'1.6','color':'#221808','padding':'0 4%'},'.verset__arabe':{'font-size':'1.5em'}});
      rend.display().then(function(){msg.hidden=true;});
      var sel=document.getElementById('ep-toc');
      book.loaded.navigation.then(function(nav){
        nav.toc.forEach(function(it){var o=document.createElement('option');o.value=it.href;o.textContent=it.label.trim();sel.appendChild(o);});
      });
      sel.onchange=function(){rend.display(sel.value);};
      document.getElementById('ep-prev').onclick=function(){rend.prev();};
      document.getElementById('ep-next').onclick=function(){rend.next();};
    }).catch(function(){fail("Lecture en ligne indisponible sur cet appareil : utilisez « Télécharger sur mon appareil » et ouvrez le fichier dans votre application de lecture.");});
  }
})();
</script>
<noscript><p>Cette page nécessite JavaScript. Vous pouvez néanmoins <em>télécharger</em> directement le document depuis la page précédente.</p></noscript>
