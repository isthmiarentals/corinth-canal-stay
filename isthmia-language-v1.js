// isthmia-language-v1
(()=>{
 const doc=document,one=s=>doc.querySelector(s),all=s=>[...doc.querySelectorAll(s)];
 const init=one('meta[name="isthmia-language-v1"]').content;
 const names=["index","accommodations","isthmus-filoxenia","isthmus-cuddly-nest","local-guide","canal-cruise","tastes","useful","contact"];
 // Keep both translations for filtering even when the source document is in English.
 for(const node of all('[data-ist-el]'))node.dataset.el=node.dataset.istEl;
 for(const node of all('[data-ist-placeholder]'))node.dataset.initial=node.dataset.istPlaceholder;
 for(const node of all('[data-ist-whats]'))node.dataset.initial=node.dataset.istWhats;
 function apply(){
   const lang=doc.documentElement.lang;
   const dest=one('link[hreflang="'+lang+'"]').href;
   const meta=one('meta[name="ist-'+lang+'"]');
   doc.title=meta.content;
   one('meta[name="description"]').content=meta.dataset.desc;
   one('link[rel="canonical"]').href=dest;
   for(const [k,v] of Object.entries({title:doc.title,url:dest,description:meta.dataset.desc,locale:lang==='el'?'el_GR':'en_GB'})){
     const og=one('meta[property="og:'+k+'"]');if(og)og.content=v;
   }
   for(const a of all('a[data-ist-path]'))a.setAttribute('href',(lang==='en'?'en-':'')+a.dataset.istPath);
   const file=location.pathname.split('/').pop();
   if(location.protocol.startsWith('http')&&(file===''||names.some(n=>file===n+'.html'||file==='en-'+n+'.html'))){
     const u=new URL(dest);
     if(u.pathname!==location.pathname)history.replaceState(history.state,'',u.pathname+location.search+location.hash);
   }
 }
 doc.addEventListener('langupdate',apply);
 if(typeof choose==='function')choose(init);else apply();
})();
