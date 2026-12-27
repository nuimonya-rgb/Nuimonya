/* Aboutページ：写真をタップすると大きく表示（×・外側・Escで閉じる、‹ › とスワイプで切り替え） */
(()=>{const d=document.querySelector(".abzoom"),im=d.querySelector("img"),b=[...document.querySelectorAll(".abph button")],p=[...b.map(e=>e.querySelector("img")).map(i=>[i.src,i.alt]),...[...document.querySelectorAll(".abph [data-more]")].map(a=>[a.href,a.textContent])];let k=0,x0=0,sw=false;
const show=i=>{k=(i+p.length)%p.length;[im.src,im.alt]=p[k]};
b.forEach((e,i)=>e.addEventListener("click",()=>{show(i);d.showModal()}));
d.querySelector(".p").onclick=()=>show(k-1);d.querySelector(".n").onclick=()=>show(k+1);
d.addEventListener("click",e=>{if(!sw&&(e.target===d||e.target.className==="x"))d.close()});
d.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")show(k-1);if(e.key==="ArrowRight")show(k+1)});
d.addEventListener("touchstart",e=>{x0=e.touches[0].clientX;sw=false},{passive:true});
d.addEventListener("touchend",e=>{const m=e.changedTouches[0].clientX-x0;if(Math.abs(m)>50){sw=true;show(k+(m<0?1:-1));setTimeout(()=>sw=false,300)}});
d.addEventListener("close",()=>(b[k]||b[0]).focus({preventScroll:true}))})();
