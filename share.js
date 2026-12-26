(()=>{
// セールは2027年1月21日10:30（日本時間）まで。過ぎたら通常価格の表示に戻る
const sale=Date.now()<Date.parse('2027-01-21T10:30:00+09:00');
if(sale)document.querySelectorAll('[data-kit-price]').forEach(e=>{e.textContent='全文は480円です（通常980円。2027年1月21日10:30までの価格）。'});
const url=document.querySelector('link[rel=canonical]').href,title=document.querySelector('meta[property="og:title"]').content,msg=document.getElementById('share-msg');
document.querySelectorAll('[data-share]').forEach(b=>b.addEventListener('click',async()=>{
 const k=b.dataset.share;
 if(k==='line')return void window.open('https://social-plugins.line.me/lineit/share?url='+encodeURIComponent(url),'_blank','noopener');
 if(k==='x')return void window.open('https://twitter.com/intent/tweet?text='+encodeURIComponent(title)+'&url='+encodeURIComponent(url),'_blank','noopener');
 try{await navigator.clipboard.writeText(url);msg.textContent='リンクをコピーしました。'}catch(e){msg.textContent='コピーできませんでした。このURLをお使いください：'+url}
}));
})();
