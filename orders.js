(function(){
'use strict';
const cart=[];let chosenProduct=null,orderFilter='all',adminOrderFilter='pending';
const fields={
 1:[['gameUid','Free Fire Player ID','text','আপনার Free Fire UID দিন'],['gameIgn','In-game Name (IGN)','text','আপনার গেমের নাম দিন']],
 2:[['gameUid','Free Fire Player ID','text','আপনার Free Fire UID দিন'],['gameIgn','In-game Name (IGN)','text','আপনার গেমের নাম দিন']],
 3:[['gameUid','Free Fire Player ID','text','আপনার Free Fire UID দিন'],['gameIgn','In-game Name (IGN)','text','আপনার গেমের নাম দিন']],
 4:[['gameUid','PUBG Player ID','text','আপনার PUBG Player ID দিন'],['gameIgn','In-game Name (IGN)','text','আপনার গেমের নাম দিন']],
 5:[['recipientEmail','Recipient Email','email','Gift card delivery email']],
 6:[['accountEmail','Netflix Account Email','email','Account email']],
 7:[['accountEmail','Spotify Account Email','email','Account email']],
 8:[['accountEmail','Canva Account Email','email','Account email']]
};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'৳ '+Number(n||0).toLocaleString('en-BD',{minimumFractionDigits:2,maximumFractionDigits:2});
const statusLabels={pending_payment:'Pending Payment',confirmed:'Confirmed',processing:'Processing',completed:'Completed',cancelled:'Cancelled'};
function show(id){$(id).classList.add('open');$(id).setAttribute('aria-hidden','false');document.body.classList.add('profile-open')}
function hide(id){$(id).classList.remove('open');$(id).setAttribute('aria-hidden','true');document.body.classList.remove('profile-open')}
function cartTotal(){return cart.reduce((n,x)=>n+x.price*x.qty,0)}
function updateCartBadge(){$('cartCount').textContent=String(cart.reduce((n,x)=>n+x.qty,0))}
function fieldsMarkup(id){return (fields[id]||[['accountInfo','Required Account Information','text','Enter required details']]).map(f=>'<label for="extra_'+f[0]+'">'+esc(f[1])+'</label><input id="extra_'+f[0]+'" type="'+f[2]+'" required maxlength="120" placeholder="'+esc(f[3])+'">').join('')+'<small class="field-help">সঠিক Player ID / Email দিন। Password বা Backup Code প্রয়োজন নেই।</small>'}
function openProduct(id){chosenProduct=products.find(p=>p.id===id);if(!chosenProduct)return;$('productDetailTitle').textContent=chosenProduct.en;$('selectedProductSummary').innerHTML='<div class="checkout-line"><b>'+esc(chosenProduct.en)+'</b><strong>'+money(chosenProduct.price)+'</strong></div>';$('productQty').value=1;$('productExtraFields').innerHTML=fieldsMarkup(id);updateDetailTotal();show('productDetailOverlay')}
function updateDetailTotal(){if(chosenProduct)$('productDetailTotal').textContent=money(chosenProduct.price*Math.max(1,Math.min(20,Number($('productQty').value)||1)))}
function addSelected(buy){if(!$('productDetailForm').reportValidity())return;const qty=Math.max(1,Math.min(20,Number($('productQty').value)||1)),details={};(fields[chosenProduct.id]||[['accountInfo','Required Information','text']]).forEach(f=>details[f[0]]=$('extra_'+f[0]).value.trim());cart.push({id:chosenProduct.id,qty,price:chosenProduct.price,details});updateCartBadge();hide('productDetailOverlay');notify('কার্টে যোগ হয়েছে।');if(buy)checkout()}
function checkout(){if(!cart.length){notify('প্রথমে পণ্য নির্বাচন করুন।');return}if(!currentUser){openProfile();notify('অর্ডার করতে Google Login করুন।');return}
 $('checkoutItems').innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);return '<div class="checkout-line"><div><b>'+esc(p.en)+' × '+x.qty+'</b><small>'+Object.entries(x.details||{}).map(([k,v])=>esc(k)+': '+esc(v)).join(' · ')+'</small></div><strong>'+money(x.price*x.qty)+'</strong></div>'}).join('');
 $('checkoutTotal').textContent=money(cartTotal());show('checkoutOverlay')}
function orderTime(t){return t&&t.toDate?t.toDate().toLocaleString('en-GB',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Dhaka'}):'সময় পাওয়া যায়নি'}
$('productGrid').addEventListener('click',e=>{const a=e.target.closest('.add-btn'),b=e.target.closest('.buy-now-btn');if(!a&&!b)return;e.preventDefault();e.stopImmediatePropagation();openProduct(Number(a?a.dataset.id:b.dataset.buy))},true);
$('detailAddCart').onclick=()=>addSelected(false);$('detailBuyNow').onclick=()=>addSelected(true);$('productQty').addEventListener('input',updateDetailTotal);
document.querySelectorAll('[data-close-product]').forEach(b=>b.onclick=()=>hide('productDetailOverlay'));
$('cartBtn').onclick=checkout;
$('ordersNav').onclick=e=>{e.preventDefault();showOrders()};
document.querySelectorAll('[data-profile-action="orders"]').forEach(b=>b.addEventListener('click',()=>{hide('profileOverlay');showOrders()}));
document.querySelectorAll('[data-close-checkout]').forEach(b=>b.addEventListener('click',()=>hide('checkoutOverlay')));
document.querySelectorAll('[data-close-orders]').forEach(b=>b.addEventListener('click',()=>hide('ordersOverlay')));
async function showOrders(){if(!currentUser){openProfile();notify('অর্ডার দেখতে Google Login করুন।');return}show('ordersOverlay');$('myOrdersList').innerHTML='<p>অর্ডার লোড হচ্ছে...</p>';
 try{const snap=await db.collection('orders').where('uid','==',currentUser.uid).limit(50).get();const rows=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));const shown=orderFilter==='all'?rows:rows.filter(o=>orderFilter==='pending'?['pending_payment','confirmed'].includes(o.status):o.status===orderFilter);
 $('myOrdersList').innerHTML='<div class="order-filter-tabs">'+[['all','All'],['pending','Pending'],['processing','Processing'],['completed','Completed'],['cancelled','Cancelled']].map(([v,l])=>'<button data-my-filter="'+v+'" class="'+(orderFilter===v?'active':'')+'">'+l+'</button>').join('')+'</div>'+(shown.length?shown.map(o=>'<article class="order-card"><b>Order #'+esc(o.id.slice(0,8))+'</b><strong class="order-status">'+esc(statusLabels[o.status]||o.status)+'</strong><small>অর্ডারের সময়: '+orderTime(o.createdAt)+'</small><small>'+(o.items||[]).map(x=>esc(x.name)+' ×'+x.qty+'<br><small>'+esc(Object.values(x.details||{}).join(' · '))+'</small>').join('<br>')+'</small><b>'+money(o.total)+'</b><small>পেমেন্ট: '+esc(o.paymentMethod)+' · '+esc(o.paymentStatus)+'</small>'+(o.trxId?'<small>TrxID: '+esc(o.trxId)+'</small>':'')+'</article>').join(''):'<p>এই স্ট্যাটাসে কোনো অর্ডার নেই।</p>');
 $('myOrdersList').querySelectorAll('[data-my-filter]').forEach(b=>b.onclick=()=>{orderFilter=b.dataset.myFilter;showOrders()});
 }catch(err){$('myOrdersList').textContent='অর্ডার লোড হয়নি: '+(err.code||err.message)}}
$('checkoutForm').addEventListener('submit',async e=>{e.preventDefault();if(!currentUser||!cart.length)return;const method=document.querySelector('input[name="orderPayment"]:checked').value;const trx=($('orderTrxId').value||'').trim().toUpperCase();if(method!=='Wallet'&&trx.length<6){notify('সঠিক TrxID দিন।');return}
 const items=cart.map(x=>{const p=products.find(y=>y.id===x.id);return {productId:p.id,name:p.en,qty:x.qty,unitPrice:x.price,details:x.details}}),total=cartTotal();const ref=method==='Wallet'?db.collection('orders').doc():db.collection('orders').doc('pay_'+trx.replace(/[^A-Z0-9_-]/g,''));const userRef=db.collection('users').doc(currentUser.uid);const btn=$('placeOrderBtn');btn.disabled=true;
 try{await db.runTransaction(async tx=>{if(method==='Wallet'){const user=await tx.get(userRef);const balance=user.exists?Number(user.data().balance||0):0;if(balance<total)throw new Error('Wallet balance অপর্যাপ্ত।');tx.update(userRef,{balance:balance-total,lastOrderId:ref.id,updatedAt:firebase.firestore.FieldValue.serverTimestamp()})}
 tx.set(ref,{uid:currentUser.uid,name:currentUser.displayName||'',email:currentUser.email||'',items,total,paymentMethod:method,paymentStatus:method==='Wallet'?'paid':'pending_verification',trxId:method==='Wallet'?'':trx,status:method==='Wallet'?'confirmed':'pending_payment',createdAt:firebase.firestore.FieldValue.serverTimestamp(),updatedAt:firebase.firestore.FieldValue.serverTimestamp()})});
 cart.length=0;updateCartBadge();e.target.reset();$('orderManualPayment').hidden=true;hide('checkoutOverlay');notify('অর্ডার জমা হয়েছে।');showOrders();if(isWalletAdmin)loadAdminOrders();
 }catch(err){notify('অর্ডার হয়নি: '+(err.message||err.code))}finally{btn.disabled=false}});
document.querySelectorAll('input[name="orderPayment"]').forEach(r=>r.addEventListener('change',()=>{$('orderManualPayment').hidden=document.querySelector('input[name="orderPayment"]:checked').value==='Wallet'}));
async function loadAdminOrders(){if(!isWalletAdmin)return;const host=$('adminOrderList');host.innerHTML='<p>লোড হচ্ছে...</p>';try{const snap=await db.collection('orders').limit(100).get();const rows=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));const shown=rows.filter(o=>adminOrderFilter==='all'||(adminOrderFilter==='pending'?['pending_payment','confirmed'].includes(o.status):o.status===adminOrderFilter));
 $('adminOrderPendingStat').textContent=rows.filter(o=>['pending_payment','confirmed'].includes(o.status)).length;$('adminOrderProcessingStat').textContent=rows.filter(o=>o.status==='processing').length;$('adminOrderCompletedStat').textContent=rows.filter(o=>o.status==='completed').length;
 host.innerHTML=shown.length?shown.map(o=>'<article class="admin-order-row"><b>#'+esc(o.id.slice(0,8))+' · '+esc(o.name||o.email)+'</b><small>'+orderTime(o.createdAt)+' · '+esc((o.items||[]).map(x=>x.name+' ×'+x.qty).join(', '))+'</small><small>'+money(o.total)+' · '+esc(o.paymentMethod)+' · '+esc(o.paymentStatus)+'</small>'+(o.trxId?'<small>TrxID: '+esc(o.trxId)+'</small>':'')+'<div><select aria-label="Update order status" data-status="'+o.id+'">'+['pending_payment','confirmed','processing','completed','cancelled'].map(v=>'<option value="'+v+'" '+(o.status===v?'selected':'')+'>'+esc(statusLabels[v])+'</option>').join('')+'</select><button type="button" data-save="'+o.id+'">Save Status</button></div></article>').join(''):'<p>এই স্ট্যাটাসে কোনো অর্ডার নেই।</p>';
 host.querySelectorAll('[data-save]').forEach(b=>b.onclick=async()=>{const id=b.dataset.save,select=host.querySelector('[data-status="'+id+'"]');try{await db.collection('orders').doc(id).update({status:select.value,paymentStatus:select.value==='cancelled'?'rejected':(select.value==='pending_payment'?'pending_verification':'paid'),updatedAt:firebase.firestore.FieldValue.serverTimestamp(),statusUpdatedBy:currentUser.uid});notify('Order status আপডেট হয়েছে।');loadAdminOrders()}catch(err){notify('Update হয়নি: '+(err.code||err.message))}});
 }catch(err){host.textContent='Orders load হয়নি: '+(err.code||err.message)}}
$('refreshAdminOrders').addEventListener('click',loadAdminOrders);$('orderStatusTabs').addEventListener('click',e=>{const b=e.target.closest('[data-order-filter]');if(!b)return;adminOrderFilter=b.dataset.orderFilter;document.querySelectorAll('#orderStatusTabs button').forEach(x=>x.classList.toggle('active',x===b));loadAdminOrders()});
const originalOpen=window.openAdminPanel;window.openAdminPanel=function(){originalOpen();loadAdminOrders()};
})();