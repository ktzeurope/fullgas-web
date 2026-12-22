/* fullgas.shop – drobné úpravy (načítava sa cez jsDelivr, defer) */

/* Registrácia / údaje zákazníka: text pri súhlase Heureka */
(function(){
  try{
    if(window.dataLayer&&dataLayer[0]&&dataLayer[0].shoptet&&dataLayer[0].shoptet.pageType=="customerDetails"&&window.jQuery){
      var l=jQuery('[for="consentsheurekaConsent"]');
      if(l.length){l[0].firstChild.nodeValue="";l.prepend("Nechcem získať <strong>5€ zľavu</strong> na ďalší nákup v prípade spokojnosti a kladnej recenzie v dotazníku. ");}
    }
  }catch(e){}
})();

/* Varianty s obrázkom: názov hodnoty pod obrázok */
(function(){function fgVar(){document.querySelectorAll('#simple-variants label.has-image').forEach(function(l){if(l.querySelector('.fg-var-name'))return;var i=l.querySelector('.advanced-parameter-inner');if(!i)return;var t=i.getAttribute('data-original-title')||i.getAttribute('title')||'';t=t.indexOf(':')>-1?t.split(':').slice(1).join(':').trim():t.trim();if(!t)return;var s=document.createElement('span');s.className='fg-var-name';s.textContent=t;i.insertAdjacentElement('afterend',s);});}
if(document.readyState!=='loading')fgVar();else document.addEventListener('DOMContentLoaded',fgVar);document.addEventListener('ShoptetDOMContentLoaded',fgVar);})();
