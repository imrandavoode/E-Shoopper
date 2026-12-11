
/* Front-end demonstration layer only. Data is stored in localStorage; replace with API calls later. */
(()=>{
 const key='eshopper_demo_v1';
 const products=[
  {id:1,name:'Hoodie / Blue',price:42,image:'https://i.postimg.cc/FHrrbY93/slide-2.png',category:'Hoodies',stock:12},
  {id:2,name:'Warm Jacket',price:68,image:'https://i.postimg.cc/MTF55f2T/slide-3.png',category:'Jackets',stock:8},
  {id:3,name:'Classic Sweatshirt',price:36,image:'https://i.postimg.cc/jjk3gFyt/slide-1.png',category:'Sweatshirts',stock:16},
  {id:4,name:'Streetwear Tee',price:25,image:'https://i.postimg.cc/2SNPfMqw/new-1.png',category:'T-Shirts',stock:20}
 ];
 const read=()=>JSON.parse(localStorage.getItem(key)||'{}');
 const save=s=>localStorage.setItem(key,JSON.stringify(s));
 const state=()=>{
  const s=Object.assign({cart:[],wishlist:[],orders:[],profile:{name:'',email:'',phone:'',address:''},users:[],adminProducts:products},read());
  // The original product-details/cart pages save items under localStorage key "cart".
  // Import those lines into the demo store so checkout and My Orders use the same items.
  let legacy=[];
  try{legacy=JSON.parse(localStorage.getItem('cart')||'[]')||[]}catch(_e){legacy=[]}
  if(legacy.length && !s.cart.length){
   s.cart=legacy.map((item,index)=>({
    id:10000+index,
    name:item.name||'Shopping item',
    price:Number(item.price)||0,
    image:item.image||'',
    category:item.category||'Fashion',
    stock:99,
    size:item.size||'Standard',
    qty:Math.max(1,Number(item.quantity)||1)
   }));
   save(s);
  }
  return s;
 };
 const money=n=>'$'+Number(n||0).toFixed(2);
 const getProduct=id=>state().adminProducts.find(p=>p.id===Number(id))||products.find(p=>p.id===Number(id));
 const toast=msg=>{let t=document.querySelector('.ext-toast');if(!t){t=document.createElement('div');t.className='ext-toast';document.body.append(t)}t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2300)};
 const cartTotal=s=>s.cart.reduce((a,x)=>a+x.price*x.qty,0);
 const cartCount=s=>s.cart.reduce((a,x)=>a+x.qty,0);
 const set=(name,value)=>{const s=state();s[name]=value;save(s)};
 window.EShopper={state,save,set,products,money,toast,addToCart(id,qty=1){let s=state(),p=getProduct(id);if(!p)return;let line=s.cart.find(x=>x.id===p.id);if(line)line.qty=Math.min(p.stock,line.qty+Number(qty));else s.cart.push({...p,qty:Math.min(p.stock,Number(qty))});save(s);toast('Added to your bag')},toggleWishlist(id){let s=state(),n=Number(id);s.wishlist=s.wishlist.includes(n)?s.wishlist.filter(x=>x!==n):[...s.wishlist,n];save(s);toast('Wishlist updated')},checkout(form){let s=state();if(!s.cart.length){toast('Your bag is empty. Please add a product first.');return}const data=Object.fromEntries(new FormData(form));if(!data.fullname||!data.email||!data.address||!data.city||!data.postcode){toast('Please complete all delivery fields');return}let order={id:'ES'+Date.now().toString().slice(-7),date:new Date().toLocaleDateString(),items:s.cart,total:cartTotal(s),status:'pending',customer:data.fullname,email:data.email,payment:data.payment||'Cash on Delivery',address:[data.address,data.city,data.postcode].join(', ')};s.orders.unshift(order);s.profile={...s.profile,name:data.fullname,email:data.email,phone:data.phone||'',address:order.address};s.cart=[];save(s);localStorage.removeItem('cart');location.href='orders.html?placed='+order.id},renderCart(){let s=state(),host=document.querySelector('[data-cart-list]');if(!host)return;host.innerHTML=s.cart.length?s.cart.map(x=>`<div class="ext-row"><div class="ext-product"><img src="${x.image}" alt="${x.name}"><div><h3>${x.name}</h3><span class="ext-muted">${money(x.price)} each</span></div></div><div class="ext-actions"><input aria-label="Quantity" type="number" min="1" max="${x.stock}" value="${x.qty}" data-qty="${x.id}" style="width:70px;padding:.5rem;border:1px solid #ddd;border-radius:.4rem"><button class="ext-btn danger" data-remove="${x.id}">Remove</button></div><strong>${money(x.price*x.qty)}</strong></div>`).join(''):'<div class="ext-empty"><i class="ri-shopping-bag-3-line"></i><h3>Your bag is empty</h3><p>Discover something you love.</p><a class="ext-btn" href="shop.html">Explore shop</a></div>';let total=document.querySelector('[data-cart-total]');if(total)total.textContent=money(cartTotal(s));let count=document.querySelector('[data-cart-count]');if(count)count.textContent=cartCount(s)},renderWishlist(){let host=document.querySelector('[data-wishlist]');if(!host)return;let s=state(),items=s.wishlist.map(getProduct).filter(Boolean);host.innerHTML=items.length?items.map(p=>`<div class="ext-row"><div class="ext-product"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><span>${money(p.price)}</span></div></div><div class="ext-actions"><button class="ext-btn" data-wish-add="${p.id}">Add to bag</button><button class="ext-btn light" data-wish-remove="${p.id}">Remove</button></div></div>`).join(''):'<div class="ext-empty"><i class="ri-heart-line"></i><h3>Your wishlist is waiting</h3><p>Save your favourite pieces here.</p><a class="ext-btn" href="shop.html">Browse products</a></div>'},renderOrders(){let host=document.querySelector('[data-orders]');if(!host)return;let s=state();host.innerHTML=s.orders.length?s.orders.map(o=>`<div class="ext-panel"><div class="ext-row"><div><strong>Order #${o.id}</strong><p class="ext-muted">${o.date} · ${o.items.length} item(s)</p></div><span class="ext-badge ${o.status==='delivered'?'success':'info'}">${o.status}</span></div><div class="ext-row"><span>${o.items.map(i=>i.name+' × '+i.qty).join(', ')}</span><strong>${money(o.total)}</strong></div><p class="ext-muted">Delivery: ${o.address}</p>${o.status==='pending'?`<button class="ext-btn light" data-cancel-order="${o.id}">Cancel order</button>`:''}</div>`).join(''):'<div class="ext-empty"><i class="ri-file-list-3-line"></i><h3>No orders yet</h3><p>Your placed orders will appear here.</p><a class="ext-btn" href="shop.html">Start shopping</a></div>'},
 };
 document.addEventListener('click',e=>{let t=e.target.closest('[data-remove],[data-wish-add],[data-wish-remove],[data-cancel-order],[data-add-product],[data-wishlist-toggle]');if(!t)return;let s=state();if(t.dataset.remove){s.cart=s.cart.filter(x=>x.id!==Number(t.dataset.remove));save(s);EShopper.renderCart()}if(t.dataset.wishAdd){EShopper.addToCart(t.dataset.wishAdd)}if(t.dataset.wishRemove){s.wishlist=s.wishlist.filter(x=>x!==Number(t.dataset.wishRemove));save(s);EShopper.renderWishlist()}if(t.dataset.cancelOrder){let o=s.orders.find(x=>x.id===t.dataset.cancelOrder);if(o&&o.status==='pending')o.status='cancelled';save(s);EShopper.renderOrders();toast('Order cancelled')}if(t.dataset.addProduct)EShopper.addToCart(t.dataset.addProduct);if(t.dataset.wishlistToggle)EShopper.toggleWishlist(t.dataset.wishlistToggle)});
 document.addEventListener('change',e=>{if(e.target.matches('[data-qty]')){let s=state(),line=s.cart.find(x=>x.id===Number(e.target.dataset.qty));if(line){line.qty=Math.max(1,Math.min(line.stock,Number(e.target.value)||1));save(s);EShopper.renderCart()}}});
 document.addEventListener('submit',e=>{if(e.target.matches('[data-checkout-form]')){e.preventDefault();EShopper.checkout(e.target)}if(e.target.matches('[data-profile-form]')){e.preventDefault();let s=state(),d=Object.fromEntries(new FormData(e.target));s.profile={...s.profile,...d};save(s);toast('Profile saved on this device')}if(e.target.matches('[data-auth-form]')){e.preventDefault();let d=Object.fromEntries(new FormData(e.target));let s=state();if(e.target.dataset.mode==='register'){if(d.password!==d.confirm){toast('Passwords do not match');return}s.users.push({name:d.name,email:d.email});s.profile.name=d.name;s.profile.email=d.email;save(s);toast('Demo account created')}else{let user=s.users.find(x=>x.email===d.email);if(!user){toast('No demo account found. Register first.');return}s.profile.name=user.name;s.profile.email=user.email;save(s);toast('Signed in for this demo')}setTimeout(()=>location.href='profile.html',500)}});
 document.addEventListener('DOMContentLoaded',()=>{EShopper.renderCart();EShopper.renderWishlist();EShopper.renderOrders();let s=state(),p=s.profile;document.querySelectorAll('[data-profile-name]').forEach(x=>x.textContent=p.name||'Guest');document.querySelectorAll('[data-profile-email]').forEach(x=>x.textContent=p.email||'Not signed in');document.querySelectorAll('[name="fullname"]').forEach(x=>x.value=p.name||'');document.querySelectorAll('[name="email"]').forEach(x=>x.value=p.email||'');document.querySelectorAll('[name="phone"]').forEach(x=>x.value=p.phone||'');if(location.search.includes('placed='))toast('Order placed successfully!')});
})();
