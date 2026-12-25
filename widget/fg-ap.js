/* fullgas.shop – karta produktu v článku Magazínu. Použitie: odkaz na produkt s #widget na konci URL. Zdroj: github.com/ktzeurope/fullgas-web */
(function(){
  function run(){
    var art=document.querySelector('.news-item-detail .text');
    if(!art||!window.fetch||!window.DOMParser||art.getAttribute('data-fgap')) return;
    art.setAttribute('data-fgap','1');
    var css='.fg-ap-row{display:flex;flex-wrap:wrap;gap:10px;margin:4px 0 18px}'+
      '.fg-ap-card{display:flex;align-items:center;gap:12px;flex:1 1 300px;max-width:520px;border:1px solid #e5e5e5;border-radius:6px;padding:8px 12px 8px 8px;background:#fff;text-decoration:none!important;color:inherit!important;transition:box-shadow .15s}'+
      '.fg-ap-card:hover{box-shadow:0 2px 10px rgba(0,0,0,.12)}'+
      '.fg-ap-img{flex:0 0 140px;height:120px;display:flex;align-items:center;justify-content:center;overflow:hidden}'+
      '.fg-ap-img img{width:100%!important;height:100%!important;max-width:none!important;margin:0!important;padding:0!important;object-fit:contain}'+
      '.fg-ap-info{flex:1;min-width:0}'+
      '.fg-ap-name{font-weight:600;font-size:14px;line-height:1.3}'+
      '.fg-ap-av{font-size:13px;margin-top:3px}.fg-ap-av.ok{color:#009901}.fg-ap-av.wait{color:#c77700}'+
      '.fg-ap-btn{flex:0 0 auto;white-space:nowrap}'+
      '@media(max-width:600px){.fg-ap-btn{display:none}.fg-ap-card{max-width:none;flex-basis:100%}.fg-ap-img{flex-basis:96px;height:96px}}'+
      /* 2 a viac kariet: rovnaké karty na výšku, riadok je vždy plný (2, 3, 2x2) */
      '@media(min-width:601px){.fg-ap-multi{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:8px 0 24px}'+
      '.fg-ap-n2,.fg-ap-n4{grid-template-columns:repeat(2,minmax(0,1fr))}'+
      '.fg-ap-multi .fg-ap-card{flex-direction:column;align-items:stretch;gap:0;max-width:none;padding:0;overflow:hidden}'+
      '.fg-ap-multi .fg-ap-img{flex:none;width:100%;height:auto;aspect-ratio:3/2}'+
      '.fg-ap-multi .fg-ap-info{flex:1 0 auto;padding:12px 14px 0}'+
      '.fg-ap-multi .fg-ap-btn{margin:12px 14px 14px;text-align:center}}';
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    var seen={},groups=[];
    [].forEach.call(art.querySelectorAll('a[href]'),function(a){
      if(a.host!==location.host||a.hash!=='#widget') return;
      var p=a.pathname;
      a.setAttribute('href',p);
      if(seen[p]) return;
      seen[p]=1;
      var blk=a.closest('p,li,h2,h3,div')||a;
      if(blk.tagName==='LI') blk=blk.closest('ul,ol')||blk;
      var g=groups.filter(function(x){return x.blk===blk})[0];
      if(!g){g={blk:blk,urls:[]};groups.push(g);}
      g.urls.push(p);
    });
    if(!groups.length) return;
    function txt(e){return e?e.textContent.replace(/\s+/g,' ').trim():''}
    function load(u){
      return fetch(u,{credentials:'same-origin'}).then(function(r){return r.ok?r.text():null}).then(function(h){
        if(!h) return null;
        var d=new DOMParser().parseFromString(h,'text/html');
        var form=d.querySelector('#product-detail-form');
        if(!form) return null;
        var img=(d.querySelector('meta[property="og:image"]')||{}).content||'';
        var scope=form.closest('.p-detail-inner, .p-info-wrapper, .product-top')||form;
        var labels=[].map.call(scope.querySelectorAll('.availability-label, select option'),txt);
        var av='';
        if(labels.some(function(t){return /Skladom/i.test(t)})) av='ok';
        else if(labels.some(function(t){return /Dostupnos|dní|týž/i.test(t)})) av='wait';
        if(!av) return null;
        var w='Na objednávku';
        if(av==='wait') labels.some(function(t){var m=t.match(/Dostupnos[^()]*?(\d+\s*-\s*\d+\s*\S+)/i);if(m){w='Na objednávku ('+m[1]+')';return true}});
        return {u:u,name:txt(d.querySelector('h1')).replace(/\s*\+\s*predĺžená záruka.*$/i,''),img:img,av:av,t:av==='ok'?'Skladom':w};
      }).catch(function(){return null});
    }
    function card(p){
      var a=document.createElement('a');a.className='fg-ap-card';a.href=p.u;
      var i=document.createElement('div');i.className='fg-ap-img';
      if(p.img){var im=document.createElement('img');im.src=p.img;im.alt=p.name;im.loading='lazy';i.appendChild(im);}
      var inf=document.createElement('div');inf.className='fg-ap-info';
      var n=document.createElement('div');n.className='fg-ap-name';n.textContent=p.name;
      var s=document.createElement('div');s.className='fg-ap-av '+p.av;s.textContent=p.t;
      inf.appendChild(n);inf.appendChild(s);
      var b=document.createElement('span');b.className='btn btn-primary fg-ap-btn';b.textContent='Pozrieť';
      a.appendChild(i);a.appendChild(inf);a.appendChild(b);return a;
    }
    Promise.all(groups.map(function(g){return Promise.all(g.urls.map(load))})).then(function(lists){
      var last=null;
      groups.forEach(function(g,k){
        var list=lists[k].filter(Boolean);
        if(!list.length) return;
        var only=g.blk.tagName==='P'&&txt(g.blk).replace(/[→>\s]/g,'')===[].map.call(g.blk.querySelectorAll('a'),txt).join('').replace(/[→>\s]/g,'');
        var hide=only&&list.length===g.urls.length;
        /* odseky iba s odkazmi hneď za sebou = jeden spoločný riadok kariet */
        var row=hide&&last&&last===g.blk.previousElementSibling?last:null;
        if(!row){row=document.createElement('div');row.className='fg-ap-row';g.blk.parentNode.insertBefore(row,g.blk.nextSibling);}
        else g.blk.parentNode.insertBefore(g.blk,row);
        list.forEach(function(p){row.appendChild(card(p))});
        if(hide) g.blk.style.display='none';
        var n=row.children.length;
        row.className='fg-ap-row'+(n>1?' fg-ap-multi fg-ap-n'+n:'');
        last=row;
      });
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();
