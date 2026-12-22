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
      '.fg-ap-img img{width:100%;height:100%;object-fit:contain;transform:scale(1.6)}'+
      '.fg-ap-info{flex:1;min-width:0}'+
      '.fg-ap-name{font-weight:600;font-size:14px;line-height:1.3}'+
      '.fg-ap-av{font-size:13px;margin-top:3px}.fg-ap-av.ok{color:#009901}.fg-ap-av.wait{color:#c77700}'+
      '.fg-ap-btn{flex:0 0 auto;white-space:nowrap}'+
      '@media(max-width:480px){.fg-ap-btn{display:none}.fg-ap-img{flex-basis:96px;height:96px}}';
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
        return {u:u,name:txt(d.querySelector('h1')),img:img,av:av,t:av==='ok'?'Skladom':w};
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
    groups.forEach(function(g){
      Promise.all(g.urls.map(load)).then(function(list){
        list=list.filter(Boolean);
        if(!list.length) return;
        var row=document.createElement('div');row.className='fg-ap-row';
        list.forEach(function(p){row.appendChild(card(p))});
        var only=g.blk.tagName==='P'&&txt(g.blk).replace(/[→>\s]/g,'')===[].map.call(g.blk.querySelectorAll('a'),txt).join('').replace(/[→>\s]/g,'');
        g.blk.parentNode.insertBefore(row,g.blk.nextSibling);
        if(only&&list.length===g.urls.length) g.blk.style.display='none';
      });
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();
