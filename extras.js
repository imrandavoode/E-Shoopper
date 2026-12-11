
/* Extra E-Shopper demo interactions. Browser-only; no backend required. */
(()=>{
 const products=[
  {id:1,name:'Blue Hoodie',category:'Hoodies',price:42,image:'https://i.postimg.cc/FHrrbY93/slide-2.png',material:'Cotton blend',rating:'4.6/5'},
  {id:2,name:'Warm Jacket',category:'Jackets',price:68,image:'https://i.postimg.cc/MTF55f2T/slide-3.png',material:'Polyester',rating:'4.8/5'},
  {id:3,name:'Classic Sweatshirt',category:'Sweatshirts',price:36,image:'https://i.postimg.cc/jjk3gFyt/slide-1.png',material:'Fleece cotton',rating:'4.4/5'},
  {id:4,name:'Streetwear Tee',category:'T-Shirts',price:25,image:'https://i.postimg.cc/2SNPfMqw/new-1.png',material:'100% cotton',rating:'4.5/5'}
 ];
 const get=(k,d)=>JSON.parse(localStorage.getItem('eshopper_extra_'+k)||JSON.stringify(d));
 const put=(k,v)=>localStorage.setItem('eshopper_extra_'+k,JSON.stringify(v));
 const toast=m=>{let t=document.querySelector('.extra-toast');if(!t){t=document.createElement('div');t.className='extra-toast';document.body.append(t)}t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)};
 const money=n=>'$'+Number(n).toFixed(2);
 function renderCompare(){
  const host=document.querySelector('[data-compare-products]');if(!host)return;
  const chosen=get('compare',[1,2]);
  host.innerHTML=products.map(p=>`<label class="extra-card extra-product"><img src="${p.image}" alt="${p.name}"><h3>${p.name}</h3><p class="extra-price">${money(p.price)}</p><label><input type="checkbox" data-compare-id="${p.id}" ${chosen.includes(p.id)?'checked':''}> Add to comparison</label></label>`).join('');
  const ids=chosen.slice(0,3).map(id=>products.find(p=>p.id===id)).filter(Boolean);
  const table=document.querySelector('[data-compare-table]');
  table.innerHTML=ids.length?`<div class="extra-card" style="overflow:auto"><table style="width:100%;border-collapse:collapse;min-width:440px"><thead><tr><th style="text-align:left;padding:.7rem">Feature</th>${ids.map(p=>`<th style="padding:.7rem">${p.name}</th>`).join('')}</tr></thead><tbody>${[['Price',p=>money(p.price)],['Category',p=>p.category],['Material',p=>p.material],['Customer rating',p=>p.rating]].map(([k,fn])=>`<tr><td style="padding:.7rem;border-top:1px solid #eee">${k}</td>${ids.map(p=>`<td style="padding:.7rem;border-top:1px solid #eee;text-align:center">${fn(p)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<div class="extra-notice">Choose up to three products above to compare them.';
 }
 function renderReviews(){
  const host=document.querySelector('[data-review-list]');if(!host)return;
  const reviews=get('reviews',[
   {name:'Aarav',product:'Blue Hoodie',rating:5,text:'Comfortable fit and good fabric quality.',date:'Sample review'},
   {name:'Maya',product:'Warm Jacket',rating:4,text:'Looks great and feels warm. Delivery was smooth.',date:'Sample review'}
  ]);
  host.innerHTML=reviews.slice().reverse().map(r=>`<article class="extra-card" style="margin:.7rem 0"><div class="extra-row"><strong>${r.name.replace(/[<>]/g,'')}</strong><span class="extra-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span></div><p class="extra-muted">${r.product} · ${r.date}</p><p style="margin-top:.6rem">${r.text.replace(/[<>]/g,'')}</p></article>`).join('');
 }
 document.addEventListener('change',e=>{
  if(e.target.matches('[data-compare-id]')){let ids=get('compare',[1,2]);let id=Number(e.target.dataset.compareId);ids=e.target.checked?[...new Set([...ids,id])]:ids.filter(x=>x!==id);if(ids.length>3){ids=ids.slice(0,3);e.target.checked=false;toast('You can compare up to three products')}put('compare',ids);renderCompare()}
 });
 document.addEventListener('submit',e=>{
  if(e.target.matches('[data-review-form]')){e.preventDefault();const d=Object.fromEntries(new FormData(e.target));let a=get('reviews',[]);a.push({...d,rating:Number(d.rating),date:new Date().toLocaleDateString()});put('reviews',a);e.target.reset();renderReviews();toast('Your review was saved on this device')}
  if(e.target.matches('[data-support-form]')){e.preventDefault();let d=Object.fromEntries(new FormData(e.target));let a=get('support',[]);a.push({...d,date:new Date().toLocaleString(),ticket:'ES-'+Date.now().toString().slice(-6)});put('support',a);e.target.reset();toast('Demo support request saved locally')}
  if(e.target.matches('[data-coupon-form]')){e.preventDefault();let code=new FormData(e.target).get('coupon').trim().toUpperCase();let coupons={WELCOME10:10,STYLE15:15,FREESHIP:0};let out=document.querySelector('[data-coupon-result]');if(coupons[code]!==undefined){out.innerHTML=code==='FREESHIP'?'Free shipping coupon applied in this demo.':`Coupon accepted: <strong>${coupons[code]}% off</strong> eligible items (demo preview).`;out.classList.add('extra-notice')}else{out.textContent='Invalid coupon code. Try WELCOME10, STYLE15 or FREESHIP.';out.classList.add('extra-notice')}}
 });
 document.addEventListener('click',e=>{let b=e.target.closest('[data-copy-coupon]');if(b){let code=b.dataset.copyCoupon;navigator.clipboard?.writeText(code).then(()=>toast(code+' copied')).catch(()=>toast('Coupon: '+code))}});
 document.addEventListener('DOMContentLoaded',()=>{renderCompare();renderReviews()});
})();
