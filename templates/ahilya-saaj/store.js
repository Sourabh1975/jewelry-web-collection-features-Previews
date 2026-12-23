const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const panel=$('#panel'), search=$('#inline-search'), bar=$('#expandable-search')
const state=JSON.parse(localStorage.getItem('ahilya-v1')||'{"bag":{},"wish":[],"orders":[],"lang":"en"}')
const money=n=>'₹'+n.toLocaleString('en-IN'), product=id=>PRODUCTS.find(p=>p.id===+id)
const save=()=>localStorage.setItem('ahilya-v1',JSON.stringify(state))
const occasions=p=>[p.occasion,...([2,3,4,6,9].includes(p.id)?['Party']:[]),...([3,5,8].includes(p.id)?['Office Wear']:[])]
const matches=(p,q)=>q.split(/\s+/).every(w=>[p.name,p.type,p.category,...occasions(p),p.occasion==='Wedding'?'bridal':''].join(' ').toLowerCase().includes(w.replace(/s$/,'')))
let page=0
function paginate(list){
 const nav=$('[aria-label="Pagination"]'), total=Math.ceil(list.length/6)
 nav.hidden=total<2
 nav.innerHTML='<button '+(!page?'disabled':'')+'>Previous</button><span>Page '+(page+1)+' of '+total+'</span><button '+(page+1>=total?'disabled':'')+'>Next</button>'
 nav.onclick=e=>{
  if(e.target.tagName!=='BUTTON')return
  page+=e.target.textContent==='Next'?1:-1
  renderProducts(list);sync();$('#product-grid').scrollIntoView()
 }
}
function translate(lang){
 state.lang=lang;save();document.documentElement.lang=lang
 const words={
 'New Arrivals':['नए डिज़ाइन','नवीन दागिने'],'Jewellery':['आभूषण','दागिने'],'Collections':['संग्रह','संग्रह'],'Shop by Occasion':['अवसर के अनुसार','प्रसंगानुसार खरेदी'],'Offers':['ऑफर','ऑफर'],'Try On':['आज़माएं','घालून पहा'],'Visit Store':['स्टोर पर जाएं','दुकानाला भेट द्या'],'Shop Collection':['खरीदें','खरेदी करा'],'Try Jewellery On':['आभूषण आज़माएं','दागिने घालून पहा'],'Add to Bag':['बैग में डालें','बॅगमध्ये ठेवा'],'Shop':['खरीदें','खरेदी'],'Home':['होम','मुख्यपृष्ठ'],'Wishlist':['पसंदीदा','आवडते'],'Account':['खाता','खाते'],'All Jewellery':['सभी आभूषण','सर्व दागिने'],'Filters':['फ़िल्टर','फिल्टर'],'Clear All':['सब हटाएं','सर्व हटवा'],'Bestsellers':['लोकप्रिय','लोकप्रिय'],'Shop by Category':['श्रेणी चुनें','प्रकारानुसार खरेदी']}
 for(const el of all('header a,main h1,main h2,main span, main button,nav a span')){
  if(el.children.length)continue
  const key=el.dataset.original||el.textContent.trim()
  if(Object.hasOwn(words,key)){el.dataset.original=key;el.textContent=lang==='en'?key:words[key][lang==='hi'?0:1]}
 }
}
function sync(){
 $('#bag-count').textContent=Object.values(state.bag).reduce((a,b)=>a+b,0)
 $('#wishlist-count').textContent=state.wish.length
 all('article').forEach(card=>{
  const p=PRODUCTS.find(p=>p.name===card.querySelector('h3')?.textContent.trim())
  if(!p)return
  const btn=card.querySelector('[onclick^="toggleWishlist"]')
  const liked=state.wish.includes(p.id)
  btn.setAttribute('aria-pressed',liked)
  btn.setAttribute('aria-label',(liked?'Remove from wishlist ':'Add to wishlist ')+p.name)
  btn.querySelector('span').style.fontVariationSettings='"FILL" '+Number(liked)
  card.querySelector('h3').innerHTML='<a href="#product/'+p.id+'">'+p.name+'</a>'
  card.querySelector('img').onclick=()=>{location.hash='#product/'+p.id}
  const link=card.querySelector('a[href$="try-on"]')
  if(link)link.onclick=e=>{e.preventDefault();studio(p.id)}
 })
 translate(state.lang);save()
}
const pdpState={qty:1,finish:'22K Antique Matte',size:null,tab:'specs',thumbIdx:0,zoomed:false,pin:'411004'}
function pdpSizesFor(p){
 if(p.category==='Rings')return['US 6 (16.5mm)','US 7 (17.3mm)','US 8 (18.1mm)','Adjustable']
 if(p.category==='Bangles')return['2.4 (Small)','2.6 (Medium)','2.8 (Large)']
 if(p.category==='Necklaces')return['16" Choker + Dori','18" Princess + Dori']
 return['Standard Comfort Fit']
}
function openProductPage(id){
 const p=product(id)||PRODUCTS[0]
 const sizes=pdpSizesFor(p)
 if(!sizes.includes(pdpState.size))pdpState.size=sizes[0]
 const thumbs=[
  {src:p.img,label:'Studio'},
  {src:'assets/hero.webp',label:'Styled Look'},
  {src:p.img,label:'Close-Up'},
  {src:'assets/4.webp',label:'Bridal Edit'}
 ]
 const activeThumb=thumbs[pdpState.thumbIdx]||thumbs[0]
 const related=PRODUCTS.filter(x=>x.id!==p.id).slice(0,4)
 const tabHtml={
  specs:`<div class="pdp-spec-table"><div><strong>Craft Finish</strong><br>${pdpState.finish}</div><div><strong>Base Metal</strong><br>Skin-safe Jeweller's Brass</div><div><strong>Selected Fit</strong><br>${pdpState.size}</div><div><strong>SKU</strong><br>AS-${100+p.id}-${p.category.slice(0,2).toUpperCase()}</div></div>`,
  care:`Keep jewellery dry. Apply perfume &amp; hairspray first, wipe gently with a soft muslin cloth after wear, and store separately in the velvet Ahilya keepsake box.`,
  shipping:`Complimentary pan-India insured delivery above ₹999. Dispatched within 24–48 hours from our Pune flagship with 7-day easy exchange.`
 }[pdpState.tab]
 const liked=state.wish.includes(p.id)
 $('#product-page').innerHTML=`
  <div class="pdp-wrap">
   <nav class="pdp-crumb" aria-label="Breadcrumb">
    <a href="#top">Home</a><span>/</span>
    <a href="#shop">All Jewellery</a><span>/</span>
    <a href="#shop/${encodeURIComponent(p.category)}">${p.category}</a><span>/</span>
    <span>${p.name}</span>
   </nav>
   <div class="pdp-grid">
    <div class="pdp-gallery">
     <div id="pdp-zoom-box" class="pdp-main-frame ${pdpState.zoomed?'is-zoomed':''}" onclick="pdpState.zoomed=!pdpState.zoomed;openProductPage(${p.id})">
      <img src="${activeThumb.src}" alt="${p.name} — ${activeThumb.label}">
      <span class="pdp-badge">${p.fewLeft?'Only Few Left':p.discount}</span>
     </div>
     <div class="pdp-thumbs">
      ${thumbs.map((t,i)=>`<button type="button" class="pdp-thumb ${i===pdpState.thumbIdx?'is-active':''}" onclick="pdpState.thumbIdx=${i};pdpState.zoomed=false;openProductPage(${p.id})"><img src="${t.src}" alt="${t.label}"><span>${t.label}</span></button>`).join('')}
     </div>
    </div>
    <div class="pdp-info">
     <div class="pdp-cat-row">
      <span class="pdp-cat">${p.category} · ${p.type} · ${p.occasion}</span>
      <span class="pdp-rating">★ ${p.rating} (${p.reviews} verified reviews)</span>
     </div>
     <h1 class="pdp-title">${p.name}</h1>
     <div class="pdp-price-row">
      <span class="pdp-price">${money(p.price)}</span>
      <span class="pdp-mrp">${money(p.oldPrice)}</span>
      <span class="pdp-save">${p.discount}</span>
     </div>
     <p class="pdp-tax-note">Inclusive of GST · Code <strong>SAAJ15</strong> saves 15% on Festive sets · Click image to zoom</p>
     <p class="pdp-desc">Handcrafted in our Pune heritage atelier featuring multi-layer ${p.type.toLowerCase()} artistry, skin-safe comfort finish, and heirloom velvet box presentation for weddings and celebrations.</p>

     <div class="pdp-block">
      <span class="pdp-label">Finish / Plating: ${pdpState.finish}</span>
      <div class="pdp-pills">
       ${[['22K Antique Matte','#cfa352'],['Champagne Gold','#e6c785'],['Rose Gold Polish','#dca495']].map(([f,hex])=>`<button type="button" class="pdp-pill-btn ${pdpState.finish===f?'is-active':''}" onclick="pdpState.finish='${f}';openProductPage(${p.id})"><span class="pdp-dot" style="background:${hex}"></span>${f}</button>`).join('')}
      </div>
     </div>

     <div class="pdp-block">
      <span class="pdp-label">Size / Fit</span>
      <div class="pdp-pills">
       ${sizes.map(s=>`<button type="button" class="pdp-pill-btn ${pdpState.size===s?'is-active':''}" onclick="pdpState.size='${s}';openProductPage(${p.id})">${s}</button>`).join('')}
      </div>
     </div>

     <div class="pdp-actions">
      <div class="pdp-qty">
       <button type="button" aria-label="Decrease quantity" onclick="pdpState.qty=Math.max(1,pdpState.qty-1);openProductPage(${p.id})">−</button>
       <span>${pdpState.qty}</span>
       <button type="button" aria-label="Increase quantity" onclick="pdpState.qty+=1;openProductPage(${p.id})">+</button>
      </div>
      <button type="button" class="pdp-btn-primary" onclick="state.bag[${p.id}]=(state.bag[${p.id}]||0)+pdpState.qty;sync();showToast('${p.name} ('+pdpState.qty+') added to bag')">Add to Bag</button>
      <button type="button" class="pdp-btn-gold" onclick="state.bag[${p.id}]=(state.bag[${p.id}]||0)+pdpState.qty;sync();bag()">Buy Now</button>
      <button type="button" class="pdp-btn-outline" onclick="studio(${p.id})">Try On</button>
      <button type="button" class="pdp-btn-outline" onclick="toggleWishlist(this,'${p.name}');openProductPage(${p.id})">${liked?'♥ Saved':'♡ Wishlist'}</button>
     </div>

     <div class="pdp-pin-box">
      <span class="pdp-label" style="margin-bottom:4px">Delivery &amp; Boutique Pickup Check</span>
      <div class="pdp-pin-row">
       <input id="pdp-pin-in" type="text" maxlength="6" value="${pdpState.pin}" placeholder="Enter 6-digit PIN code">
       <button type="button" onclick="pdpState.pin=document.getElementById('pdp-pin-in').value.trim()||'411004';openProductPage(${p.id})">Check</button>
      </div>
      <p class="pdp-pin-msg">✓ Free insured delivery to PIN ${pdpState.pin} in 2–4 business days · Pune boutique pickup available</p>
     </div>

     <div class="pdp-block">
      <div class="pdp-tabs-nav">
       ${[['specs','Specifications'],['care','Jewellery Care'],['shipping','Shipping &amp; Exchange']].map(([k,lbl])=>`<button type="button" class="pdp-tab-btn ${pdpState.tab===k?'is-active':''}" onclick="pdpState.tab='${k}';openProductPage(${p.id})">${lbl}</button>`).join('')}
      </div>
      <div class="pdp-tab-panel">${tabHtml}</div>
     </div>
    </div>
   </div>

   <section class="pdp-related">
    <h2>Pair It With · Related Jewellery</h2>
    <div class="pdp-related-grid">
     ${related.map(r=>`<a class="pdp-rel-card" href="#product/${r.id}"><img src="${r.img}" alt="${r.name}"><div class="pdp-rel-body"><span style="font-size:11px;color:#803545;text-transform:uppercase;letter-spacing:.08em">${r.category}</span><h3>${r.name}</h3><p>${money(r.price)}</p></div></a>`).join('')}
    </div>
   </section>
  </div>`
}
function route(){
 panel.close()
 const [target,filter]=location.hash.slice(1).split('/')
 const shop=target==='shop', prod=target==='product'
 $('#shop').hidden=!shop;$('#product-page').hidden=!prod;$('#top').hidden=shop||prod
 bar.hidden=true
 if(prod){
  pdpState.qty=1;pdpState.thumbIdx=0;pdpState.zoomed=false
  openProductPage(Number(filter)||1)
 }
 if(shop){
  resetAllFilters()
  const val=decodeURIComponent(filter||'')
  const option=all('.occasion-filter').find(el=>el.value===val)
  const tab=all('.cat-tab').find(el=>el.textContent.trim()===val)
  if(option){option.checked=true;applyFilters()}
  if(tab)selectCategoryTab(val,tab)
 }
 if(shop||prod||!target||target==='top')requestAnimationFrame(()=>window.scrollTo(0,0))
 else document.getElementById(target)?.scrollIntoView()
}
window.onhashchange=route
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.defaultPrevented)return
 const fn=({bag,wishlist,account,care:()=>info('Jewellery Care','Keep jewellery dry. Apply perfume before wearing it, wipe gently with a soft cloth and store each piece separately.'),shipping:()=>info('Shipping & Returns','Free shipping above ₹999. Confirm delivery charges, delivery dates and return eligibility with the boutique before ordering.')})[a.hash.slice(1)]
 if(fn){e.preventDefault();fn();return}
 panel.close()
 if(a.hash===location.hash){e.preventDefault();route()}
})
function toggleSearchBar(){
 bar.hidden=!bar.hidden
 if(!bar.hidden)search.focus()
 else {search.value='';applyFilters()}
}
search.oninput=()=>{
 if($('#shop').hidden){
  history.pushState(null,'','#shop')
  $('#top').hidden=true;$('#product-page').hidden=true;$('#shop').hidden=false
  const q=search.value;resetAllFilters();search.value=q
 }
 window.scrollTo(0,0);applyFilters()
}
search.onkeydown=e=>{if(e.key==='Escape')toggleSearchBar();if(e.key==='Enter')search.blur()}
function modal(title,content){
 panel.innerHTML='<button id="dismiss" aria-label="Close" onclick="panel.close()">×</button><h2 id="heading"></h2>'+content
 $('#heading').textContent=title
 panel.setAttribute('aria-labelledby','heading')
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
}
panel.onclick=e=>{if(e.target!==panel)return;const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}
function openMobileFilterDrawer(){
 const aside=$('aside'), slot=document.createComment('filters')
 aside.before(slot)
 modal('Filter Jewellery','<div id="mobileFilters"></div><button class="primary" onclick="panel.close()">Show results</button>')
 $('#mobileFilters').append(aside)
 panel.addEventListener('close',()=>slot.replaceWith(aside),{once:true})
}
const wa=msg=>'<a class="primary" target="_blank" rel="noopener" href="https://wa.me/912025530199?text='+encodeURIComponent(msg)+'">Open WhatsApp draft</a>'
function info(title,content){modal(title,'<p>'+content+'</p>'+wa('Hello, I have a question about '+title))}
function addToBag(name){
 const p=PRODUCTS.find(p=>p.name===name)
 state.bag[p.id]=(state.bag[p.id]||0)+1;sync()
 if(panel.open)bag()
 else showToast(name+' added to bag')
}
function toggleWishlist(btn,name){
 const p=PRODUCTS.find(p=>p.name===name)
 const has=state.wish.includes(p.id)
 state.wish=has?state.wish.filter(i=>i!==p.id):[...state.wish,p.id]
 sync();if(panel.open)wishlist();else showToast(has?'Removed from wishlist':'Saved to wishlist')
}
const addBtn=p=>'<button class="primary" onclick="addToBag(product('+p.id+').name)">Add to Bag</button>'
function openQuickView(id){
 const p=product(id)
 modal(p.name,`<img class="detail" src="${p.img}" alt="${p.name}"><p>${p.type} · ${p.category} · ${p.occasion}</p><strong>${money(p.price)}</strong> <s>${money(p.oldPrice)}</s> · ${p.discount}
 ${addBtn(p)}<a href="#product/${id}">View Full Product Page →</a> <button onclick="studio(${id})">Try On</button> <button onclick="toggleWishlist(this,product(${id}).name)">${state.wish.includes(id)?'Remove from wishlist':'Save to wishlist'}</button>`)
}
function row(p,controls){
 return `<div class="item"><button onclick="openQuickView(${p.id})"><img src="${p.img}" alt="${p.name}"></button><div><b>${p.name}</b><p>${money(p.price)}</p>${controls}</div></div>`
}
const empty='<p>Explore the collection to pick your first piece.</p><a class="primary" href="#shop">Shop jewellery</a>'
function wishlist(){
 modal('Wishlist',state.wish.map(product).map(p=>row(p,addBtn(p)+`<button onclick="toggleWishlist(this,product(${p.id}).name)">Remove</button>`)).join('')||empty)
}
function change(id,n){
 state.bag[id]+=n
 if(state.bag[id]<=0)delete state.bag[id]
 sync();bag()
}
function bag(){
 const items=Object.keys(state.bag).map(product)
 if(!items.length){state.coupon=false;save();return modal('Your bag',empty)}
 const sum=list=>list.reduce((v,p)=>v+p.price*state.bag[p.id],0)
 const festive=sum(items.filter(p=>p.occasion==='Festive'))
 const discount=state.coupon?Math.round(festive*.15):0
 const total=sum(items)-discount
 modal('Your bag',items.map(p=>row(p,`<button aria-label="Decrease quantity" onclick="change(${p.id},-1)">−</button> ${state.bag[p.id]} <button aria-label="Increase quantity" onclick="change(${p.id},1)">+</button> <button onclick="change(${p.id},-${state.bag[p.id]})">Remove</button>`)).join('')+
 `<form id="promo"><input aria-label="Coupon" placeholder="Coupon code" value="${discount?'SAAJ15':''}"><button>${discount?'Remove code':'Apply'}</button></form><p id="note">${discount?'SAAJ15 · −'+money(discount):'SAAJ15 saves 15% on festive items'}</p><strong>Subtotal · ${money(total)}</strong><p>${total>999?'Free shipping':'Shipping to be confirmed by the boutique'}</p><button id="checkout" class="primary">Checkout</button>`)
 $('#promo').onsubmit=e=>{
  e.preventDefault()
  if(discount){state.coupon=false}
  else if($('#promo input').value.trim().toUpperCase()!=='SAAJ15')return $('#note').textContent='Invalid coupon'
  else if(!festive)return $('#note').textContent='Add a festive item to use this coupon.'
  else state.coupon=true
  save();bag()
 }
 $('#checkout').onclick=()=>checkout(items,total,discount)
}
const contact='<label>Name<input name="customer" pattern=".*\\S.*" autocomplete="name" required maxlength="70"></label><label>Mobile number<input type="tel" autocomplete="tel" name="phone" pattern="[0-9]{10}" placeholder="10 digits" required></label>'
function fillProfile(){
 for(const el of all('#panel input[name]'))if(state.profile?.[el.name])el.value=state.profile[el.name]
}
function checkout(items,total,discount){
 const summary=items.map(p=>state.bag[p.id]+' × '+p.name).join(', ')+(discount?' · SAAJ15 −'+money(discount):'')+' · '+money(total)
 modal('Checkout',`<p>${summary}</p><form>${contact}<label>Delivery address<textarea required maxlength="400" name="address"></textarea></label><label>PIN code<input required name="pin" pattern="[1-9][0-9]{5}" inputmode="numeric"></label><p>Demo checkout saves an order summary on this device. No payment or automatic submission. Confirm shipping and availability with the boutique via WhatsApp.</p><button class="primary">Save demo order</button></form><button onclick="bag()">Back to bag</button>`)
 fillProfile()
 $('#panel form').onsubmit=e=>{
  e.preventDefault()
  const d=Object.fromEntries(new FormData(e.target))
  if(!d.address.trim())return e.target.address.focus()
  const ref='AS-'+Date.now().toString(36).toUpperCase()
  state.orders.unshift(ref+' · '+summary);state.bag={};state.coupon=false;sync()
  modal('Demo order saved',`<p>${ref}</p><p>${summary}</p><p>Nothing has been sent. Review the draft and send it to the boutique to request confirmation.</p>`+wa('Order request '+ref+'\n'+summary+'\n'+d.customer+' · '+d.phone+'\n'+d.address+' '+d.pin)+'<a href="#shop">Continue shopping</a>')
 }
}
function account(){
 modal('My account','<p>Local profile on this browser</p><form>'+contact+'<button class="primary">Save profile</button></form><p id="feedback"></p><h3>Demo order history</h3><div id="history"></div><button id="clear">Clear profile and history</button>')
 fillProfile()
 $('#history').textContent=state.orders.join('\n\n')||'No saved orders yet.'
 $('#panel form').onsubmit=e=>{e.preventDefault();state.profile=Object.fromEntries(new FormData(e.target));save();$('#feedback').textContent='Profile saved'}
 $('#clear').onclick=()=>{if(confirm('Clear local profile and order history?')){delete state.profile;state.orders=[];save();account()}}
}
function visit(){
 const now=()=>new Date(Date.now()+19800000).toISOString().slice(0,16)
 modal('Visit our Pune boutique',`<form>${contact}<label>Preferred date and time (IST)<input type="datetime-local" required min="${now()}" name="slot"></label><p id="hours">Daily · 10:30 AM – 9 PM</p><button class="primary">Prepare visit request</button></form><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=1182+Fergusson+College+Road+Shivajinagar+Pune">Get directions</a>`)
 fillProfile()
 $('#panel form').onsubmit=e=>{
  e.preventDefault()
  const d=Object.fromEntries(new FormData(e.target)),t=d.slot.slice(-5)
  if(t<'10:30'||t>='21:00'||d.slot<=now())return $('#hours').textContent='Choose a future time from 10:30 AM to before 9 PM IST.'
  modal('Request a visit','<p>Send the draft and wait for boutique confirmation.</p>'+wa('Pune visit request: '+d.slot.replace('T',' ')+' IST · '+d.customer+' · '+d.phone))
 }
}
function subscribe(e){
 e.preventDefault()
 const email=e.target.querySelector('input').value
 modal('Festive previews','<p>Send the email draft to request a newsletter subscription.</p><a class="primary" href="mailto:care@ahilyasaaj.in?subject=Festive%20previews&body='+encodeURIComponent('Please subscribe '+email+' to Ahilya Saaj festive previews.')+'">Open email draft</a>')
}
function studio(id){
 modal('Photo try-on',`<p>Choose a photo, then drag the jewellery to position it. Your photo stays on this device.</p><input type="file" accept="image/*" aria-label="Your photo"><div id="stage"><img id="portrait" src="assets/hero.webp" alt="Preview"><canvas id="piece"></canvas></div><select aria-label="Design">${PRODUCTS.map(p=>'<option value="'+p.id+'">'+p.name+'</option>').join('')}</select><label>Size<input type="range" min="5" max="95" value="34"></label><div id="buy"></div>`)
 const canvas=$('#piece'), select=$('#panel select'), stage=$('#stage'),portrait=$('#portrait')
 let url
 $('#panel input').onchange=e=>{
  const file=e.target.files[0];if(!file)return
  if(url)URL.revokeObjectURL(url)
  portrait.src=url=URL.createObjectURL(file)
 }
 panel.addEventListener('close',()=>{if(url)URL.revokeObjectURL(url)},{once:true})
 select.value=id
 select.onchange=()=>{
  const p=product(select.value),img=new Image()
  $('#buy').innerHTML=addBtn(p)
  img.onload=()=>{
   canvas.width=img.width;canvas.height=img.height
   const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0)
   try{
    const data=ctx.getImageData(0,0,img.width,img.height),a=data.data
    for(let i=0;i<a.length;i+=4){
     const diff=Math.hypot(a[i]-248,a[i+1]-228,a[i+2]-212)
     a[i+3]=Math.min(255,Math.max(0,(diff-21)*10))
    }
    ctx.putImageData(data,0,0)
   }catch{canvas.style.mixBlendMode='multiply'}
  }
  img.src=p.img
 }
 select.onchange()
 $('#panel input[type=range]').oninput=e=>canvas.style.width=e.target.value+'%'
 canvas.onpointerdown=e=>canvas.setPointerCapture(e.pointerId)
 canvas.onpointermove=e=>{
  if(!canvas.hasPointerCapture(e.pointerId))return
  const r=stage.getBoundingClientRect(),pct=v=>Math.max(0,Math.min(100,v*100))+'%'
  canvas.style.left=pct((e.clientX-r.left)/r.width);canvas.style.top=pct((e.clientY-r.top)/r.height)
 }
}
setLanguage(state.lang);route();sync()
