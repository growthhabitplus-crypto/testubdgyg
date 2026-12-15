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
document.getElementById('langBtn').onclick=()=>{lang=lang==='bn'?'en':'bn';setLanguage()};document.getElementById('searchInput').addEventListener('input',render);document.getElementById('cartBtn').onclick=()=>notify(lang==='bn'?`আপনার কার্টে ${cart}টি ডেমো পণ্য আছে।`:`Your cart has ${cart} demo item(s).`);document.getElementById('menuBtn').onclick=()=>document.getElementById('mainNav').classList.toggle('open');document.getElementById('profileBtn').onclick=()=>openProfile();document.getElementById('addMoneyBtn').onclick=()=>notify(lang==='bn'?'ওয়ালেট ও পেমেন্ট সুবিধা এখনো ডেমো পর্যায়ে।':'Wallet and payment are demo-only for now.');document.getElementById('bottomAdd').onclick=e=>{e.preventDefault();document.getElementById('addMoneyBtn').click()};document.getElementById('bottomProfile').onclick=e=>{e.preventDefault();openProfile()};document.getElementById('ordersNav').onclick=e=>{e.preventDefault();notify(lang==='bn'?'অর্ডার হিস্ট্রি পরবর্তী ধাপে যুক্ত হবে।':'Order history will be added in the next phase.')};document.querySelector('.announce-close').onclick=()=>document.querySelector('.announcement').remove();document.getElementById('year').textContent=new Date().getFullYear();render();renderMore();

// V4 promotional carousel: auto-advance, arrows and pagination dots
(()=>{const slides=[...document.querySelectorAll('.hero-slide')],dots=[...document.querySelectorAll('.slide-dot')];if(!slides.length)return;let index=0,timer;const show=n=>{index=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle('active',i===index));dots.forEach((d,i)=>d.classList.toggle('active',i===index));};const restart=()=>{clearInterval(timer);timer=setInterval(()=>show(index+1),4500)};document.getElementById('slidePrev')?.addEventListener('click',()=>{show(index-1);restart()});document.getElementById('slideNext')?.addEventListener('click',()=>{show(index+1);restart()});dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);restart()}));const hero=document.querySelector('.hero-banner');hero?.addEventListener('mouseenter',()=>clearInterval(timer));hero?.addEventListener('mouseleave',restart);document.addEventListener('visibilitychange',()=>document.hidden?clearInterval(timer):restart());show(0);restart()})();
// Fallback keeps the brand mark area visible if the logo asset path is incorrect.
document.querySelectorAll('.brand img, footer img').forEach(img=>img.addEventListener('error',()=>{img.style.display='none';const fallback=document.createElement('strong');fallback.className='logo-text-fallback';fallback.textContent='Upgrader BD';img.parentElement.appendChild(fallback)}));


// Customer profile + Google sign-in (Firebase Authentication)
const firebaseConfig = {
  apiKey: "PASTE_YOUR_FIREBASE_API_KEY",
  authDomain: "PASTE_YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_YOUR_PROJECT_ID",
  appId: "PASTE_YOUR_FIREBASE_APP_ID"
};
let firebaseReady = false;
const profileOverlay = document.getElementById('profileOverlay');
function openProfile(){profileOverlay.classList.add('open');profileOverlay.setAttribute('aria-hidden','false');document.body.classList.add('profile-open');}
function closeProfile(){profileOverlay.classList.remove('open');profileOverlay.setAttribute('aria-hidden','true');document.body.classList.remove('profile-open');}
document.querySelectorAll('[data-close-profile]').forEach(el=>el.addEventListener('click',closeProfile));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeProfile()});
function showSignedIn(user){
  document.getElementById('profileGuest').classList.add('hidden');
  document.getElementById('profileUser').classList.remove('hidden');
  document.getElementById('signedName').textContent=user.displayName||'Upgrader BD Customer';
  document.getElementById('signedEmail').textContent=user.email||'';
  const avatar=document.getElementById('signedAvatar');
  if(user.photoURL){avatar.src=user.photoURL;avatar.style.display='block'}else{avatar.style.display='none'}
  const account=document.getElementById('profileBtn');
  account.querySelector('.avatar').textContent='✓';
  account.querySelector('small').textContent=lang==='bn'?'অ্যাকাউন্ট':'Account';
  account.querySelector('b').textContent=(user.displayName||'My Profile').split(' ')[0];
  document.getElementById('authConfigNote').classList.add('hidden');
}
function showSignedOut(){
  document.getElementById('profileGuest').classList.remove('hidden');
  document.getElementById('profileUser').classList.add('hidden');
  const account=document.getElementById('profileBtn');
  account.querySelector('.avatar').textContent='👤';
  account.querySelector('small').textContent=lang==='bn'?'স্বাগতম':'Welcome';
  account.querySelector('b').textContent=lang==='bn'?'আমার অ্যাকাউন্ট':'My Account';
}
function hasFirebaseConfig(){return firebaseConfig.apiKey!=='PASTE_YOUR_FIREBASE_API_KEY'&&firebaseConfig.projectId!=='PASTE_YOUR_PROJECT_ID'}
if(window.firebase&&hasFirebaseConfig()){
  try{
    if(!firebase.apps.length)firebase.initializeApp(firebaseConfig);
    firebaseReady=true;
    firebase.auth().onAuthStateChanged(user=>user?showSignedIn(user):showSignedOut());
    document.getElementById('authConfigNote').classList.add('hidden');
  }catch(err){console.error('Firebase init error:',err)}
}
document.getElementById('googleLoginBtn').addEventListener('click',async()=>{
  if(!firebaseReady){notify(lang==='bn'?'Google Login চালু করতে Firebase Configuration যোগ করতে হবে।':'Add Firebase configuration to enable Google sign-in.');return;}
  try{const provider=new firebase.auth.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});await firebase.auth().signInWithPopup(provider);notify(lang==='bn'?'Google Login সফল হয়েছে!':'Google sign-in successful!');}
  catch(err){console.error(err);notify(lang==='bn'?'লগইন সম্পন্ন হয়নি: '+(err.code||'আবার চেষ্টা করুন'):'Sign-in failed: '+(err.code||'Please try again'));}
});
document.getElementById('signOutBtn').addEventListener('click',async()=>{if(firebaseReady){try{await firebase.auth().signOut();notify(lang==='bn'?'লগআউট হয়েছে।':'You are signed out.')}catch(e){notify('Could not sign out.')}}});
document.querySelectorAll('[data-profile-action]').forEach(btn=>btn.addEventListener('click',()=>{const action=btn.dataset.profileAction;closeProfile();if(action==='wallet')document.getElementById('addMoneyBtn').click();else if(action==='support')document.getElementById('support').scrollIntoView({behavior:'smooth'});else notify(lang==='bn'?'এই সুবিধাটি পরবর্তী আপডেটে চালু হবে।':'This feature will be enabled in a future update.')}));
