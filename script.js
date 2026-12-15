const products=[
{id:1,image:'assets/freefire-diamonds.jpg',icon:'💎',art:'DIAMOND TOPUP',className:'ff',type:'FREE FIRE',en:'Free Fire Diamonds',bn:'ফ্রি ফায়ার ডায়মন্ড',descEn:'In-game diamond top-up demo',descBn:'ইন-গেম ডায়মন্ড টপ-আপ ডেমো',price:99},
{id:2,image:'assets/freefire-diamonds.jpg',icon:'⚡',art:'WEEKLY',className:'weekly',type:'FREE FIRE',en:'Weekly Membership',bn:'উইকলি মেম্বারশিপ',descEn:'Weekly membership demo item',descBn:'উইকলি মেম্বারশিপ ডেমো পণ্য',price:165},
{id:3,image:'assets/freefire-diamonds.jpg',icon:'🎟️',art:'LEVEL UP PASS',className:'pass',type:'FREE FIRE',en:'Level Up Pass',bn:'লেভেল আপ পাস',descEn:'Level-up pass demo item',descBn:'লেভেল আপ পাস ডেমো পণ্য',price:210},
{id:4,image:'assets/pubg-uc.jpg',icon:'🪙',art:'PUBG UC',className:'pubg',type:'PUBG MOBILE',en:'PUBG UC',bn:'PUBG UC',descEn:'Unknown Cash top-up demo',descBn:'UC টপ-আপ ডেমো পণ্য',price:120},
{id:5,image:'assets/google-play.jpg',icon:'▶️',art:'GOOGLE PLAY',className:'google',type:'GIFT CARD',en:'Google Play Gift Card',bn:'গুগল প্লে গিফট কার্ড',descEn:'Digital gift card demo',descBn:'ডিজিটাল গিফট কার্ড ডেমো',price:550},
{id:6,image:'assets/netflix.jpg',icon:'N',art:'NETFLIX',className:'netflix',type:'ENTERTAINMENT',en:'Netflix Subscription',bn:'নেটফ্লিক্স সাবস্ক্রিপশন',descEn:'Streaming plan demo',descBn:'স্ট্রিমিং প্ল্যান ডেমো',price:199},
{id:7,image:'assets/spotify.jpg',icon:'♫',art:'SPOTIFY',className:'spotify',type:'ENTERTAINMENT',en:'Spotify Premium',bn:'স্পটিফাই প্রিমিয়াম',descEn:'Music subscription demo',descBn:'মিউজিক সাবস্ক্রিপশন ডেমো',price:149},
{id:8,image:'assets/canva-pro.jpg',icon:'✦',art:'CANVA PRO',className:'canva',type:'SOFTWARE',en:'Canva Pro',bn:'ক্যানভা প্রো',descEn:'Design tool subscription demo',descBn:'ডিজাইন টুল সাবস্ক্রিপশন ডেমো',price:249}
];
const more=[['🎬','YouTube Premium','ইউটিউব প্রিমিয়াম','Entertainment'],['🎮','Game Credits','গেম ক্রেডিট','Gaming'],['📱','Social Media Services','সোশ্যাল মিডিয়া সার্ভিস','Social'],['💳','Digital Gift Cards','ডিজিটাল গিফট কার্ড','Gift Cards']];
let lang='bn',cart=0;const grid=document.getElementById('productGrid'),moreGrid=document.getElementById('moreGrid');
function money(n){return '৳'+n.toLocaleString('en-US')}
function render(){const q=(document.getElementById('searchInput')?.value||'').toLowerCase();grid.innerHTML='';products.filter(p=>(p.en+' '+p.bn+' '+p.type+' '+p.art).toLowerCase().includes(q)).forEach(p=>{const d=document.createElement('article');d.className='product';d.innerHTML=`<div class="product-art ${p.className}"><img class="product-photo" src="${p.image}" alt="${p.en} demo artwork" loading="lazy" onerror="this.style.display='none'"><span class="art-name">${p.art}</span><span class="art-tag">UPGRADER BD</span></div><div class="product-info"><span class="product-type">${p.type}</span><h4>${lang==='bn'?p.bn:p.en}</h4><p>${lang==='bn'?p.descBn:p.descEn}</p><div class="product-foot"><span class="product-price">${money(p.price)}<small>${lang==='bn'?'ডেমো মূল্য':'Demo price'}</small></span><button class="add-btn" data-id="${p.id}">${lang==='bn'?'কার্টে যোগ':'Add to cart'} ＋</button></div></div>`;d.querySelector('button').onclick=()=>{cart++;document.getElementById('cartCount').textContent=cart;notify(lang==='bn'?'ডেমো পণ্য কার্টে যোগ হয়েছে।':'Demo item added to cart.');};grid.appendChild(d)});if(!grid.children.length)grid.innerHTML=`<p class="empty">${lang==='bn'?'কোনো পণ্য পাওয়া যায়নি।':'No products found.'}</p>`;}
function renderMore(){moreGrid.innerHTML=more.map(m=>`<div class="mini-product"><i>${m[0]}</i><span><b>${lang==='bn'?m[2]:m[1]}</b><small>${m[3]}</small></span></div>`).join('')}
function notify(s){const t=document.getElementById('toast');t.textContent=s;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),2300)}
function setLanguage(){document.documentElement.lang=lang;document.body.lang=lang;document.querySelectorAll('[data-en]').forEach(el=>{el.innerHTML=el.dataset[lang]});document.querySelectorAll('[data-en-placeholder]').forEach(el=>el.placeholder=el.dataset[lang+'Placeholder']);document.getElementById('langBtn').textContent=lang==='bn'?'🇧🇩 বাংলা⌄':'🇬🇧 EN⌄';render();renderMore()}
document.getElementById('langBtn').onclick=()=>{lang=lang==='bn'?'en':'bn';setLanguage()};document.getElementById('searchInput').addEventListener('input',render);document.getElementById('cartBtn').onclick=()=>notify(lang==='bn'?`আপনার কার্টে ${cart}টি ডেমো পণ্য আছে।`:`Your cart has ${cart} demo item(s).`);document.getElementById('menuBtn').onclick=()=>document.getElementById('mainNav').classList.toggle('open');document.getElementById('profileBtn').onclick=()=>openProfile();document.getElementById('addMoneyBtn').onclick=()=>{if(!currentUser){openProfile();notify('Add Money করতে আগে Google Login করুন।');return;}openWallet();};document.getElementById('bottomAdd').onclick=e=>{e.preventDefault();document.getElementById('addMoneyBtn').click()};document.getElementById('bottomProfile').onclick=e=>{e.preventDefault();openProfile()};document.getElementById('ordersNav').onclick=e=>{e.preventDefault();notify(lang==='bn'?'অর্ডার হিস্ট্রি পরবর্তী ধাপে যুক্ত হবে।':'Order history will be added in the next phase.')};document.querySelector('.announce-close').onclick=()=>document.querySelector('.announcement').remove();document.getElementById('year').textContent=new Date().getFullYear();render();renderMore();

// V4 promotional carousel: auto-advance, arrows and pagination dots
(()=>{const slides=[...document.querySelectorAll('.hero-slide')],dots=[...document.querySelectorAll('.slide-dot')];if(!slides.length)return;let index=0,timer;const show=n=>{index=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle('active',i===index));dots.forEach((d,i)=>d.classList.toggle('active',i===index));};const restart=()=>{clearInterval(timer);timer=setInterval(()=>show(index+1),4500)};document.getElementById('slidePrev')?.addEventListener('click',()=>{show(index-1);restart()});document.getElementById('slideNext')?.addEventListener('click',()=>{show(index+1);restart()});dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);restart()}));const hero=document.querySelector('.hero-banner');hero?.addEventListener('mouseenter',()=>clearInterval(timer));hero?.addEventListener('mouseleave',restart);document.addEventListener('visibilitychange',()=>document.hidden?clearInterval(timer):restart());show(0);restart()})();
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
const walletOverlay=document.getElementById('walletOverlay');\nconst adminOverlay=document.getElementById('adminOverlay');
function openProfile(){profileOverlay.classList.add('open');profileOverlay.setAttribute('aria-hidden','false');document.body.classList.add('profile-open');}
function closeProfile(){profileOverlay.classList.remove('open');profileOverlay.setAttribute('aria-hidden','true');document.body.classList.remove('profile-open');}
function openWallet(){walletOverlay.classList.add('open');walletOverlay.setAttribute('aria-hidden','false');document.body.classList.add('profile-open');loadDepositHistory();}\nfunction openAdminPanel(){if(!currentUser||!isWalletAdmin){notify('Admin access প্রয়োজন।');return;}adminOverlay.classList.add('open');adminOverlay.setAttribute('aria-hidden','false');document.body.classList.add('profile-open');document.getElementById('adminSignedName').textContent=currentUser.displayName||'Administrator';document.getElementById('adminSignedEmail').textContent=currentUser.email||'';loadAdminDeposits();}\nfunction closeAdminPanel(){adminOverlay.classList.remove('open');adminOverlay.setAttribute('aria-hidden','true');document.body.classList.remove('profile-open');}
function closeWallet(){walletOverlay.classList.remove('open');walletOverlay.setAttribute('aria-hidden','true');document.body.classList.remove('profile-open');}
document.querySelectorAll('[data-close-profile]').forEach(el=>el.addEventListener('click',closeProfile));
document.querySelectorAll('[data-close-wallet]').forEach(el=>el.addEventListener('click',closeWallet));\ndocument.querySelectorAll('[data-close-admin]').forEach(el=>el.addEventListener('click',closeAdminPanel));\ndocument.getElementById('adminShortcut').addEventListener('click',()=>{closeProfile();openAdminPanel();});\ndocument.getElementById('refreshAdminDeposits').addEventListener('click',loadAdminDeposits);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeProfile();closeWallet();closeAdminPanel();}});
function showSignedIn(user){
  document.getElementById('profileGuest').classList.add('hidden');document.getElementById('profileUser').classList.remove('hidden');
  document.getElementById('signedName').textContent=user.displayName||'Upgrader BD Customer';document.getElementById('signedEmail').textContent=user.email||'';
  const avatar=document.getElementById('signedAvatar');if(user.photoURL){avatar.src=user.photoURL;avatar.style.display='block'}else avatar.style.display='none';
  const account=document.getElementById('profileBtn');account.querySelector('.avatar').textContent='✓';account.querySelector('small').textContent=lang==='bn'?'অ্যাকাউন্ট':'Account';account.querySelector('b').textContent=(user.displayName||'My Profile').split(' ')[0];
  document.getElementById('authConfigNote').classList.add('hidden');
}
function showSignedOut(){
  document.getElementById('profileGuest').classList.remove('hidden');document.getElementById('profileUser').classList.add('hidden');
  const account=document.getElementById('profileBtn');account.querySelector('.avatar').textContent='👤';account.querySelector('small').textContent=lang==='bn'?'স্বাগতম':'Welcome';account.querySelector('b').textContent=lang==='bn'?'আমার অ্যাকাউন্ট':'My Account';
  document.getElementById('walletBalance').textContent='৳ 0.00';document.getElementById('walletModalBalance').textContent='৳ 0.00';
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
function statusLabel(status){return status==='approved'?'Approved':status==='rejected'?'Rejected':'Pending';}
async function loadAdminDeposits(){
  if(!isWalletAdmin)return;
  const host=document.getElementById('adminDepositList');host.innerHTML='<p class="muted">লোড হচ্ছে...</p>';
  try{
    const snap=await db.collection('depositRequests').where('status','==','pending').limit(50).get();
    if(snap.empty){host.innerHTML='<p class="muted">Pending request নেই।</p>';return;}
    host.innerHTML=snap.docs.map(d=>{const r=d.data();return '<div class="admin-deposit-row" data-request="'+d.id+'"><b>'+escapeText(r.name||r.email||r.uid)+'</b><small>'+escapeText(r.method)+' · '+formatTaka(r.amount)+' · TrxID: '+escapeText(r.trxId)+'</small><div><button data-approve="'+d.id+'">Approve</button><button data-reject="'+d.id+'">Reject</button></div></div>';}).join('');
    host.querySelectorAll('[data-approve]').forEach(b=>b.onclick=()=>reviewDeposit(b.dataset.approve,true));
    host.querySelectorAll('[data-reject]').forEach(b=>b.onclick=()=>reviewDeposit(b.dataset.reject,false));
  }catch(err){console.error(err);document.getElementById('adminPendingCount').textContent='!';host.innerHTML='<p class="muted">Admin list load হয়নি: '+escapeText(err.code||err.message)+'</p>';}
}
async function reviewDeposit(id,approve){
  if(!isWalletAdmin||!currentUser)return;
  try{
    await db.runTransaction(async tx=>{
      const reqRef=db.collection('depositRequests').doc(id);
      const reqSnap=await tx.get(reqRef);
      if(!reqSnap.exists||reqSnap.data().status!=='pending')throw new Error('এই অনুরোধটি ইতিমধ্যে প্রসেস হয়েছে।');
      const req=reqSnap.data();
      const userRef=db.collection('users').doc(req.uid);
      const userSnap=await tx.get(userRef);
      if(!userSnap.exists)throw new Error('Customer wallet পাওয়া যায়নি।');
      if(approve){
        const oldBalance=Number(userSnap.data().balance||0);
        const amount=Number(req.amount);
        if(!Number.isSafeInteger(amount)||amount<10||amount>50000)throw new Error('Invalid deposit amount.');
        tx.update(userRef,{
          balance:oldBalance+amount,
          lastDepositRequestId:id,
          updatedAt:firebase.firestore.FieldValue.serverTimestamp()
        });
      }
      tx.update(reqRef,{
        status:approve?'approved':'rejected',
        reviewedAt:firebase.firestore.FieldValue.serverTimestamp(),
        reviewedBy:currentUser.uid
      });
    });
    notify(approve?'Deposit approved; balance updated.':'Deposit rejected.');
    loadAdminDeposits();
    loadDepositHistory();
  }catch(err){console.error(err);notify(err.message||'Request update হয়নি।');}
}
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
document.querySelectorAll('[data-profile-action]').forEach(btn=>btn.addEventListener('click',()=>{const action=btn.dataset.profileAction;closeProfile();if(action==='wallet')openWallet();else if(action==='support')document.getElementById('support').scrollIntoView({behavior:'smooth'});else notify('এই সুবিধাটি পরবর্তী আপডেটে চালু হবে।')}));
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
