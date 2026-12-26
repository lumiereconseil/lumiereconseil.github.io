(()=>{
const url=document.querySelector('link[rel=canonical]').href,title=document.querySelector('meta[property="og:title"]').content,msg=document.getElementById('share-msg');
document.querySelectorAll('[data-share]').forEach(b=>b.addEventListener('click',async()=>{
 const k=b.dataset.share;
 if(k==='line')return void window.open('https://social-plugins.line.me/lineit/share?url='+encodeURIComponent(url),'_blank','noopener');
 if(k==='x')return void window.open('https://twitter.com/intent/tweet?text='+encodeURIComponent(title)+'&url='+encodeURIComponent(url),'_blank','noopener');
 try{await navigator.clipboard.writeText(url);msg.textContent='リンクをコピーしました。'}catch(e){msg.textContent='コピーできませんでした。このURLをお使いください：'+url}
}));
})();
