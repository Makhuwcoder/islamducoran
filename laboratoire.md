---
layout: default
title: "Laboratoire linguistique"
permalink: /laboratoire/
description: "Recherche par racine, par mot ou par verset : occurrences, formes dérivées, contexte et études liées."
search: false
---
<div class="site-main">
  <header class="page-header">
    <h1 class="page-header__title">Laboratoire linguistique</h1>
    <p class="page-header__subtitle">Saisissez une racine, un mot arabe ou une référence de verset</p>
  </header>

  <form class="lab-form search-box" id="lab-form" autocomplete="off">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
    <input type="text" id="lab-q" aria-label="Racine, mot ou verset" placeholder="ك ل م · k-l-m · كَلَّمَ · 2:174" dir="auto">
    <button type="submit" class="portes__btn">Chercher</button>
  </form>
  <p class="lab-exemples">Exemples :
    <a href="#" data-q="ك ل م">ك ل م</a> ·
    <a href="#" data-q="ض ر ب">ض ر ب</a> ·
    <a href="#" data-q="ن ظ ر">ن ظ ر</a> ·
    <a href="#" data-q="2:174">2:174</a> ·
    <a href="#" data-q="3:77">3:77</a>
  </p>

  <div class="lab-menus">
    <div class="lab-menu" id="menu-ar"><div class="lab-menu__t">Par lettres arabes <small>(lettre après lettre)</small></div><div class="lab-menu__sel"></div></div>
    <div class="lab-menu" id="menu-la"><div class="lab-menu__t">Par lettres latines <small>(lettre après lettre)</small></div><div class="lab-menu__sel"></div></div>
  </div>

  <div id="lab-out" aria-live="polite"></div>

  <div class="lab-note">
    <p><strong>À lire avant de conclure.</strong> Une racine délimite un champ sémantique ; elle ne détermine pas à elle seule le sens d'un mot dans un contexte donné. Les occurrences affichées servent à examiner le texte, non à le remplacer : le contexte immédiat et la comparaison intra-coranique restent nécessaires.</p>
    <p>Pour saisir une racine en lettres latines, utilisez les signes ḥ, ṣ, ḍ, ṭ, ẓ, ʿ, ʾ ; à défaut, les lettres ambiguës (s, d, t, h, z) proposent les variantes possibles.</p>
    <p class="lab-credit">Texte arabe et analyse morphologique : <em>Quranic Arabic Corpus</em> v0.4 (Kais Dukes, Université de Leeds), dans la version corrigée de <a href="https://github.com/mustafa0x/quran-morphology">mustafa0x/quran-morphology</a>. Traductions : celles de ce site, lorsqu'un verset est publié.</p>
  </div>
</div>
<script>
(function(){
  var BASE = '/assets/lab/';
  var DIAC = /[ً-ٰٟۖ-ۭـ]/g;
  var MAPN = {'ٱ':'ا','أ':'ا','إ':'ا','آ':'ا','ى':'ي','ؤ':'و','ئ':'ي'};
  function norm(t){ return t.replace(DIAC,'').replace(/[ٱأإآىؤئ]/g,function(c){return MAPN[c];}); }
  var out = document.getElementById('lab-out'), qIn = document.getElementById('lab-q');
  var occ, forms, etudes, rootIdx, cache = {};
  function esc(t){ return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function getJSON(n){ if(cache[n]) return Promise.resolve(cache[n]); return fetch(BASE+n+'.json').then(function(r){return r.json();}).then(function(d){cache[n]=d;return d;}); }
  function ready(){ if(occ) return Promise.resolve(); return Promise.all([getJSON('occ'),getJSON('forms'),getJSON('etudes')]).then(function(a){
    occ=a[0]; forms=a[1]; etudes=a[2]; rootIdx={};
    Object.keys(occ).forEach(function(r){ var k=norm(r); (rootIdx[k]=rootIdx[k]||[]).push(r); }); }); }
  function track(q,n){ try{ if(window.umami) window.umami.track('Laboratoire',{terme:q.slice(0,40),resultat:n?'oui':'aucun'}); }catch(e){} }

  var ALT = {'s':['س','ص'],'d':['د','ض'],'t':['ت','ط'],'h':['ه','ح'],'z':['ز','ظ'],"'":['ء','ع'],'ʾ':['ء'],'ʿ':['ع'],'ḥ':['ح'],'ṣ':['ص'],'ḍ':['ض'],'ṭ':['ط'],'ẓ':['ظ'],'ġ':['غ'],
    'b':['ب'],'j':['ج'],'r':['ر'],'f':['ف'],'q':['ق'],'k':['ك'],'l':['ل'],'m':['م'],'n':['ن'],'w':['و'],'y':['ي'],'a':['ا'],'g':['غ']};
  var DI = {'th':['ث'],'kh':['خ'],'dh':['ذ'],'sh':['ش'],'gh':['غ']};
  function latinRoots(q){
    var s = q.toLowerCase().replace(/[-\s]/g,'').replace(/[aiuāīūeo]/g,''), toks=[], i=0;
    while(i<s.length){ var two=s.substr(i,2); if(DI[two]){toks.push(DI[two]);i+=2;} else if(ALT[s[i]]){toks.push(ALT[s[i]]);i++;} else return []; }
    if(toks.length<3||toks.length>4) return [];
    var combos=[''];
    toks.forEach(function(opts){ var n=[]; combos.forEach(function(c){ opts.forEach(function(o){ n.push(c+o); }); }); combos=n; });
    var found=[]; combos.forEach(function(c){ (rootIdx[norm(c)]||[]).forEach(function(r){ if(found.indexOf(r)<0) found.push(r); }); });
    return found;
  }
  function parse(q){
    q=q.trim(); var m=q.match(/^(?:S\.?)?\s*(\d{1,3})\s*[:.]\s*(\d{1,3})$/i);
    if(m) return {type:'verse', s:+m[1], v:+m[2]};
    if(/[؀-ۿ]/.test(q)){
      var k=norm(q).replace(/[\s\-]/g,'');
      if(rootIdx[k] && (k.length<=4)) return {type:'roots', roots:rootIdx[k]};
      var f=forms[norm(q).replace(/\s/g,'')];
      if(f) return {type:'roots', roots:f, mot:q};
      if(rootIdx[k]) return {type:'roots', roots:rootIdx[k]};
      return {type:'none'};
    }
    var r=latinRoots(q); return r.length?{type:'roots',roots:r}:{type:'none'};
  }

  function verseData(s){ return getJSON('s'+s); }
  function verseHTML(words, hiRoot, hiW){
    return words.map(function(w,i){ var hl = (hiRoot && w[1]===hiRoot) || (hiW!==undefined && hiW===i+1);
      return '<span class="lab-w'+(hl?' lab-w--hi':'')+'" title="'+esc(w[1]||'')+'">'+esc(w[0])+'</span>'; }).join(' ');
  }
  function occCard(ref, hiRoot){
    var p=ref.split(':'), s=+p[0], v=+p[1], w=+p[2];
    var div=document.createElement('div'); div.className='lab-occ';
    div.innerHTML='<a href="#" class="lab-ref" data-q="'+s+':'+v+'">'+s+':'+v+'</a><div class="lab-ar" dir="rtl">…</div><div class="lab-fr"></div>';
    verseData(s).then(function(d){ var e=d[v]; if(!e) return;
      div.querySelector('.lab-ar').innerHTML=verseHTML(e.w,hiRoot,w);
      if(e.fr) div.querySelector('.lab-fr').textContent=e.fr; });
    return div;
  }
  function showRoot(root){
    var lems=occ[root], total=0, vs={};
    Object.keys(lems).forEach(function(l){ lems[l].split(' ').forEach(function(r){ total++; vs[r.split(':').slice(0,2).join(':')]=1; }); });
    var liens=(etudes[norm(root)]||[]);
    var h='<div class="lab-head"><div class="lab-root" dir="rtl">'+esc(root.split('').join(' '))+'</div><div class="lab-stat">'+total+' occurrences · '+Object.keys(vs).length+' versets</div></div>';
    if(liens.length) h+='<div class="lab-etudes"><span>Études liées :</span> '+liens.map(function(l){return '<a href="'+esc(l[1])+'">'+esc(l[0])+'</a>';}).join(' · ')+'</div>';
    h+='<div class="lab-lems">'+Object.keys(lems).map(function(l){ return '<a href="#" class="lab-chip" data-lem="'+esc(l)+'"><span dir="rtl">'+esc(l)+'</span> <b>'+lems[l].split(' ').length+'</b></a>'; }).join('')+'</div><div id="lab-list"></div>';
    out.innerHTML=h; var list=document.getElementById('lab-list');
    Object.keys(lems).forEach(function(l){
      var refs=lems[l].split(' '), sec=document.createElement('section'); sec.className='lab-sec'; sec.dataset.lem=l;
      sec.innerHTML='<h3><span dir="rtl">'+esc(l)+'</span> <small>'+refs.length+'</small></h3>'; var box=document.createElement('div'); sec.appendChild(box);
      var shown=0; function more(){ refs.slice(shown,shown+15).forEach(function(r){ box.appendChild(occCard(r,root)); }); shown+=15; btn.style.display=shown<refs.length?'':'none'; }
      var btn=document.createElement('button'); btn.type='button'; btn.className='lab-more'; btn.textContent='Afficher la suite'; btn.onclick=more; sec.appendChild(btn); more(); list.appendChild(sec);
    });
  }
  function showVerse(s,v){
    if(s<1||s>114){ out.innerHTML='<p class="lab-vide">Cette sourate n\'existe pas (1 à 114).</p>'; return; }
    verseData(s).then(function(d){
      var e=d[v]; if(!e){ out.innerHTML='<p class="lab-vide">Ce verset n\'existe pas dans la sourate '+s+'.</p>'; return; }
      var nav='<p class="lab-nav">'+(d[v-1]?'<a href="#" data-q="'+s+':'+(v-1)+'">◂ '+s+':'+(v-1)+'</a>':'')+' '+(d[v+1]?'<a href="#" data-q="'+s+':'+(v+1)+'">'+s+':'+(v+1)+' ▸</a>':'')+'</p>';
      var h='<div class="lab-head"><div class="lab-stat">Sourate '+s+', verset '+v+'</div></div><div class="lab-ar lab-ar--big" dir="rtl">'+e.w.map(function(w){ return w[1]?'<a href="#" class="lab-w lab-w--link" data-q="'+esc(w[1])+'" title="'+esc(w[1])+' · '+esc(w[2])+'">'+esc(w[0])+'</a>':'<span class="lab-w">'+esc(w[0])+'</span>'; }).join(' ')+'</div>';
      if(e.fr) h+='<div class="lab-fr">'+esc(e.fr)+'</div>';
      h+='<table class="lab-tab"><thead><tr><th>Mot</th><th>Racine</th><th>Lemme</th></tr></thead><tbody>'+e.w.map(function(w){ return '<tr><td dir="rtl">'+esc(w[0])+'</td><td dir="rtl">'+(w[1]?'<a href="#" data-q="'+esc(w[1])+'">'+esc(w[1].split('').join(' '))+'</a>':'—')+'</td><td dir="rtl">'+esc(w[2]||'—')+'</td></tr>'; }).join('')+'</tbody></table>'+nav;
      out.innerHTML=h;
    });
  }
  function run(q){
    q=q.trim(); if(!q){ out.innerHTML=''; return; }
    ready().then(function(){
      var p=parse(q);
      if(p.type==='verse'){ track(q,1); showVerse(p.s,p.v); }
      else if(p.type==='roots'){ track(q,1);
        if(p.roots.length===1) showRoot(p.roots[0]);
        else out.innerHTML='<p class="lab-vide">'+(p.mot?'Ce mot appartient à plusieurs racines possibles. ':'Plusieurs racines possibles : ')+'</p><div class="lab-lems">'+p.roots.map(function(r){return '<a href="#" class="lab-chip" data-q="'+esc(r)+'"><span dir="rtl">'+esc(r.split('').join(' '))+'</span> <b>'+Object.keys(occ[r]).reduce(function(a,l){return a+occ[r][l].split(' ').length;},0)+'</b></a>';}).join('')+'</div>';
      } else { track(q,0); out.innerHTML='<p class="lab-vide">Aucun résultat pour « '+esc(q)+' ». Essayez une racine (ك ل م), un mot arabe ou un verset (2:174).</p>'; }
    });
  }
  function go(q){ qIn.value=q; history.replaceState(null,'','?q='+encodeURIComponent(q)); run(q); }
  document.getElementById('lab-form').addEventListener('submit',function(e){ e.preventDefault(); go(qIn.value); });
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-q]'); if(a){ e.preventDefault(); go(a.getAttribute('data-q')); window.scrollTo({top:0,behavior:'smooth'}); return; }
    var c=e.target.closest('.lab-chip[data-lem]'); if(c){ e.preventDefault(); var t=document.querySelector('.lab-sec[data-lem="'+c.getAttribute('data-lem').replace(/"/g,'\\"')+'"]'); if(t) t.scrollIntoView({behavior:'smooth'}); }
  });
  var q0=new URLSearchParams(location.search).get('q'); if(q0){ qIn.value=q0; run(q0); }

  /* ── Menus déroulants : racine lettre après lettre (arabe et latin) ── */
  var ORDER='ءأؤئإابتثجحخدذرزسشصضطظعغفقكلمنهوىي';
  var LAT={'ء':'ʾ','أ':'ʾ','ؤ':'ʾ','ئ':'ʾ','إ':'ʾ','ا':'ā','ب':'b','ت':'t','ث':'th','ج':'j','ح':'ḥ','خ':'kh','د':'d','ذ':'dh','ر':'r','ز':'z','س':'s','ش':'sh','ص':'ṣ','ض':'ḍ','ط':'ṭ','ظ':'ẓ','ع':'ʿ','غ':'gh','ف':'f','ق':'q','ك':'k','ل':'l','م':'m','ن':'n','ه':'h','و':'w','ي':'y'};
  function buildMenu(box, toLabel){
    var wrap=box.querySelector('.lab-menu__sel'), chosen=[], sels=[];
    function candidates(n){ return Object.keys(occ).filter(function(r){ for(var i=0;i<n;i++){ if(toLabel(r[i])!==chosen[i]) return false; } return r.length>n; }); }
    function render(){
      wrap.innerHTML=''; sels=[];
      for(var lvl=0; lvl<=chosen.length && lvl<3; lvl++){
        var cands=candidates(lvl), seen={}, opts=[];
        cands.forEach(function(r){ var l=toLabel(r[lvl]); if(l && !seen[l]){ seen[l]=ORDER.indexOf(r[lvl]); opts.push(l); } });
        opts.sort(function(a,b){ return seen[a]-seen[b]; });
        var sel=document.createElement('select'); sel.setAttribute('aria-label','Lettre '+(lvl+1)); sel.dataset.lvl=lvl;
        sel.innerHTML='<option value="">Lettre '+(lvl+1)+'</option>'+opts.map(function(l){ return '<option value="'+esc(l)+'"'+(chosen[lvl]===l?' selected':'')+'>'+esc(l)+'</option>'; }).join('');
        sel.addEventListener('change',function(e){
          var i=+e.target.dataset.lvl; chosen=chosen.slice(0,i); if(e.target.value) chosen.push(e.target.value);
          render(); if(chosen.length===3) resolve();
        });
        wrap.appendChild(sel);
      }
    }
    function resolve(){
      var all=candidates(0).filter(function(r){ for(var i=0;i<3;i++){ if(toLabel(r[i])!==chosen[i]) return false; } return true; });
      if(!all.length) return;
      var exact=all.filter(function(r){return r.length===3;}), longer=all.filter(function(r){return r.length>3;});
      if(exact.length===1 && !longer.length){ go(exact[0]); return; }
      qIn.value=''; history.replaceState(null,'','?');
      var h='<p class="lab-vide">Plusieurs racines possibles : </p><div class="lab-lems">'+all.map(function(r){ return '<a href="#" class="lab-chip" data-q="'+esc(r)+'"><span dir="rtl">'+esc(r.split('').join(' '))+'</span> <b>'+Object.keys(occ[r]).reduce(function(a,l){return a+occ[r][l].split(' ').length;},0)+'</b></a>'; }).join('')+'</div>';
      out.innerHTML=h;
    }
    render();
  }
  ready().then(function(){
    buildMenu(document.getElementById('menu-ar'), function(c){ return c; });
    buildMenu(document.getElementById('menu-la'), function(c){ return LAT[c]||''; });
  });
})();
</script>
