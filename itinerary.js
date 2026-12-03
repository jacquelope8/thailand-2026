
const days=[['08','Departure','Fly from San Antonio (local US time)'],['09','In transit','International travel'],['10','Bangkok','Arrive Bangkok','Private airport transfer — verify booking','Banyan Tree Bangkok','Rest and dinner — Saffron at Banyan Tree, optional; not booked'],['11','Bangkok','Grand Palace / Emerald Buddha — verify access','Wat Pho / Sleeping Buddha','Wat Arun / Temple of Dawn'],['12','Bangkok','Spa or massage — optional','Shopping: Loft, UNIQLO or DON DON DONKI — optional','19:00 Hikiniku to Come — reserved; branch to verify'],['13','Patong','Transfer to DMK airport','Fly DMK → Phuket — time to verify','Check in at Dinso Resort & Villas'],['14','Patong','Resort relaxation','Massage — optional'],['15','Patong','06:00 Big Buddha sunrise — proposed; verify access','Wat Chalong / Golden Pagoda'],['16','Patong','Phuket Pearl farm and shop — proposed','Phuket Elephant Sanctuary — proposed, not booked; observation only'],['17','Laguna','Transfer to Angsana Laguna Phuket','Check in and relax'],['18','EDC','Hair appointment — not booked','Beach and festival preparation','EDC Thailand — Day 1; festival times to verify'],['19','EDC','Hair appointment — not booked','EDC Thailand — Day 2; festival times to verify'],['20','EDC','Relax before festival','EDC Thailand — Day 3; festival times to verify'],['21','Bangkok','Fly Phuket → DMK — time to verify','Transfer to Ammata Lanta Resort'],['22','Return home','Transfer to BKK airport','12:45 Depart Bangkok']];
const hotels=[['Banyan Tree Bangkok','Dec 10–13','21/100 South Sathorn Road, Bangkok'],['Dinso Resort & Villas Phuket','Dec 13–17','Patong, Phuket'],['Angsana Laguna Phuket','Dec 17–21','Laguna, Phuket'],['Ammata Lanta Resort','Dec 21–22','Near Suvarnabhumi Airport — booking status to verify']];const temples=[['Emerald Buddha Temple','Wat Phra Kaew · วัดพระแก้ว','Royal temple within the Grand Palace, established in 1782.'],['Sleeping Buddha','Wat Pho · วัดโพธิ์','Known for its 46-meter reclining Buddha and traditional massage heritage.'],['Porcelain Tower / Temple of Dawn','Wat Arun · วัดอรุณ','Riverside temple famous for its porcelain-decorated central prang.'],['Golden Pagoda','Wat Chalong · วัดฉลอง','Phuket temple honoring revered monks Luang Pho Chaem and Luang Pho Chuang.'],['Giant White Buddha','Big Buddha Phuket · พระใหญ่ภูเก็ต','White marble-clad hilltop Buddha; access must be verified.']];
const photos=[["Elephant sanctuary", "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/c5/31/b4/photo2jpg.jpg?h=1100&s=1&w=1100", "https://www.tripadvisor.ru/Attraction_Review-g2315811-d13399787-Reviews-Phuket_Elephant_Sanctuary-Pa_Khlok_Thalang_District_Phuket.html", "Phuket Elephant Sanctuary — reference photo, proposed venue"], ["Saffron", "https://www.banyantree.com/_next/image?q=75&url=https%3A%2F%2Fwww.banyantree.com%2Fassets%2F2023-06%2FSaffron+Food_R.jpg&w=2048", "https://www.banyantree.com/thailand/bangkok/dining/saffron", "Saffron Thai cuisine — official hotel photo"],["Banyan", "https://cdn.myfunnow.com/imgs/product/eatigo/1267_35.jpg", "https://eatigo.com/en/branches/3371317486679", "Banyan Tree Bangkok rooftop — Eatigo"], ["Dinso", "https://digital.ihg.com/is/image/ihg/independent--sphc--phuket-8439420406-2x1", "https://www.ihg.com/vignettecollection/hotels/us/es/phuket/hktvt/hoteldetail", "Dinso villas — IHG"], ["Angsana", "https://www.angsana.com/assets/2023-07/AngsanaLaguna-phuket-overview-blue-pool%20%28Large%29_0.jpg", "https://www.angsana.com/thailand/laguna-phuket/gallery", "Angsana Laguna — official gallery"], ["Ammata", "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/17/2a/9e/20191121-132831-largejpg.jpg?h=-1&s=1&w=1000", "https://www.tripadvisor.com/Hotel_Review-g667499-d8771840-Reviews-Ammata_Lanta_Resort-Racha_Thewa_Samut_Prakan_Province.html", "Ammata Lanta — Tripadvisor"], ["Emerald Buddha", "https://upload.wikimedia.org/wikipedia/commons/d/da/Wat_Phra_Kaew%2C_Grand_Palace%2C_Bangkok%2C_Thailand.jpg", "https://commons.wikimedia.org/wiki/File:Wat_Phra_Kaew,_Grand_Palace,_Bangkok,_Thailand.jpg", "Wat Phra Kaew — Vyacheslav Argenberg / Wikimedia Commons"], ["Wat Pho|Sleeping Buddha", "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D450%2Cheight%3D450%2Cdpr%3D2/tour_img/848fde6e97be8493c386b5a3ff2f24d7fcd8aa6a6ad13f8debc275e50ee70cdf.jpg", "https://www.getyourguide.com/bangkok-l169/bangkok-grand-palace-wat-pho-and-wat-arun-guided-tour-t840436/", "Wat Pho — GetYourGuide"], ["Wat Arun|Porcelain Tower", "https://upload.wikimedia.org/wikipedia/commons/2/2a/%E0%B9%80%E0%B8%88%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B9%8C%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B2%E0%B8%87%E0%B8%84%E0%B9%8C%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%A3%E0%B8%B8%E0%B8%932.jpg", "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Thailand", "Wat Arun — Wikimedia Commons"], ["Wat Chalong|Golden Pagoda", "https://www.royalcaribbean.com/media-assets/pmc/content/dam/shore-x/phuket-hkt/pk92-best-of-phuket-with-lunch/stock-photo-wat-chalong-temple-in-phuket-thailand-237166816.jpg?w=1920", "https://www.royalcaribbean.com/inspire/asia-phuket-thailand-shore-excursions", "Wat Chalong — Royal Caribbean"], ["Big Buddha|Giant White Buddha", "https://www.trawellino.com/media/images/blog_images/1759453625_N2RsoHKq.jpg", "https://www.trawellino.com/blog/phuket-top-10-things-to-do-in-phuket-thailand-1029", "Big Buddha — Trawellino"], ["Hikiniku", "https://www.bkmagazine.com/wp-content/uploads/2025/07/hikiniku_head_image.jpg", "https://www.bkmagazine.com/food/viral-japanese-hamburg-steak-hikiniku-to-come-finds-first-branch-central-world/", "Hikiniku to Come CentralWorld (reference branch) — BK Magazine"], ["Pearl farm", "https://withlocals-com-res.cloudinary.com/image/upload/w_480%2Ch_270%2Cc_fill%2Cg_auto%2Cq_auto%2Cdpr_3.0%2Cf_auto/77581be352511202be711f91324e88f1", "https://www.withlocals.com/experience/pearl-of-the-andaman-a-journey-to-phuket-s-local-pearl-farm-0b441f17/", "Phuket pearl farming (example tour) — Withlocals"], ["EDC Thailand", "https://as.ainewslabs.com/images/26/01/1769050641ouwcdb0a3b892bf961d3f2670658d442204dbb.jpg", "https://thaitimes.com/edc-thailand-secures-long-term-future-with-insomniac-s-multi-year-commitment-and-major-2026-expansion", "Past EDC Thailand festival — Thai Times"]];const picture=n=>{const p=photos.find(x=>new RegExp(x[0],"i").test(n));return p?`<figure class="location-photo"><img src="${p[1]}" alt="${p[3]}" loading="lazy"><figcaption><a href="${p[2]}" target="_blank" rel="noopener">${p[3]} · Photo source</a></figcaption></figure>`:""};const map=s=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s+' Thailand');const link=s=>`<a target="_blank" rel="noopener" href="${map(s)}">Map & directions ↗</a>`;const read=k=>localStorage.getItem(k);const write=(k,v)=>localStorage.setItem(k,v);const schedule = document.querySelector('#schedule');
const dates = document.querySelector('#dates');
function activityRow(item, key) {
  const row = document.createElement('div');
  row.className = 'activity-row';
  const title = document.createElement('p');
  title.textContent = item;
  const button = document.createElement('button');
  button.className = 'activity-toggle';
  button.type = 'button';
  button.setAttribute('aria-label', 'Complete ' + item);
  function show(completed) {
    button.setAttribute('aria-pressed', String(completed));
    button.textContent = completed ? '✓ Done' : 'Mark done';
  }
  show(read(key) === '1');
  button.onclick = () => {
    const completed = button.getAttribute('aria-pressed') !== 'true';
    write(key, completed ? '1' : '0');
    show(completed);
    tick();
  };
  row.append(title, button);
  return row;
}
for (const [day, place, ...items] of days) {
  const article = document.createElement('article');
  article.id = 'day' + day;
  article.className = place === 'EDC' ? 'day-card edc' : 'day-card';
  article.dataset.day = day;
  const date = document.createElement('a');
  date.className = 'date';
  date.href = '#' + article.id;
  date.setAttribute('aria-label', 'December ' + Number(day) + ', ' + place);
  date.innerHTML = `Dec<strong>${Number(day)}</strong>`;
  dates.append(date);

  article.innerHTML = `<div class="day-cover">
    <img src="assets/carnival/dec-${Number(day)}.webp" alt="" loading="lazy">
    <span>December ${Number(day)}</span>
  </div><div class="day-body"><h3>${place}</h3></div>`;
  const body = article.querySelector('.day-body');
  items.forEach((item, index) => {
    const post = document.createElement('div');
    post.className = 'activity-post';
    post.append(activityRow(item, 'done' + day + index));
    const photo = picture(item);
    if (photo) post.insertAdjacentHTML('beforeend', photo);
    if (/Wat |Grand Palace|Big Buddha|Hikiniku|Resort|Banyan|Angsana|Pearl farm|airport|Elephant Sanctuary|Saffron/.test(item)) {
      const directions = document.createElement('div');
      directions.className = 'post-directions';
      directions.innerHTML = link(item.replace(/ — .*/, '').replace(/^\d\d:\d\d /, ''));
      post.append(directions);
    }
    const slot = document.createElement('div');
    slot.className = 'feedback-slot';
    slot.dataset.item = item;
    slot.dataset.fallback = 'day' + day + '-' + index;
    post.append(slot);
    body.append(post);
  });
  schedule.append(article);
}
document.querySelector('#hotels').innerHTML=hotels.map(([n,d,a])=>`<article><small>${d}</small><h3>${n}</h3>${picture(n)}<p>${a}</p>${link(n)} · <a target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent(n)}">Hotel photos ↗</a></article>`).join('');document.querySelector('#guide').innerHTML=temples.map(([n,t,h])=>`<article><h3>${n}</h3>${picture(n)}<b>${t}</b><p>${h}</p>${link(t.split(' · ')[0])}</article>`).join('');document.querySelector('#restaurants').innerHTML=[['Hikiniku to Come','Dec 12 · 19:00 · Reserved; branch to verify'],['Saffron at Banyan Tree Bangkok','Dec 10 · Optional dinner idea; not booked']].map(([n,d])=>`<article><h3>${n}</h3><p>${d}</p>${picture(n)}${link(n)}</article>`).join('');const clock=document.querySelector('#clock'),next=document.querySelector('#next');let today='';function tick(){const now=new Date();clock.textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(now);const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);today=date.startsWith('2026-12-')?date.slice(-2):'';document.querySelectorAll('#schedule article').forEach(a=>a.classList.toggle('today',a.id==='day'+today));for(const dateLink of dates.children){if(dateLink.hash==='#day'+today)dateLink.setAttribute('aria-current','date');else dateLink.removeAttribute('aria-current');}const events=[['2026-12-12T19:00:00+07:00','Hikiniku to Come'],['2026-12-22T12:45:00+07:00','Return flight']];const e=events.find(([t])=>new Date(t)>now);if(e){let m=Math.floor((new Date(e[0])-now)/60000);next.textContent=`Next timed event: ${e[1]} · ${Math.floor(m/1440)}d ${Math.floor(m%1440/60)}h ${m%60}m`}else next.textContent='No upcoming timed events';const checks=[...document.querySelectorAll('#schedule .activity-toggle')];document.querySelector('#progress').textContent=`${checks.filter(button=>button.getAttribute('aria-pressed')==='true').length} / ${checks.length} activities completed`;}tick();setInterval(tick,1000);document.querySelector('#jump').onclick=()=> (document.querySelector('#day'+today)||schedule).scrollIntoView({behavior:'smooth'});const jd=document.querySelector('#journalDay'),note=document.querySelector('#note'),photo=document.querySelector('#photo'),preview=document.querySelector('#preview'),saved=document.querySelector('#saved');days.forEach(([d])=>jd.add(new Option('December '+d,d)));function load(){note.value=read('note'+jd.value)||'';const p=read('photo'+jd.value);preview.hidden=!p;if(p)preview.src=p;else preview.removeAttribute('src')}jd.onchange=load;note.oninput=()=>{write('note'+jd.value,note.value);saved.textContent='Saved on this device'};photo.onchange=()=>{const f=photo.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');const scale=Math.min(1,900/im.width);c.width=im.width*scale;c.height=im.height*scale;c.getContext('2d').drawImage(im,0,0,c.width,c.height);try{write('photo'+jd.value,c.toDataURL('image/jpeg',.65));load();saved.textContent='Photo saved on this device'}catch{saved.textContent='Storage full; photo not saved'}};im.src=r.result};r.readAsDataURL(f)};load();if('serviceWorker'in navigator&&window.isSecureContext)navigator.serviceWorker.register('./sw.js').catch(()=>{});


for (const image of document.querySelectorAll('.location-photo img')) {
  const hideUnavailable = () => { image.hidden = true; };
  image.addEventListener('error', hideUnavailable);
  if (image.complete && !image.naturalWidth) hideUnavailable();
}
