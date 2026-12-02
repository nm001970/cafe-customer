/* Demo customer menu. Set API_BASE_URL when the ordering API is ready. */
const API_BASE_URL = "";
const products = [
  {id:'espresso',name:'اسپرسو',description:'قهوه خالص با کرمای غلیظ و عطر ماندگار',category:'coffee',price:80000,image:'assets/espresso.webp',tag:'کلاسیک'},
  {id:'latte',name:'لاته',description:'اسپرسو دوبل با شیر بخار داده‌شده و لاته آرت',category:'coffee',price:120000,image:'assets/latte.webp',tag:'محبوب'},
  {id:'americano',name:'آمریکانو',description:'اسپرسو و آب داغ؛ ساده، عمیق و متعادل',category:'coffee',price:95000,image:'assets/espresso.webp',tag:'پیشنهاد ما'},
  {id:'iced-latte',name:'آیس لاته',description:'ترکیب خنک اسپرسو، شیر و یخ',category:'cold',price:135000,image:'assets/iced-latte.webp',tag:'خنک و دلچسب'},
  {id:'matcha',name:'آیس ماچا',description:'ماچای ژاپنی با شیر و یخ؛ لطیف و متفاوت',category:'cold',price:145000,image:'assets/iced-matcha.webp',tag:'خاص'},
  {id:'cheesecake',name:'چیزکیک شکلاتی',description:'چیزکیک دست‌ساز با لایه شکلات تلخ',category:'dessert',price:160000,image:'assets/cheesecake.webp',tag:'تازه'},
  {id:'sandwich',name:'ساندویچ گریل مرغ',description:'مرغ گریل‌شده، پنیر، سبزیجات تازه و سس مخصوص',category:'food',price:195000,image:'assets/sandwich.webp',tag:'سیرکننده'},
  {id:'cappuccino',name:'کاپوچینو',description:'اسپرسو، شیر فوم‌دار و بافتی مخملی',category:'coffee',price:125000,image:'assets/latte.webp',tag:'پرفروش'}
];
const categoryNames = {all:'پیشنهادهای محبوب ما',coffee:'قهوه‌های گرم',cold:'نوشیدنی‌های سرد',dessert:'دسرهای روز',food:'غذا و میان‌وعده'};
const cart = new Map();
const $ = (selector) => document.querySelector(selector);
const money = (value) => `${new Intl.NumberFormat('fa-IR').format(value)} تومان`;
let activeCategory = 'all';
let toastTimer;

function renderProducts(){
  const query = $('#searchInput').value.trim().toLocaleLowerCase('fa');
  const filtered = products.filter(p => (activeCategory==='all' || p.category===activeCategory) && (!query || `${p.name} ${p.description}`.toLocaleLowerCase('fa').includes(query)));
  $('#productGrid').innerHTML = filtered.map(p => {
    const count = cart.get(p.id) || 0;
    return `<article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div>
      <div class="product-info"><h3>${p.name}</h3><p>${p.description}</p>
        <div class="product-bottom"><span class="price">${money(p.price).replace(' تومان','')}<small>تومان</small></span>
          ${count ? `<div class="quantity-control"><button type="button" data-action="minus" data-id="${p.id}" aria-label="کاهش تعداد">−</button><span>${count.toLocaleString('fa-IR')}</span><button type="button" data-action="plus" data-id="${p.id}" aria-label="افزایش تعداد">+</button></div>` : `<button class="add-button" type="button" data-action="plus" data-id="${p.id}" aria-label="افزودن ${p.name}">+</button>`}
        </div>
      </div>
    </article>`;
  }).join('');
  $('#emptyState').hidden = filtered.length !== 0;
  $('#resultLabel').textContent = categoryNames[activeCategory] || 'نتایج جست‌وجو';
}
function totals(){
  let count=0,sum=0;
  cart.forEach((qty,id)=>{const p=products.find(x=>x.id===id);if(p){count+=qty;sum+=qty*p.price;}});
  return {count,sum};
}
function updateCart(){
  const {count,sum}=totals();
  $('#headerCartCount').textContent=count.toLocaleString('fa-IR');
  $('#mobileCartCount').textContent=count.toLocaleString('fa-IR');
  $('#mobileCartTotal').textContent=money(sum);
  const rows=[...cart.entries()].filter(([,qty])=>qty>0);
  $('#cartItems').innerHTML=rows.map(([id,qty])=>{
    const p=products.find(x=>x.id===id);
    return `<div class="cart-row"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><small>${money(p.price)}</small><div class="quantity-control"><button type="button" data-action="minus" data-id="${id}">−</button><span>${qty.toLocaleString('fa-IR')}</span><button type="button" data-action="plus" data-id="${id}">+</button></div></div><span class="cart-row-price">${money(p.price*qty)}</span></div>`;
  }).join('');
  $('#cartEmpty').hidden=rows.length!==0;
  $('#cartSummary').hidden=rows.length===0;
  $('#subtotal').textContent=money(sum);$('#total').textContent=money(sum);$('#checkoutTotal').textContent=money(sum);
  $('#mobileCart').style.display=count ? '' : 'none';
}
function changeQty(id,delta){
  const next=(cart.get(id)||0)+delta;
  if(next<=0)cart.delete(id);else cart.set(id,next);
  renderProducts();updateCart();
}
function showToast(message){
  const node=$('#toast');node.textContent=message;node.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.classList.remove('show'),2300);
}
function openCart(){updateCart();$('#cartOverlay').hidden=false;document.body.style.overflow='hidden';}
function closeCart(){ $('#cartOverlay').hidden=true;document.body.style.overflow='';}
function closeCheckout(){ $('#checkoutOverlay').hidden=true;document.body.style.overflow='';}

$('#categories').addEventListener('click',e=>{
  const btn=e.target.closest('[data-category]');if(!btn)return;
  activeCategory=btn.dataset.category;
  document.querySelectorAll('.category').forEach(x=>x.classList.toggle('active',x===btn));
  renderProducts();
});
$('#searchInput').addEventListener('input',renderProducts);
document.addEventListener('click',e=>{
  const control=e.target.closest('[data-action]');if(!control)return;
  changeQty(control.dataset.id,control.dataset.action==='plus'?1:-1);
});
$('#headerCart').addEventListener('click',openCart);
$('#mobileCart').addEventListener('click',openCart);
$('#closeCart').addEventListener('click',closeCart);
$('#continueShopping').addEventListener('click',closeCart);
$('#cartOverlay').addEventListener('click',e=>{if(e.target===$('#cartOverlay'))closeCart();});
$('#goCheckout').addEventListener('click',()=>{
  const tableFromQr=new URLSearchParams(location.search).get('table')||'';
  if(tableFromQr)$('#tableNumber').value=tableFromQr;
  $('#checkoutOverlay').hidden=false;
});
$('#closeCheckout').addEventListener('click',closeCheckout);
$('#checkoutOverlay').addEventListener('click',e=>{if(e.target===$('#checkoutOverlay'))closeCheckout();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();closeCheckout();}});

$('#checkoutForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const {count,sum}=totals();if(!count){showToast('سبد سفارش خالی است.');return;}
  const order={tableNumber:$('#tableNumber').value.trim(),customerName:$('#customerName').value.trim(),note:$('#orderNote').value.trim(),items:[...cart.entries()].map(([id,quantity])=>({productId:id,quantity})),total:sum,createdAt:new Date().toISOString()};
  if(!order.tableNumber||!order.customerName){showToast('شماره میز و نام را وارد کنید.');return;}
  try{
    if(API_BASE_URL){
      const response=await fetch(`${API_BASE_URL}/api/orders`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(order)});
      if(!response.ok)throw new Error(`HTTP ${response.status}`);
    }else{
      const demoOrders=JSON.parse(localStorage.getItem('aroma_demo_orders')||'[]');
      demoOrders.push({...order,demo:true});localStorage.setItem('aroma_demo_orders',JSON.stringify(demoOrders));
    }
    cart.clear();renderProducts();updateCart();closeCart();closeCheckout();$('#checkoutForm').reset();
    showToast(API_BASE_URL?'سفارش با موفقیت ارسال شد.':'سفارش آزمایشی ثبت شد؛ هنوز به باریستا ارسال نشده است.');
  }catch(err){console.error(err);showToast('ارسال سفارش ناموفق بود؛ اتصال سرور را بررسی کنید.');}
});

const tableFromQr=new URLSearchParams(location.search).get('table');
if(tableFromQr)$('#tableNumber').value=tableFromQr;
renderProducts();updateCart();
