/* Demo customer menu. Set API_BASE_URL when the ordering API is ready. */
const API_BASE_URL = "";
const products = [
  {id:'espresso',name:'اسپرسو دبل',description:'اسپرسو دبل',category:'coffee',price:120000,image:'assets/espresso.webp',tag:'اسپرسو دبل'},
  {id:'latte',name:'لته',description:'لته',category:'coffee',price:290000,image:'assets/latte.webp',tag:'محبوب'},
  {id:'latte_makiato',name:'لته ماکیاتو',description:'لته ماکیاتو',category:'coffee',price:290000,image:'assets/makiato_latte.jpg',tag:'محبوب'},
  {id:'americano',name:'آمریکانو',description:'آمریکانو',category:'coffee',price:200000,image:'assets/americano-coffee.jpg',tag:'پیشنهاد ما'},
  {id:'cappuccino',name:'کاپوچینو',description:'کاپوچینو',category:'coffee',price:290000,image:'assets/cappuccino.jpg',tag:'پرفروش'},
  {id:'coffe-gold',name:'نسکافه گلد',description:'نسکافه گلد',category:'coffee',price:290000,image:'assets/Gold_Grown in.jpg.webp',tag:'خنک و دلچسب'},
  {id:'tea',name:'چای',description:'چای',category:'tea',price:60000,image:'assets/tea.jpg',tag:'خاص'},
  {id:'masala-tea',name:'چای ماسالا با شکر',description:'چای ماسالا با شکر',category:'tea',price:290000,image:'assets/Masala-Chai-.jpg',tag:'خاص'},
  {id:'without-masala-tea',name:'چای ماسالا بدون شکر',description:'چای ماسالا بدون شکر',category:'tea',price:290000,image:'assets/masala_wihte.jpg',tag:'خاص'},
  {id:'crack-tea',name:' چای کرک',description:'چای کرک',category:'tea',price:290000,image:'assets/creac.jpg',tag:'خاص'},
  {id:'latte-karamel-tea',name:'چای لته کارامل',description:'چای لته کارامل',category:'tea',price:290000,image:'assets/caramel_tea.jpg',tag:'خاص'},
  {id:'hot-choocklet',name:'هات چاکلت',description:'هات چاکلت',category:'coffee',price:290000,image:'assets/hot-choocklet.jpg',tag:'تازه'},
  {id:'muka',name:'موکا',description:'موکا',category:'coffee',price:290000,image:'assets/mocha.jpg',tag:'تازه'},
  {id:'makiato-karamel',name:'کارامل ماکیاتو',description:'کارامل ماکیاتو',category:'coffee',price:290000,image:'assets/salted-caramel-macchiato-6.webp',tag:'تازه'},
  {id:'coortado',name:'کورتادو',description:'کورتادو',category:'coffee',price:290000,image:'assets/cortado.jpg',tag:'تازه'},
  {id:'orange-whater',name:'آب پرتغال',description:'آب پرتغال',category:'freesh-whater',price:200000,image:'assets/orange_juice.jpg',tag:'تازه'},
  {id:'teramiso',name:'ترامیسو',description:'ترامیسو',category:'dessert',price:180000,image:'assets/tiramisu.jpg',tag:'تازه'},
  {id:'sandwich',name:'ساندویچ گریل مرغ',description:'مرغ گریل‌شده، پنیر، سبزیجات تازه و سس مخصوص',category:'food',price:195000,image:'assets/sandwich.webp',tag:'سیرکننده'},
  {id: 'coffee-100',name: 'اسپرسو',description: 'اسپرسو 100 روبستا',category: 'powder',price: 3300000,unitType: 'weight',image: 'assets/esperso100.jpg',tag: 'محصول ویژه'},
  {id: 'coffee-90/10',name: 'اسپرسو',description: 'اسپرسو 90/10',category: 'powder',price: 3300000,unitType: 'weight',image: 'assets/spoeso90.jpg',tag: 'محصول ویژه'},
  {id: 'coffee-80/20',name: 'اسپرسو',description: 'اسپرسو 80/20',category: 'powder',price: 3350000,unitType: 'weight',image: 'assets/spersp80.webp',tag: 'محصول ویژه'},
  {id: 'coffee-70/30',name: 'اسپرسو 70/30',description: 'اسپرسو 70/30',category: 'powder',price: 3400000,unitType: 'weight',image: 'assets/70.jpg',tag: 'محصول ویژه'},
  {id: 'coffee-60/40',name: 'اسپرسو 60/40',description: 'اسپرسو 60/40',category: 'powder',price: 3500000,unitType: 'weight',image: 'assets/60.jpg',tag: 'محصول ویژه'},
  {id: 'coffee-50/50',name: 'اسپرسو 50/50',description: 'اسپرسو 50/50',category: 'powder',price: 3600000,unitType: 'weight',image: 'assets/50.jpg',tag: 'محصول ویژه'},
  {id: 'coffee-gold',name: 'نسکافه گلد',description: 'نسکافه گلد',category: 'powder',price: 6800000,unitType: 'weight',image: 'assets/50.jpg',tag: 'محصول ویژه'},
  {id: 'coffee-granol',name: 'پودر گرانول',description: 'گرانول درجه یک',category: 'powder',price: 4600000,unitType: 'weight',image: 'assets/geranol.avif',tag: 'محصول ویژه'},
  {id: 'coffee-tork',name: 'قهوه ترک',description: 'قهوه ترک',category: 'powder',price: 4000000,unitType: 'weight',image: 'assets/torke.jpg',tag: 'محصول ویژه'},
  {id: 'coffee-lavaza',name: 'قهوه لاوازا',description: 'قهوه لاوازا',category: 'powder',price: 5100000,unitType: 'weight',image: 'assets/lavazza.jpg',tag: 'محصول ویژه'},
  {id: 'laate-tea',name: 'چای لته',description: 'چای لته',category: 'powder',price: 1950000,unitType: 'weight',image: 'assets/latte-tea.webp',tag: 'محصول ویژه'},
  {id: 'masala-tea',name: 'چای ماسالا',description: 'پودر کاکائو خالص',category: 'powder',price: 1950000,unitType: 'weight',image: 'assets/masalla-tea.jpg',tag: 'محصول ویژه'},
  {id: 'wihte-masala-tea',name: 'چای ماسالا رژیمی',description: 'پودر کاکائو خالص',category: 'powder',price: 2000000,unitType: 'weight',image: 'assets/white-massalla-tea.webp',tag: 'محصول ویژه'},
  {id: 'creac-tea',name: 'چای کرک',description: 'پودر کاکائو خالص',category: 'powder',price: 1950000,unitType: 'weight',image: 'assets/creac-tea.jpg',tag: 'محصول ویژه'},
  {id: 'copackino',name: 'کاپوچینو',description: 'کاپوچینو',category: 'powder',price: 2050000,unitType: 'weight',image: 'assets/capockino.webp',tag: 'محصول ویژه'},
  {id: 'cocoa',name: 'پودر کاکائو',description: 'پودر کاکائو خالص',category: 'powder',price: 4450000,unitType: 'weight',image: 'assets/cocoa.webp',tag: 'محصول ویژه'},
  {id: 'hot-cocoa',name: 'پودر هات چاکلت',description: 'پودر هات چاکلت خالص',category: 'powder',price: 2150000,unitType: 'weight',image: 'assets/hotcocoa.webp',tag: 'محصول ویژه'},
  {id: 'meet',name: 'پودر میت',description: 'پودر میت',category: 'powder',price: 2050000,unitType: 'weight',image: 'assets/meet.webp',tag: 'محصول ویژه'},
  {id: 'wihte-cocoa',name: 'پودر وایت چاکلت',description: 'پودر وایت چاکلت',category: 'powder',price: 1850000,unitType: 'weight',image: 'assets/white-cocoa.webp',tag: 'محصول ویژه'},
  {id: 'honey',name: 'عسل',description: 'عسل گون زرد',category: 'honey',price: 850000,unitType: 'weight',image: 'assets/honey-gavan.webp',tag: 'محصول ویژه'},
  {id: 'honey',name: 'عسل',description: 'عسل گون آویشن',category: 'honey',price: 890000,unitType: 'weight',image: 'assets/honey-avi.jpg',tag: 'محصول ویژه'},
  {id: 'honey',name: 'عسل',description: 'عسل چند گیاه',category: 'honey',price: 850000,unitType: 'weight',image: 'assets/honey-multi.webp',tag: 'محصول ویژه'},
  {id: 'honey',name: 'عسل',description: 'عسل گیشنیز تغذیه',category: 'honey',price: 880000,unitType: 'weight',image: 'assets/5254.jpg',tag: 'محصول ویژه'},
  {id: 'honey',name: 'عسل',description: 'عسل گیشنیز دیابتی',category: 'honey',price: 1450000,unitType: 'weight',image: 'assets/15464.jpg',tag: 'محصول ویژه'},

];
const categoryNames = {all:'پیشنهادهای محبوب ما',coffee:'قهوه‌های گرم',cold:'نوشیدنی‌های سرد',dessert:'دسرهای روز',food:'غذا و میان‌وعده',powder: 'محصولات وزنی',honey: 'محصولات عسل'};
const cart = new Map();
const $ = (selector) => document.querySelector(selector);
const money = (value) => `${new Intl.NumberFormat('fa-IR').format(value)} تومان`;
let activeCategory = 'all';
let toastTimer;

function renderProducts() {
  const query = $('#searchInput').value.trim().toLocaleLowerCase('fa');

  const filtered = products.filter(p =>
    (activeCategory === 'all' || p.category === activeCategory) &&
    (!query || `${p.name} ${p.description}`.toLocaleLowerCase('fa').includes(query))
  );

  $('#productGrid').innerHTML = filtered.map(p => {
    const item = cart.get(p.id);
    const isWeight = p.unitType === 'weight';

    if (isWeight) {
      return `
        <article class="product-card">
          <div class="product-image">
            <img src="${p.image}" alt="${p.name}" loading="lazy">
            <span class="product-tag">${p.tag}</span>
          </div>

          <div class="product-info">
            <h3>${p.name}</h3>
            <p>${p.description}</p>

            <div class="product-bottom">
              <span class="price">
                ${money(p.price).replace(' تومان', '')}
                <small>تومان / کیلوگرم</small>
              </span>

              <button
                class="product-weight-button"
                type="button"
                data-action="weight"
                data-id="${p.id}"
              >
                ${item ? 'ویرایش سفارش' : 'سفارش'}
              </button>
            </div>

            ${item ? `
              <span class="cart-weight-info">
                ${item.weightGrams.toLocaleString('fa-IR')} گرم در سبد خرید
              </span>
            ` : ''}
          </div>
        </article>
      `;
    }

    const count = item?.quantity || 0;

    return `
      <article class="product-card">
        <div class="product-image">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          <span class="product-tag">${p.tag}</span>
        </div>

        <div class="product-info">
          <h3>${p.name}</h3>
          <p>${p.description}</p>

          <div class="product-bottom">
            <span class="price">
              ${money(p.price).replace(' تومان', '')}
              <small>تومان</small>
            </span>

            ${count ? `
              <div class="quantity-control">
                <button type="button" data-action="minus" data-id="${p.id}">−</button>
                <span>${count.toLocaleString('fa-IR')}</span>
                <button type="button" data-action="plus" data-id="${p.id}">+</button>
              </div>
            ` : `
              <button
                class="add-button"
                type="button"
                data-action="plus"
                data-id="${p.id}"
              >+</button>
            `}
          </div>
        </div>
      </article>
    `;
  }).join('');

  $('#emptyState').hidden = filtered.length !== 0;

  $('#resultLabel').textContent =
    categoryNames[activeCategory] || 'نتایج جست‌وجو';
}

function getItemPrice(product, item) {
  if (product.unitType === 'weight') {
    return Math.round(
      (product.price * item.weightGrams) / 1000
    );
  }

  return product.price * item.quantity;
}

function totals() {
  let count = 0;
  let sum = 0;

  cart.forEach((item, id) => {
    const product = products.find(p => p.id === id);

    if (!product) return;

    // تعداد محصولات عادی یا تعداد اقلام وزنی
    count += product.unitType === 'weight'
      ? 1
      : item.quantity;

    // محاسبه قیمت واقعی هر محصول
    sum += getItemPrice(product, item);
  });

  return { count, sum };
}

function updateCart() {
  const { count, sum } = totals();

  $('#headerCartCount').textContent = count.toLocaleString('fa-IR');
  $('#mobileCartCount').textContent = count.toLocaleString('fa-IR');
  $('#mobileCartTotal').textContent = money(sum);

  const rows = [...cart.entries()].filter(([, item]) =>
    item.quantity > 0
  );

  $('#cartItems').innerHTML = rows.map(([id, item]) => {
    const p = products.find(x => x.id === id);
    if (!p) return '';

    const isWeight = p.unitType === 'weight';
    const itemTotal = getItemPrice(p, item);

    return `
      <div class="cart-row">

        <img src="${p.image}" alt="${p.name}">

        <div>
          <strong>${p.name}</strong>

          ${isWeight ? `
            <small class="cart-weight-info">
              ${item.weightGrams.toLocaleString('fa-IR')} گرم
            </small>

            <button
              type="button"
              class="cart-edit-weight"
              data-action="edit-weight"
              data-id="${id}"
            >
              تغییر وزن
            </button>
          ` : `
            <small>${money(p.price)}</small>

            <div class="quantity-control">
              <button
                type="button"
                data-action="minus"
                data-id="${id}"
              >−</button>

              <span>${item.quantity.toLocaleString('fa-IR')}</span>

              <button
                type="button"
                data-action="plus"
                data-id="${id}"
              >+</button>
            </div>
          `}
        </div>

        <span class="cart-row-price">
          ${money(itemTotal)}
        </span>

      </div>
    `;
  }).join('');

  $('#cartEmpty').hidden = rows.length !== 0;
  $('#cartSummary').hidden = rows.length === 0;

  $('#subtotal').textContent = money(sum);
  $('#total').textContent = money(sum);
  $('#checkoutTotal').textContent = money(sum);

  $('#mobileCart').style.display = count ? '' : 'none';
}
function changeQty(id, delta) {
  const product = products.find(p => p.id === id);
  if (!product || product.unitType === 'weight') return;

  const current = cart.get(id)?.quantity || 0;
  const next = current + delta;

  if (next <= 0) {
    cart.delete(id);
  } else {
    cart.set(id, {
      quantity: next,
      weightGrams: 0
    });
  }

  renderProducts();
  updateCart();
}

let activeWeightProductId = null;

function openWeightModal(id) {
  const product = products.find(p => p.id === id);

  if (!product || product.unitType !== 'weight') return;

  activeWeightProductId = id;

  const existingItem = cart.get(id);

  $('#weightProductName').textContent = product.name;
  $('#weightKgPrice').textContent = money(product.price);

  $('#weightInput').value = existingItem
    ? existingItem.weightGrams
    : '';

  $('#weightError').hidden = true;

  updateWeightPreview();

  $('#weightOverlay').hidden = false;
  document.body.style.overflow = 'hidden';

  $('#weightInput').focus();
}

function closeWeightModal() {
  $('#weightOverlay').hidden = true;
  activeWeightProductId = null;

  document.body.style.overflow =
    $('#cartOverlay').hidden ? '' : 'hidden';
}

function updateWeightPreview() {
  const product = products.find(
    p => p.id === activeWeightProductId
  );

  if (!product) return;

  const weight = Number($('#weightInput').value);

  const validWeight =
    Number.isInteger(weight) && weight >= 1;

  $('#weightError').hidden =
    !$('#weightInput').value || validWeight;

  const price = validWeight
    ? Math.round(product.price * weight / 1000)
    : 0;

  $('#weightFinalPrice').textContent = money(price);
}

function confirmWeight() {
  const product = products.find(
    p => p.id === activeWeightProductId
  );

  if (!product) return;

  const weight = Number($('#weightInput').value);

  if (!Number.isInteger(weight) || weight < 1) {
    $('#weightError').hidden = false;
    $('#weightInput').focus();
    return;
  }

  cart.set(product.id, {
    quantity: 1,
    weightGrams: weight
  });

  closeWeightModal();

  renderProducts();
  updateCart();

  showToast('محصول وزنی به سبد خرید اضافه شد.');
}

$('#weightInput').addEventListener(
  'input',
  updateWeightPreview
);

$('#confirmWeight').addEventListener(
  'click',
  confirmWeight
);

$('#closeWeight').addEventListener(
  'click',
  closeWeightModal
);

$('#weightOverlay').addEventListener('click', e => {
  if (e.target === $('#weightOverlay')) {
    closeWeightModal();
  }
});

document.querySelectorAll('.weight-presets button')
  .forEach(button => {
    button.addEventListener('click', () => {
      $('#weightInput').value = button.dataset.weight;
      updateWeightPreview();
    });
  });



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
document.addEventListener('click', e => {
  const control = e.target.closest('[data-action]');
  if (!control) return;

  const id = control.dataset.id;
  const action = control.dataset.action;

  if (action === 'plus') {
    changeQty(id, 1);
  }

  else if (action === 'minus') {
    changeQty(id, -1);
  }

  else if (action === 'weight' || action === 'edit-weight') {
    openWeightModal(id);
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeWeightModal();
    closeCart();
    closeCheckout();
  }
});

$('#checkoutForm').addEventListener('submit', async e => {
  e.preventDefault();

  const { count, sum } = totals();

  if (!count) {
    showToast('سبد سفارش خالی است.');
    return;
  }

  const order = {
    tableNumber: $('#tableNumber').value.trim(),
    customerName: $('#customerName').value.trim(),
    note: $('#orderNote').value.trim(),

    items: [...cart.entries()].map(([id, item]) => {
      const product = products.find(p => p.id === id);

      if (product.unitType === 'weight') {
        return {
          productId: id,
          unitType: 'weight',
          quantity: 1,
          weightGrams: item.weightGrams,
          unitPricePerKg: product.price,
          lineTotal: getItemPrice(product, item)
        };
      }

      return {
        productId: id,
        unitType: 'piece',
        quantity: item.quantity,
        lineTotal: getItemPrice(product, item)
      };
    }),

    total: sum,
    createdAt: new Date().toISOString()
  };

  if (!order.tableNumber || !order.customerName) {
    showToast('شماره میز و نام را وارد کنید.');
    return;
  }

  try {
    if (API_BASE_URL) {
      const response = await fetch(
        `${API_BASE_URL}/api/orders`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(order)
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

    } else {
      const demoOrders = JSON.parse(
        localStorage.getItem('aroma_demo_orders') || '[]'
      );

      demoOrders.push({
        ...order,
        demo: true
      });

      localStorage.setItem(
        'aroma_demo_orders',
        JSON.stringify(demoOrders)
      );
    }

    cart.clear();

    renderProducts();
    updateCart();

    closeCart();
    closeCheckout();

    $('#checkoutForm').reset();

    showToast(
      API_BASE_URL
        ? 'سفارش با موفقیت ارسال شد.'
        : 'سفارش آزمایشی ثبت شد؛ هنوز به باریستا ارسال نشده است.'
    );

  } catch (err) {
    console.error(err);
    showToast('ارسال سفارش ناموفق بود؛ اتصال سرور را بررسی کنید.');
  }
});


const tableFromQr=new URLSearchParams(location.search).get('table');
if(tableFromQr)$('#tableNumber').value=tableFromQr;
renderProducts();updateCart();
