const products=[
{id:1,image:'assets/freefire-diamonds.jpg',icon:'💎',art:'DIAMOND TOPUP',className:'ff',type:'FREE FIRE',en:'Free Fire Diamonds',bn:'ফ্রি ফায়ার ডায়মন্ড',descEn:'In-game diamond top-up',descBn:'ইন-গেম ডায়মন্ড টপ-আপ',price:99},
{id:2,image:'assets/freefire-diamonds.jpg',icon:'⚡',art:'WEEKLY',className:'weekly',type:'FREE FIRE',en:'Weekly Membership',bn:'উইকলি মেম্বারশিপ',descEn:'Weekly membership',descBn:'উইকলি মেম্বারশিপ',price:165},
{id:3,image:'assets/freefire-diamonds.jpg',icon:'🎟️',art:'LEVEL UP PASS',className:'pass',type:'FREE FIRE',en:'Level Up Pass',bn:'লেভেল আপ পাস',descEn:'Level-up pass',descBn:'লেভেল আপ পাস',price:210},
{id:4,image:'assets/pubg-uc.jpg',icon:'🪙',art:'PUBG UC',className:'pubg',type:'PUBG MOBILE',en:'PUBG UC',bn:'PUBG UC',descEn:'Unknown Cash top-up',descBn:'UC টপ-আপ',price:120},
{id:5,image:'assets/google-play.jpg',icon:'▶️',art:'GOOGLE PLAY',className:'google',type:'GIFT CARD',en:'Google Play Gift Card',bn:'গুগল প্লে গিফট কার্ড',descEn:'Digital gift card',descBn:'ডিজিটাল গিফট কার্ড',price:550},
{id:6,image:'assets/netflix.jpg',icon:'N',art:'NETFLIX',className:'netflix',type:'ENTERTAINMENT',en:'Netflix Subscription',bn:'নেটফ্লিক্স সাবস্ক্রিপশন',descEn:'Streaming subscription',descBn:'স্ট্রিমিং সাবস্ক্রিপশন',price:199},
{id:7,image:'assets/spotify.jpg',icon:'♫',art:'SPOTIFY',className:'spotify',type:'ENTERTAINMENT',en:'Spotify Premium',bn:'স্পটিফাই প্রিমিয়াম',descEn:'Music subscription',descBn:'মিউজিক সাবস্ক্রিপশন',price:149},
{id:8,image:'assets/canva-pro.jpg',icon:'✦',art:'CANVA PRO',className:'canva',type:'SOFTWARE',en:'Canva Pro',bn:'ক্যানভা প্রো',descEn:'Design tool subscription',descBn:'ডিজাইন টুল সাবস্ক্রিপশন',price:249},
{id:9,image:'assets/clash-of-clans.svg',icon:'⚔️',art:'CLASH OF CLANS',className:'coc',type:'CLASH OF CLANS',en:'Clash of Clans Gems',bn:'Clash of Clans Gems',descEn:'80 Gems starting pack · estimated local listing',descBn:'৮০ জেমসের প্যাক থেকে · স্থানীয় বাজারদরের ভিত্তিতে',price:55},
{id:10,image:'assets/meta-verified.svg',icon:'✓',art:'META VERIFIED',className:'meta',type:'SOCIAL MEDIA',en:'Facebook Meta Verified',bn:'Facebook Meta Verified',descEn:'1-month Standard · estimated local price; eligibility required',descBn:'১ মাসের Standard · আনুমানিক স্থানীয় মূল্য; যোগ্যতা প্রয়োজন',price:573},
{id:11,image:'assets/chatgpt-plus.svg',icon:'✳',art:'CHATGPT PLUS',className:'chatgpt',type:'AI TOOLS',en:'ChatGPT Plus',bn:'ChatGPT Plus',descEn:'ChatGPT Plus 1-month shared plan · estimated local listing',descBn:'ChatGPT Plus ১ মাসের শেয়ার্ড প্ল্যান · আনুমানিক স্থানীয় মূল্য',price:399},
{id:12,image:'assets/ai-tools.svg',icon:'✦',art:'AI TOOLKIT',className:'aitools',type:'AI TOOLS',en:'AI Tools & Subscriptions',bn:'AI Tools ও সাবস্ক্রিপশন',descEn:'Google AI Pro 1-month starting reference · plan varies',descBn:'Google AI Pro ১ মাসের প্রারম্ভিক রেফারেন্স · প্ল্যানভেদে দাম বদলাবে',price:750}
];
const more=[];let activeCategory='All';
let lang='en',cart=0;const grid=document.getElementById('productGrid'),moreGrid=document.getElementById('moreGrid');
function money(n){return '৳'+n.toLocaleString('en-US')}
function render(){const q=(document.getElementById('searchInput')?.value||'').toLowerCase();grid.innerHTML='';products.filter(p=>(activeCategory==='All'||(activeCategory==='Gaming'&&['FREE FIRE','PUBG MOBILE','CLASH OF CLANS'].includes(p.type))||activeCategory.toUpperCase()===p.type||(activeCategory==='Gift Cards'&&p.type==='GIFT CARD')||(activeCategory==='AI Tools'&&p.type==='AI TOOLS')||(activeCategory==='Social Media'&&p.type==='SOCIAL MEDIA'))&&(p.en+' '+p.bn+' '+p.type+' '+p.art).toLowerCase().includes(q)).forEach(p=>{const d=document.createElement('article');d.className='product';d.innerHTML=`<div class="product-art ${p.className}"><img class="product-photo" src="${p.image}" alt="${p.en} artwork" loading="lazy" onerror="this.style.display='none'"><span class="art-name">${p.art}</span><span class="art-tag">UPGRADER BD</span></div><div class="product-info"><span class="product-type">${p.type}</span><h4><button type="button" class="product-title-button" data-product-open="${p.id}">${lang==='bn'?p.bn:p.en}</button></h4><p>${lang==='bn'?p.descBn:p.descEn}</p><div class="product-foot"><span class="product-price">${p.quote?(lang==='bn'?'মূল্য জানতে':'Price on request'):money(p.price)}<small>${p.quote?(lang==='bn'?'যোগাযোগ করুন':'Contact us'):(lang==='bn'?'মূল্য':'Price')}</small></span><div class="product-actions">${p.quote?`<button class="buy-now-btn quote-btn" data-request-price>${lang==='bn'?'দাম জানুন':'Request Price'} ↗</button>`:`<button class="buy-now-btn" data-buy="${p.id}">${lang==='bn'?'এখনই কিনুন':'Buy Now'} ↗</button>`}</div></div></div>`;grid.appendChild(d)});if(!grid.children.length)grid.innerHTML=`<p class="empty">${lang==='bn'?'কোনো পণ্য পাওয়া যায়নি।':'No products found.'}</p>`;}
function renderMore(){moreGrid.innerHTML=more.map(m=>`<div class="mini-product"><i>${m[0]}</i><span><b>${lang==='bn'?m[2]:m[1]}</b><small>${m[3]}</small></span></div>`).join('')}
function notify(s){const t=document.getElementById('toast');t.textContent=s;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2300)}
function setLanguage(){document.documentElement.lang=lang;document.body.lang=lang;document.querySelectorAll('[data-en]').forEach(el=>{el.innerHTML=el.dataset[lang]});document.querySelectorAll('[data-en-placeholder]').forEach(el=>el.placeholder=el.dataset[lang+'Placeholder']);render();renderMore()}
document.getElementById('searchInput').addEventListener('input',render);document.addEventListener('click',e=>{if(e.target.closest('[data-request-price]')){openSupport();}});
document.querySelectorAll('[data-category-filter]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();activeCategory=a.dataset.categoryFilter;document.querySelectorAll('[data-product-filter]').forEach(b=>b.classList.toggle('active',b.dataset.productFilter===activeCategory));render();document.getElementById('products').scrollIntoView({behavior:'smooth'})}));
document.querySelectorAll('[data-product-filter]').forEach(b=>b.addEventListener('click',()=>{activeCategory=b.dataset.productFilter;document.querySelectorAll('[data-product-filter]').forEach(x=>x.classList.toggle('active',x===b));render()}));document.getElementById('cartBtn').onclick=()=>notify(lang==='bn'?`আপনার কার্টে ${cart}টি পণ্য আছে।`:`Your cart has ${cart} item(s).`);document.getElementById('profileBtn').onclick=()=>openProfile();document.getElementById('profileAddMoney')?.addEventListener('click',()=>{closeProfile();openWallet()});document.getElementById('addMoneyBtn').onclick=()=>{if(!currentUser){openProfile();notify('Add Money করতে আগে Google Login করুন।');return;}openWallet();};document.getElementById('headerAddMoney')?.addEventListener('click',()=>document.getElementById('addMoneyBtn').click());document.getElementById('bottomAdd').onclick=e=>{e.preventDefault();document.getElementById('addMoneyBtn').click()};document.getElementById('bottomProfile').onclick=e=>{e.preventDefault();openProfile()};document.querySelector('.bottom-nav a[href="#support"]').onclick=e=>{e.preventDefault();openSupport()};document.getElementById('ordersNav').onclick=e=>{e.preventDefault();document.querySelector('[data-profile-action="orders"]')?.click()};document.querySelector('.announce-close').onclick=()=>document.querySelector('.announcement').remove();document.getElementById('year').textContent=new Date().getFullYear();setLanguage();

// V4 promotional carousel: auto-advance, arrows and pagination dots
(()=>{const slides=[...document.querySelectorAll('.hero-slide')],dots=[...document.querySelectorAll('.slide-dot')];if(!slides.length)return;let index=0,timer;const show=n=>{index=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle('active',i===index));dots.forEach((d,i)=>d.classList.toggle('active',i===index));};slides.forEach(slide=>{const go=()=>{if(slide.dataset.slideTarget)location.hash=slide.dataset.slideTarget};slide.addEventListener('click',e=>{if(e.target.closest('a,button'))return;go()});slide.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target===slide){e.preventDefault();go()}})});const restart=()=>{clearInterval(timer);timer=setInterval(()=>show(index+1),4500)};document.getElementById('slidePrev')?.addEventListener('click',()=>{show(index-1);restart()});document.getElementById('slideNext')?.addEventListener('click',()=>{show(index+1);restart()});dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);restart()}));const hero=document.querySelector('.hero-banner');hero?.addEventListener('mouseenter',()=>clearInterval(timer));hero?.addEventListener('mouseleave',restart);document.addEventListener('visibilitychange',()=>document.hidden?clearInterval(timer):restart());show(0);restart()})();
// Fallback keeps the brand mark area visible if the logo asset path is incorrect.
document.querySelectorAll('.brand img, footer img').forEach(img=>img.addEventListener('error',()=>{img.style.display='none';const fallback=document.createElement('strong');fallback.className='logo-text-fallback';fallback.textContent='Upgrader BD';img.parentElement.appendChild(fallback)}));


// Customer profile + Google sign-in (Firebase Authentication)
// Firebase Authentication + Firestore wallet
const firebaseConfig = {
  apiKey: "AIzaSyCx_0xq83XKqvES0t4Ub2g5H5xI7B5YQro",
  authDomain: "ubdgytest.firebaseapp.com",
  projectId: "ubdgytest",
  storageBucket: "ubdgytest.firebasestorage.app",
  messagingSenderId: "40539966983",
  appId: "1:40539966983:web:0ae72a13e5dbd5e78da4a2",
  measurementId: "G-0LG3WQQTQC"
};
let firebaseReady=false, db=null, currentUser=null, isWalletAdmin=false;
const profileOverlay=document.getElementById('profileOverlay');
const walletOverlay=document.getElementById('walletOverlay');
const adminOverlay=document.getElementById('adminOverlay');
function openAccountSettings(){if(!currentUser){openProfile();return}document.getElementById('settingsDisplayName').value=currentUser.displayName||'';document.getElementById('settingsEmail').value=currentUser.email||'';const p=document.getElementById('settingsOverlay');p.classList.add('open');p.setAttribute('aria-hidden','false')}
document.querySelectorAll('[data-close-settings]').forEach(b=>b.addEventListener('click',()=>{const p=document.getElementById('settingsOverlay');p.classList.remove('open');p.setAttribute('aria-hidden','true')}));
document.getElementById('accountSettingsForm').addEventListener('submit',async e=>{e.preventDefault();if(!currentUser)return;const name=document.getElementById('settingsDisplayName').value.trim();if(!name)return;const btn=e.currentTarget.querySelector('button[type=submit]');btn.disabled=true;try{await currentUser.updateProfile({displayName:name});if(db)await db.collection('users').doc(currentUser.uid).set({name},{merge:true});document.getElementById('signedName').textContent=name;document.getElementById('profileBtn').querySelector('b').textContent=name.split(' ')[0];notify('Account settings saved.');document.getElementById('settingsOverlay').classList.remove('open')}catch(err){notify('Could not save: '+(err.message||err.code))}finally{btn.disabled=false}});
function openWhatsAppConnection(){if(!currentUser){openProfile();notify('Connect WhatsApp করতে আগে Google Login করুন।');return}const p=document.getElementById('whatsappOverlay');p.classList.add('open');p.setAttribute('aria-hidden','false');const input=document.getElementById('whatsappNumber');input.value='';db.collection('users').doc(currentUser.uid).get().then(d=>{if(d.exists)input.value=d.data().whatsappNumber||''}).catch(()=>{});document.getElementById('whatsappOpenLink').href='https://wa.me/'+(input.value||'880').replace(/\D/g,'')}
document.querySelectorAll('[data-close-whatsapp]').forEach(b=>b.addEventListener('click',()=>{const p=document.getElementById('whatsappOverlay');p.classList.remove('open');p.setAttribute('aria-hidden','true')}));
document.getElementById('whatsappConnectionForm').addEventListener('submit',async e=>{e.preventDefault();if(!currentUser)return;const input=document.getElementById('whatsappNumber'),number=input.value.trim();if(!/^\+?[1-9]\d{7,14}$/.test(number.replace(/[\s()-]/g,''))){notify('Country code সহ সঠিক WhatsApp number দিন।');return}const clean=number.replace(/\D/g,'');const btn=e.currentTarget.querySelector('button[type=submit]');btn.disabled=true;try{await db.collection('users').doc(currentUser.uid).set({whatsappNumber:number,whatsappUpdatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true});document.getElementById('whatsappOpenLink').href='https://wa.me/'+clean;notify('WhatsApp number saved.')}catch(err){notify('Save হয়নি: '+(err.code||err.message))}finally{btn.disabled=false}});
function openSupport(){const p=document.getElementById('supportOverlay');p.classList.add('open');p.setAttribute('aria-hidden','false');document.body.classList.add('profile-open')}
function closeSupport(){const p=document.getElementById('supportOverlay');p.classList.remove('open');p.setAttribute('aria-hidden','true');document.body.classList.remove('profile-open')}
document.querySelectorAll('[data-close-support]').forEach(b=>b.addEventListener('click',closeSupport));document.querySelector('[data-support-faq]').addEventListener('click',e=>{e.preventDefault();document.getElementById('supportFaq').scrollIntoView({behavior:'smooth'})});
function openProfile(){profileOverlay.classList.add('open');profileOverlay.setAttribute('aria-hidden','false');document.body.classList.add('profile-open');}
function closeProfile(){profileOverlay.classList.remove('open');profileOverlay.setAttribute('aria-hidden','true');document.body.classList.remove('profile-open');}
function openWallet(){walletOverlay.classList.add('open');walletOverlay.setAttribute('aria-hidden','false');document.body.classList.add('profile-open');loadDepositHistory();}
function openAdminPanel(){if(!currentUser||!isWalletAdmin){notify('Admin access প্রয়োজন।');return;}adminOverlay.classList.add('open');adminOverlay.setAttribute('aria-hidden','false');document.body.classList.add('profile-open');document.getElementById('adminSignedName').textContent=currentUser.displayName||'Administrator';document.getElementById('adminSignedEmail').textContent=currentUser.email||'';loadAdminDeposits();}
function closeAdminPanel(){adminOverlay.classList.remove('open');adminOverlay.setAttribute('aria-hidden','true');document.body.classList.remove('profile-open');}
function closeWallet(){walletOverlay.classList.remove('open');walletOverlay.setAttribute('aria-hidden','true');document.body.classList.remove('profile-open');}
document.querySelectorAll('[data-close-profile]').forEach(el=>el.addEventListener('click',closeProfile));
document.querySelectorAll('[data-close-wallet]').forEach(el=>el.addEventListener('click',closeWallet));
document.querySelectorAll('[data-close-admin]').forEach(el=>el.addEventListener('click',closeAdminPanel));
document.getElementById('adminShortcut').addEventListener('click',()=>{closeProfile();openAdminPanel();});
document.getElementById('refreshAdminDeposits').addEventListener('click',loadAdminDeposits);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeProfile();closeWallet();closeAdminPanel();closeSupport();}});
function showSignedIn(user){
  document.getElementById('profileGuest').classList.add('hidden');document.getElementById('profileUser').classList.remove('hidden');
  document.getElementById('signedName').textContent=user.displayName||'Upgrader BD Customer';const member=document.getElementById('profileMemberSince');if(member){const created=user.metadata?.creationTime;member.innerHTML='<span class="member-since-icon">▦</span><span><small>MEMBER SINCE</small><b>'+(created?new Date(created).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):'Welcome to Upgrader BD')+'</b></span>';}document.getElementById('signedEmail').textContent=user.email||'';
  const avatar=document.getElementById('signedAvatar');if(user.photoURL){avatar.src=user.photoURL;avatar.style.display='block'}else avatar.style.display='none';
  const account=document.getElementById('profileBtn');account.querySelector('.avatar').textContent='✓';account.querySelector('small').textContent=lang==='bn'?'অ্যাকাউন্ট':'Account';account.querySelector('b').textContent=(user.displayName||'My Profile').split(' ')[0];
  document.getElementById('authConfigNote').classList.add('hidden');
}
function showSignedOut(){
  document.getElementById('profileGuest').classList.remove('hidden');document.getElementById('profileUser').classList.add('hidden');
  const account=document.getElementById('profileBtn');account.querySelector('.avatar').textContent='👤';account.querySelector('small').textContent=lang==='bn'?'স্বাগতম':'Welcome';account.querySelector('b').textContent=lang==='bn'?'আমার অ্যাকাউন্ট':'My Account';
  document.getElementById('walletBalance').textContent='৳ 0.00';document.getElementById('walletModalBalance').textContent='৳ 0.00';const hb=document.getElementById('headerWalletBalance');if(hb)hb.textContent='৳ 0.00';
  document.getElementById('depositHistory').innerHTML='<p class="muted">Add Money history দেখতে Google Login করুন।</p>';
  document.getElementById('adminShortcut').classList.add('hidden');isWalletAdmin=false;
}
function formatTaka(value){return '৳ '+Number(value||0).toLocaleString('en-BD',{minimumFractionDigits:2,maximumFractionDigits:2});}
async function ensureWalletUser(user){
  const ref=db.collection('users').doc(user.uid), snap=await ref.get();
  if(!snap.exists) await ref.set({uid:user.uid,name:user.displayName||'',email:user.email||'',photoURL:user.photoURL||'',balance:0,createdAt:firebase.firestore.FieldValue.serverTimestamp()});
  const adminSnap=await db.collection('admins').doc(user.uid).get();isWalletAdmin=adminSnap.exists;
  document.getElementById('adminShortcut').classList.toggle('hidden',!isWalletAdmin);
  db.collection('users').doc(user.uid).onSnapshot(doc=>{
    const balance=doc.exists?Number(doc.data().balance||0):0;
    document.getElementById('walletBalance').textContent=formatTaka(balance);
    document.getElementById('walletModalBalance').textContent=formatTaka(balance);
    const headerBalance=document.getElementById('headerWalletBalance');if(headerBalance)headerBalance.textContent=formatTaka(balance);const profileBalance=document.getElementById('profileBalance');if(profileBalance)profileBalance.textContent=formatTaka(balance);const checkoutBalance=document.getElementById('checkoutWalletBalance');if(checkoutBalance)checkoutBalance.textContent=formatTaka(balance);const checkoutOption=document.getElementById('checkoutWalletOption');if(checkoutOption)checkoutOption.textContent=formatTaka(balance)+' available';
  },err=>{console.error(err);notify('Wallet balance load হয়নি। Firestore rules পরীক্ষা করুন।')});
}
function loadDepositHistory(){
  if(!currentUser||!db)return;
  db.collection('depositRequests').where('uid','==',currentUser.uid).limit(30).get().then(snap=>{
    if(snap.empty){document.getElementById('depositHistory').innerHTML='<p class="muted">এখনো কোনো Add Money অনুরোধ নেই।</p>';return;}
    const rows=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));
    document.getElementById('depositHistory').innerHTML=rows.map(r=>'<div class="deposit-row"><div><b>'+escapeText(r.method)+' · '+formatTaka(r.amount)+'</b><small>TrxID: '+escapeText(r.trxId)+'</small></div><span class="status-'+escapeText(r.status)+'">'+statusLabel(r.status)+'</span></div>').join('');
  }).catch(err=>{console.error(err);document.getElementById('depositHistory').innerHTML='<p class="muted">History load হয়নি। Firestore rules পরীক্ষা করুন।</p>';});
}
function escapeText(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function statusLabel(status){return status==='approved'?'Completed':status==='processing'?'Processing':status==='rejected'?'Rejected':'Pending';}
let adminDepositFilter='pending';
async function loadAdminDeposits(){if(!isWalletAdmin)return;const host=document.getElementById('adminDepositList');host.innerHTML='<p class="muted">লোড হচ্ছে...</p>';try{const snap=await db.collection('depositRequests').limit(150).get();let rows=snap.docs.map(d=>({id:d.id,...d.data()}));rows=rows.filter(r=>adminDepositFilter==='completed'?r.status==='approved':r.status===adminDepositFilter).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));host.innerHTML=rows.length?rows.map(r=>'<div class="admin-deposit-row"><b>'+escapeText(r.name||r.email||r.uid)+'</b><small>'+escapeText(r.method)+' · '+formatTaka(r.amount)+' · TrxID: '+escapeText(r.trxId)+'</small><small>'+statusLabel(r.status)+'</small><div>'+(r.status==='pending'?'<button data-processing="'+r.id+'">Processing</button><button data-complete="'+r.id+'">Complete & Add Balance</button><button data-reject="'+r.id+'">Reject</button>':r.status==='processing'?'<button data-complete="'+r.id+'">Complete & Add Balance</button><button data-reject="'+r.id+'">Reject</button>':'')+'</div></div>').join(''):'<p class="muted">এই স্ট্যাটাসে কোনো request নেই।</p>';host.querySelectorAll('[data-processing]').forEach(b=>b.onclick=()=>reviewDeposit(b.dataset.processing,'processing'));host.querySelectorAll('[data-complete]').forEach(b=>b.onclick=()=>reviewDeposit(b.dataset.complete,'approved'));host.querySelectorAll('[data-reject]').forEach(b=>b.onclick=()=>reviewDeposit(b.dataset.reject,'rejected'))}catch(err){host.textContent='Admin list load হয়নি: '+escapeText(err.code||err.message)}}
async function reviewDeposit(id,next){if(!isWalletAdmin||!currentUser)return;try{await db.runTransaction(async tx=>{const ref=db.collection('depositRequests').doc(id),snap=await tx.get(ref);if(!snap.exists||!['pending','processing'].includes(snap.data().status))throw Error('Already processed');const req=snap.data();if(next==='approved'){const ur=db.collection('users').doc(req.uid),us=await tx.get(ur);if(!us.exists)throw Error('Wallet missing');const amount=Number(req.amount);tx.update(ur,{balance:Number(us.data().balance||0)+amount,lastDepositRequestId:id,updatedAt:firebase.firestore.FieldValue.serverTimestamp()})}tx.update(ref,{status:next,reviewedAt:firebase.firestore.FieldValue.serverTimestamp(),reviewedBy:currentUser.uid})});notify('Add Money status updated.');loadAdminDeposits();loadDepositHistory()}catch(err){notify(err.message||'Update failed')}}
document.getElementById('depositStatusTabs').addEventListener('click',e=>{const b=e.target.closest('[data-deposit-filter]');if(!b)return;adminDepositFilter=b.dataset.depositFilter;document.querySelectorAll('#depositStatusTabs button').forEach(x=>x.classList.toggle('active',x===b));loadAdminDeposits()});

document.getElementById('depositForm').addEventListener('submit',async e=>{
  e.preventDefault();if(!currentUser){notify('আগে Google Login করুন।');return;}
  const amount=Number(document.getElementById('depositAmount').value),trxId=document.getElementById('depositTrxId').value.trim(),method=document.querySelector('input[name="paymentMethod"]:checked')?.value;
  if(!Number.isFinite(amount)||amount<10||amount>50000){notify('১০ থেকে ৫০,০০০ টাকার মধ্যে Amount দিন।');return;}
  if(trxId.length<6){notify('সঠিক TrxID দিন।');return;}
  const btn=document.getElementById('depositSubmit');btn.disabled=true;btn.textContent='জমা হচ্ছে...';
  try{
    await db.collection('depositRequests').doc(trxId.toUpperCase()).set({uid:currentUser.uid,name:currentUser.displayName||'',email:currentUser.email||'',amount,method,accountNumber:'01622122011',accountType:'Personal',trxId:trxId.toUpperCase(),status:'pending',createdAt:firebase.firestore.FieldValue.serverTimestamp()});
    e.target.reset();notify('অনুরোধ জমা হয়েছে। যাচাই শেষে ব্যালেন্স যোগ হবে।');loadDepositHistory();
  }catch(err){console.error(err);notify('জমা হয়নি: '+(err.code||err.message));}
  finally{btn.disabled=false;btn.textContent='TrxID জমা দিন';}
});
document.getElementById('googleLoginBtn').addEventListener('click',async()=>{
  if(!firebaseReady){notify('Firebase চালু হয়নি। Configuration পরীক্ষা করুন।');return;}
  try{const provider=new firebase.auth.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});await firebase.auth().signInWithPopup(provider);notify('Google Login সফল হয়েছে!');}
  catch(err){console.error(err);notify('লগইন সম্পন্ন হয়নি: '+(err.code||'আবার চেষ্টা করুন'));}
});
document.getElementById('signOutBtn').addEventListener('click',async()=>{if(firebaseReady){try{await firebase.auth().signOut();notify('লগআউট হয়েছে।')}catch(e){notify('Could not sign out.')}}});
document.querySelectorAll('[data-profile-action]').forEach(btn=>btn.addEventListener('click',()=>{const action=btn.dataset.profileAction;closeProfile();if(action==='wallet')openWallet();else if(action==='support')openSupport();else if(action==='settings')openAccountSettings();else if(action==='whatsapp')openWhatsAppConnection();else notify('This section is not available yet.')}));
if(window.firebase){
  try{
    if(!firebase.apps.length)firebase.initializeApp(firebaseConfig);
    firebaseReady=true;db=firebase.firestore();
    firebase.auth().onAuthStateChanged(async user=>{
      currentUser=user;
      if(user){showSignedIn(user);try{await ensureWalletUser(user);loadDepositHistory();}catch(err){console.error(err);notify('Wallet setup হয়নি: '+(err.code||err.message));}}
      else showSignedOut();
    });
    document.getElementById('authConfigNote').classList.add('hidden');
  }catch(err){console.error('Firebase init error:',err);firebaseReady=false;}
}

document.querySelectorAll('[data-open-policy]').forEach(a=>a.addEventListener('click',e=>{
 e.preventDefault();const type=a.dataset.openPolicy,host=document.getElementById('policyContent'),title=document.getElementById('policyTitle');
 title.textContent=type==='terms'?'Terms & Conditions':'Refund Policy';
 host.innerHTML=type==='terms'
 ? '<h3>Orders & Payment</h3><p>Orders are processed after payment verification. Please provide accurate account details and review your order before submitting it.</p><h3>Digital Delivery</h3><p>Delivery time may vary by product and supplier availability. Order status is available in your account.</p><h3>Customer Responsibilities</h3><p>You are responsible for entering correct Player IDs, usernames, email addresses and other required details. Upgrader BD is not responsible for delivery to incorrect details supplied by the customer.</p><h3>Support</h3><p>For help, contact support@upgrader.com.bd with your order reference.</p>'
 : '<h3>Digital Products</h3><p>Completed or successfully delivered digital orders are generally not eligible for a refund because digital products may be delivered or redeemed immediately.</p><h3>Eligible Cases</h3><p>If an order is not delivered, duplicated, or a verified technical issue prevents delivery, contact support. We will review the order and may arrange a replacement or refund where appropriate.</p><h3>Incorrect Details</h3><p>Refunds may not be available when an order was processed using incorrect details supplied by the customer.</p><h3>Request a Review</h3><p>Email support@upgrader.com.bd with your order ID and a description of the issue.</p>';
 const panel=document.getElementById('policyOverlay');panel.classList.add('open');panel.setAttribute('aria-hidden','false');
}));
document.querySelectorAll('[data-close-policy]').forEach(b=>b.addEventListener('click',()=>{const p=document.getElementById('policyOverlay');p.classList.remove('open');p.setAttribute('aria-hidden','true')}));

(()=>{const panel=document.getElementById('aiSupportPanel'),launcher=document.getElementById('aiSupportLauncher'),close=document.getElementById('aiSupportClose'),form=document.getElementById('aiSupportForm'),input=document.getElementById('aiSupportInput'),messages=document.getElementById('aiChatMessages');if(!panel)return;const history=[];const open=()=>{panel.classList.add('open');panel.setAttribute('aria-hidden','false');launcher.classList.add('hidden');input.focus()};const shut=()=>{panel.classList.remove('open');panel.setAttribute('aria-hidden','true');launcher.classList.remove('hidden')};launcher.addEventListener('click',open);close.addEventListener('click',shut);function bubble(text,who){const el=document.createElement('div');el.className='ai-chat-bubble '+who;el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight;return el}form.addEventListener('submit',async e=>{e.preventDefault();const message=input.value.trim();if(!message)return;input.value='';bubble(message,'user');history.push({role:'user',content:message});const wait=bubble('Thinking…','assistant');const send=form.querySelector('button');send.disabled=true;try{const res=await fetch('/api/support',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history.slice(-8)})});const data=await res.json();if(!res.ok)throw new Error(data.error||'Support is temporarily unavailable.');wait.textContent=data.reply||'Sorry, I could not prepare a reply.';history.push({role:'assistant',content:wait.textContent})}catch(err){wait.textContent=err.message||'Please contact support@upgrader.com.bd.'}finally{send.disabled=false}})})();
