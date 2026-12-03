const days = [
  ['Transit','Depart San Antonio',
    ['8:00 AM–1:30 PM','Breakfast, packing, and relaxation'],
    ['1:30–2:45 PM','Final preparations'],
    ['2:45 PM','Head to SAT, traffic permitting','transport'],
    ['3:30 PM','Arrive at San Antonio International Airport'],
    ['5:00 PM','Alaska Airlines AS494 · San Antonio (SAT) to Seattle',null],
    ['7:40 PM Pacific','Arrive in Seattle'],
    ['Evening','Airport layover, food, and rest']
  ],
  ['Transit','International flight',
    ['12:10 AM Pacific','EVA Air BR025 · Seattle to Taipei',null],
    ['Daytime','International flight · meals, sleep, and entertainment']
  ],
  ['Bangkok','Arrive in Bangkok',
    ['5:20 AM Taipei time','Arrive in Taipei'],
    ['8:25 AM Taipei time','EVA Air BR211 · Taipei to Bangkok',null],
    ['11:30 AM Bangkok time','Arrive at Suvarnabhumi Airport (BKK)'],
    ['12:30–2:00 PM','Private airport meet-and-greet with a name sign',null,'Transfer still to arrange'],
    ['2:00–5:00 PM','Hotel lunch, check-in, unpack, nap, and downtime'],
    ['5:30–8:00 PM','Khao San Road · Thai street food and sightseeing','planned'],
    ['8:00 PM onward','Return to the hotel and rest']
  ],
  ['Bangkok','Bangkok temples & floating market',
    ['8:00 AM','Breakfast and depart the hotel'],
    ['9:00–11:00 AM','Grand Palace and Wat Phra Kaew (Temple of the Emerald Buddha)',null],
    ['11:15 AM–12:15 PM','Wat Pho (Temple of the Reclining Buddha)',null],
    ['12:15–1:30 PM','Lunch at Supanniga Eating Room Tha Tien','planned','Riverside Thai cuisine with Wat Arun views. Reservation recommended.'],
    ['1:45–3:00 PM','Wat Arun (Temple of Dawn)',null],
    ['3:00–3:45 PM','River boat toward ICONSIAM','transport'],
    ['3:45–5:45 PM','ICONSIAM and SOOKSIAM indoor floating market',null,'Thai food boats, local snacks, souvenirs, and shopping'],
    ['5:45–6:30 PM','Riverside photos and exploration'],
    ['6:30 PM onward','Return to the hotel'],
    ['Evening','Additional night market if time and energy allow','optional']
  ],
  ...['Bangkok','Phuket','Phuket','Phuket','Phuket','EDC','EDC','EDC','EDC','Bangkok','Transit']
    .map((region,index)=>[region,expandedSchedule[index+12].title])
];
const votablePlans = new Set([
  'Khao San Road · Thai street food and sightseeing',
  'Grand Palace and Wat Phra Kaew (Temple of the Emerald Buddha)',
  'Wat Pho (Temple of the Reclining Buddha)',
  'Lunch at Supanniga Eating Room Tha Tien',
  'Wat Arun (Temple of Dawn)',
  'ICONSIAM and SOOKSIAM indoor floating market',
  'Riverside photos and exploration',
  'Additional night market if time and energy allow',
  'Morning at Wat Samphran (Dragon Temple)',
  'Hotel break or CentralWorld shopping',
  '7:00 PM · Hikiniku to Come, CentralWorld · 3 guests',
  'Late-night DON DON DONKI',
  'Optional beach time or a stroll around Patong later',
  'Big Buddha viewpoint at sunrise, if accessible',
  'Wat Chalong',
  'Oceanfront lunch or photo stops',
  'Visit a high-welfare elephant sanctuary',
  'Optional Upside Down House',
  'Blue Elephant dinner idea',
  'Festival prep · optional Hotel EDC beach party',
  'Festival outfit · Hotel EDC shuttle · VIP Day 1',
  'Comfy festival outfit with accessories · VIP Day 2',
  'VIP Day 3 · final night',
  'Final dinner, optional DONKI, and pack'
]);
const dayLogistics = {
  8: {stay:'In transit',transport:'Personal car or rideshare to SAT.'},
  9: {stay:'Overnight international travel'},
  10: {stay:'Banyan Tree Bangkok, Dec 10–13',transport:'Private airport car to arrange. Use Grab for the evening.'},
  11: {stay:'Banyan Tree Bangkok',transport:'Take Grab to the Grand Palace, then walk to Wat Pho.'}
};
const statusLabels = {reserved:'RESERVED', optional:'OPTIONAL'};
const transportIcons = {
  plane:['✈️','Flight'],
  boat:['🚤','Boat'],
  train:['🚆','Train'],
  car:['🚗','Car']
};

function activityHeading(time, title, status) {
  const heading = make('div',null,'activity-time');
  heading.append(make('strong',time));
  const mode = /\b(?:flight|Alaska Airlines|EVA Air|Thai Lion Air|AA4962)\b/i.test(title) ? 'plane'
    : /\b(?:boat|ferry|speedboat)\b/i.test(title) ? 'boat'
    : /\b(?:BTS|MRT|train|rail link)\b/i.test(title) ? 'train'
    : /\b(?:transfer|driver|meet-and-greet)\b/i.test(title) || status?.toLowerCase() === 'transport' ? 'car' : '';
  if (mode) {
    const [symbol,label] = transportIcons[mode];
    const icon = make('span',symbol,'transport-marker');
    icon.setAttribute('role','img');
    icon.setAttribute('aria-label',label);
    heading.append(icon);
  }
  const badge = status?.toLowerCase();
  if (statusLabels[badge]) heading.append(make('span',statusLabels[badge],`activity-status status-${badge}`));
  return heading;
}
const hotels = [
  ['DEC 10–13','Banyan Tree Bangkok','Sathorn · Bangkok', {checkIn:'2:00 PM', checkOut:'Noon', policy:'https://www.banyantree.com/thailand/bangkok/accommodation'}],
  ['DEC 13–17','Dinso Resort & Villas Phuket','Patong · Private-pool villa', {checkIn:'3:00 PM', checkOut:'Noon', policy:'https://www.ihg.com/vignettecollection/hotels/us/en/phuket/hktvt/hoteldetail/directions'}],
  ['DEC 17–21','Angsana Laguna Phuket','Bang Tao · Two-bedroom Hotel EDC stay', {checkIn:'3:00 PM', checkOut:'Noon', policy:'https://www.angsana.com/thailand/laguna-phuket/accommodation'}],
  ['DEC 21–22','Ammata Lanta Resort','Suvarnabhumi area · Family villa', {checkIn:'2:00 PM', checkOut:'Noon', policy:'https://www.booking.com/hotel/th/ammata-lanta-resort.html'}]
];
const hotelNeighborhoods = {
  'Banyan Tree Bangkok': {
    photo:'https://www.chuwab.com/images/hotel/1/69/569/73656915cc0747a16d532d19587675c3.jpg',
    gallery:'https://www.banyantree.com/thailand/bangkok',
    rail:'Lumphini MRT (Blue Line), Exit 2.',
    store:'7-Eleven on Sathorn Road',
    storeQuery:'7-Eleven Sathorn near Banyan Tree Bangkok'
  },
  'Dinso Resort & Villas Phuket': {
    photo:'https://www.ihgplc.com/~/media/Images/I/Ihg-Plc/images/news/2024/dinso-resort-and-villas-phuket-img.jpg',
    gallery:'https://www.dinsoresort.com/phuket/weddings',
    rail:'Phuket has no passenger rail. Use Grab or a private car.',
    store:'7-Eleven on Nanai Road',
    storeQuery:'7-Eleven Nanai Road near Dinso Resort Patong'
  },
  'Angsana Laguna Phuket': {
    photo:'https://www.angsana.com/assets/2022-06/3%20-%20Angsana-Laguna-Phuket-Exterior.jpg',
    gallery:'https://www.angsana.com/thailand/laguna-phuket',
    rail:'Phuket has no passenger rail. Use Grab or a private car.',
    store:'7-Eleven around Boat Avenue',
    storeQuery:'7-Eleven Boat Avenue Choeng Thale'
  },
  'Ammata Lanta Resort': {
    photo:'https://cf.bstatic.com/xdata/images/hotel/max1024x768/174779038.jpg?k=fe54157b2db9e5fb4ed8568b9fee91829c5a97837462ffbd3954b3bbb1b513f1&o=',
    gallery:'https://www.booking.com/hotel/th/ammata-lanta-resort.html',
    rail:'Lat Krabang Airport Rail Link, about 2 km by road.',
    store:'7-Eleven on King Kaew Road',
    storeQuery:'7-Eleven King Kaew 66 Point 2 Racha Thewa'
  }
};
const mapSearch = query => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
function externalLink(text, url) {
  const link = make('a', text);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
}
const reservations = [
  ['DEC 12 · 7:00 PM','Hikiniku to Come','CentralWorld, Bangkok · Queue-ticket check-in for 3'],
  ['DEC 18–20','EDC Thailand VIP','Hotel EDC package · All three festival days','https://thailand.edc.com/'],
  ['DEC 13 & 21','✈️ Phuket flights','Thai Lion Air · Dec 13: DMK to HKT, 4:25–5:50 PM. Dec 21: HKT to DMK, 8:50–10:15 AM.'],
  ['DEC 22 · 12:45 PM','✈️ International departure','EVA Air BR212 · BKK to Taipei, connecting to BR012 to Los Angeles and AA4962 / AS6792 to San Antonio.']
];
const make = (tag, value, className) => {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  if (className) element.className = className;
  return element;
};
const temples=[['Emerald Buddha Temple','Wat Phra Kaew · วัดพระแก้ว','Royal temple within the Grand Palace, established in 1782.'],['Sleeping Buddha','Wat Pho · วัดโพธิ์','Known for its 46-meter reclining Buddha and traditional massage heritage.'],['Porcelain Tower / Temple of Dawn','Wat Arun · วัดอรุณ','Riverside temple famous for its porcelain-decorated central prang.'],['Golden Pagoda','Wat Chalong · วัดฉลอง','Phuket temple honoring revered monks Luang Pho Chaem and Luang Pho Chuang.'],['Giant White Buddha','Big Buddha Phuket · พระใหญ่ภูเก็ต','White marble-clad hilltop Buddha; access must be verified.']];
const photos=[["Elephant sanctuary", "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/c5/31/b4/photo2jpg.jpg?h=1100&s=1&w=1100", "https://www.tripadvisor.ru/Attraction_Review-g2315811-d13399787-Reviews-Phuket_Elephant_Sanctuary-Pa_Khlok_Thalang_District_Phuket.html", "Phuket Elephant Sanctuary — reference photo, proposed venue"], ["Saffron", "https://www.banyantree.com/_next/image?q=75&url=https%3A%2F%2Fwww.banyantree.com%2Fassets%2F2023-06%2FSaffron+Food_R.jpg&w=2048", "https://www.banyantree.com/thailand/bangkok/dining/saffron", "Saffron Thai cuisine — official hotel photo"],["Banyan", "https://cdn.myfunnow.com/imgs/product/eatigo/1267_35.jpg", "https://eatigo.com/en/branches/3371317486679", "Banyan Tree Bangkok rooftop — Eatigo"], ["Dinso", "https://digital.ihg.com/is/image/ihg/independent--sphc--phuket-8439420406-2x1", "https://www.ihg.com/vignettecollection/hotels/us/es/phuket/hktvt/hoteldetail", "Dinso villas — IHG"], ["Angsana", "https://www.angsana.com/assets/2023-07/AngsanaLaguna-phuket-overview-blue-pool%20%28Large%29_0.jpg", "https://www.angsana.com/thailand/laguna-phuket/gallery", "Angsana Laguna — official gallery"], ["Ammata", "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/17/2a/9e/20191121-132831-largejpg.jpg?h=-1&s=1&w=1000", "https://www.tripadvisor.com/Hotel_Review-g667499-d8771840-Reviews-Ammata_Lanta_Resort-Racha_Thewa_Samut_Prakan_Province.html", "Ammata Lanta — Tripadvisor"], ["Emerald Buddha", "https://upload.wikimedia.org/wikipedia/commons/d/da/Wat_Phra_Kaew%2C_Grand_Palace%2C_Bangkok%2C_Thailand.jpg", "https://commons.wikimedia.org/wiki/File:Wat_Phra_Kaew,_Grand_Palace,_Bangkok,_Thailand.jpg", "Wat Phra Kaew — Vyacheslav Argenberg / Wikimedia Commons"], ["Wat Pho|Sleeping Buddha", "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D450%2Cheight%3D450%2Cdpr%3D2/tour_img/848fde6e97be8493c386b5a3ff2f24d7fcd8aa6a6ad13f8debc275e50ee70cdf.jpg", "https://www.getyourguide.com/bangkok-l169/bangkok-grand-palace-wat-pho-and-wat-arun-guided-tour-t840436/", "Wat Pho — GetYourGuide"], ["Wat Arun|Porcelain Tower", "https://upload.wikimedia.org/wikipedia/commons/2/2a/%E0%B9%80%E0%B8%88%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B9%8C%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B2%E0%B8%87%E0%B8%84%E0%B9%8C%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%A3%E0%B8%B8%E0%B8%932.jpg", "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Thailand", "Wat Arun — Wikimedia Commons"], ["Wat Chalong|Golden Pagoda", "https://www.royalcaribbean.com/media-assets/pmc/content/dam/shore-x/phuket-hkt/pk92-best-of-phuket-with-lunch/stock-photo-wat-chalong-temple-in-phuket-thailand-237166816.jpg?w=1920", "https://www.royalcaribbean.com/inspire/asia-phuket-thailand-shore-excursions", "Wat Chalong — Royal Caribbean"], ["Big Buddha|Giant White Buddha", "https://www.trawellino.com/media/images/blog_images/1759453625_N2RsoHKq.jpg", "https://www.trawellino.com/blog/phuket-top-10-things-to-do-in-phuket-thailand-1029", "Big Buddha — Trawellino"], ["Hikiniku", "https://www.bkmagazine.com/wp-content/uploads/2025/07/hikiniku_head_image.jpg", "https://www.bkmagazine.com/food/viral-japanese-hamburg-steak-hikiniku-to-come-finds-first-branch-central-world/", "Hikiniku to Come CentralWorld (reference branch) — BK Magazine"], ["EDC Thailand", "https://as.ainewslabs.com/images/26/01/1769050641ouwcdb0a3b892bf961d3f2670658d442204dbb.jpg", "https://thaitimes.com/edc-thailand-secures-long-term-future-with-insomniac-s-multi-year-commitment-and-major-2026-expansion", "Past EDC Thailand festival — Thai Times"]];const picture=n=>{const p=photos.find(x=>new RegExp(x[0],"i").test(n));return p?`<figure class="location-photo"><img src="${p[1]}" alt="${p[3]}" loading="lazy"><figcaption><a href="${p[2]}" target="_blank" rel="noopener">${p[3]} · Photo source</a></figcaption></figure>`:""};const map=s=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s+' Thailand');const link=s=>`<a target="_blank" rel="noopener" href="${map(s)}">Map & directions ↗</a>`;const read=k=>localStorage.getItem(k);const write=(k,v)=>localStorage.setItem(k,v);const schedule = document.querySelector('#schedule');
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
const numberDay = index => String(index + 8).padStart(2, '0');
const thailandDay = date => new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit'
}).format(date);
const dayLabel = day => new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric'
}).format(new Date(Date.UTC(2026, 11, Number(day))));
const selectedFromHash = () => location.hash.match(/^#day(0[89]|1[0-9]|2[0-2])$/)?.[1];
const todayAtLoad = thailandDay(new Date());
let activeDay = selectedFromHash() || (/^2026-12-(0[89]|1[0-9]|2[0-2])$/.test(todayAtLoad) ? todayAtLoad.slice(-2) : '08');

// Match the original identifiers where a revised entry represents the same plan.
const priorSlots = {
  '08': {4: 0}, '09': {0: 0}, '10': {3: 0, 4: 1, 5: 2},
  '11': {1: 0, 2: 1, 4: 2}, '12': {1: 1, 2: 2},
  '13': {0: 1, 1: 2}, '14': {1: 0}, '15': {0: 0, 1: 1},
  '16': {0: 1}, '17': {0: 0, 1: 1},
  '18': {1: 0, 2: 2}, '19': {1: 0, 2: 1},
  '20': {0: 0, 2: 1}, '21': {0: 0, 1: 1}, '22': {0: 1}
};

function selectDay(day) {
  activeDay = day;
  for (const card of schedule.children) card.hidden = card.dataset.day !== String(Number(day));
  for (const button of dates.children) button.setAttribute('aria-pressed', String(button.dataset.day === day));
}

days.forEach(([region, title, ...items], dayIndex) => {
  const day = numberDay(dayIndex);
  const article = document.createElement('article');
  article.id = 'day' + day;
  article.className = region === 'EDC' ? 'day-card edc' : 'day-card';
  article.dataset.day = Number(day);
  const date = document.createElement('button');
  date.type = 'button';
  date.className = 'date';
  date.dataset.day = day;
  date.setAttribute('aria-controls', article.id);
  date.setAttribute('aria-label', dayLabel(day));
  date.innerHTML = `${dayLabel(day).slice(0,3)}<strong>${Number(day)}</strong>`;
  date.onclick = () => {
    selectDay(day);
    history.replaceState(null, '', '#day' + day);
  };
  dates.append(date);

  article.innerHTML = `<div class="day-cover">
    <img src="assets/carnival/dec-${Number(day)}.webp" alt="" loading="lazy">
    <span>${region === 'EDC' ? 'EDC Thailand' : region}</span>
  </div><div class="day-body"><p class="day-meta">${dayLabel(day)}</p><h3>${title}</h3></div>`;
  const body = article.querySelector('.day-body');
  const logistics = dayLogistics[Number(day)];
  const scheduleDay = expandedSchedule[Number(day)];
  for (const description of [scheduleDay?.hotel || logistics?.stay, logistics?.transport]) {
    if (!description) continue;
    const line = document.createElement('p');
    line.className = 'muted';
    line.textContent = description;
    body.append(line);
  }
  const blocks = scheduleDay?.blocks || items;
  if (Number(day) === 14) {
    body.append(make('p', 'Choose a preferred plan. Your choice is saved in this browser.', 'muted'));
  }
  blocks.forEach((entry, index) => {
    const [time, item, status, note] = Array.isArray(entry) ? entry
      : [entry.time, entry.text, entry.status, entry.note];
    if (entry.option) {
      const optionName = entry.option;
      const label = make('label', null, 'schedule-option');
      const radio = make('input');
      radio.type = 'radio';
      radio.name = 'dec14-plan';
      radio.checked = read('etc-dec14-plan') === optionName;
      radio.onchange = () => write('etc-dec14-plan', optionName);
      label.append(radio, document.createTextNode(optionName));
      body.append(label);
      return;
    }
    if (scheduleDay && !time) {
      const detail = make('p', entry.link ? null : item, 'schedule-note');
      if (entry.link) detail.append(externalLink(item, entry.link));
      body.append(detail);
      return;
    }
    const previous = scheduleDay ? undefined : priorSlots[day]?.[index];
    const key = previous === undefined ? 'plan-' + day + '-' + index : 'day' + day + '-' + previous;
    const post = document.createElement('div');
    post.className = 'activity-post';
    if (time || status) post.append(activityHeading(time, item, status));
    const doneKey = previous === undefined ? 'done-' + key : 'done' + day + previous;
    const row = activityRow(item, doneKey);
    if (item.startsWith('Alaska Airlines AS494')) {
      row.querySelector('p').replaceChildren(externalLink(item, 'https://www.alaskaair.com/status/494/2026-12-08'));
    }
    post.append(row);
    if (day === '08' && item === 'Airport layover, food, and rest') {
      post.append(make('p', 'SEA lounge option: The Club at SEA above Gate S10 is listed as open until midnight. Alaska Lounges in D and N close at 11:00 PM. Entry depends on eligibility and capacity.', 'muted'),
        externalLink('SEA lounge locations and hours', 'https://www.portseattle.org/services-amenities/airport-lounges'));
    }
    if (day === '11' && item.startsWith('Wat Pho (')) {
      const detail = make('p', null, 'lotus-inline');
      const filmingLink = make('a', 'White Lotus Season 3 filmed a riverside scene at nearby Wat Pho Pier.');
      filmingLink.href = '#lotus-pier';
      detail.append(filmingLink);
      post.append(detail);
    }
    if (note) {
      const detail = document.createElement('p');
      detail.className = 'muted';
      detail.textContent = note;
      post.append(detail);
    }
    const slot = document.createElement('div');
    slot.className = 'feedback-slot';
    slot.dataset.item = item;
    slot.dataset.fallback = key;
    slot.dataset.votable = String(scheduleDay ? Boolean(entry.vote) : votablePlans.has(item));
    post.append(slot);
    body.append(post);
  });
  const filmingStop = {
    '14': ['White Lotus evening option in Patong', '#lotus-patong'],
    '17': ['White Lotus stop on the drive to Angsana', '#lotus-kamala']
  }[day];
  if (filmingStop) {
    const filmingLink = make('a', filmingStop[0], 'lotus-day-link');
    filmingLink.href = filmingStop[1];
    body.append(filmingLink);
  }
  const dayComments = make('section', null, 'day-comments');
  dayComments.append(make('h4', 'Day comments'));
  dayComments.dataset.dayComments = day;
  body.append(dayComments);
  schedule.append(article);
});
selectDay(activeDay);
window.addEventListener('hashchange', () => {
  const day = selectedFromHash();
  if (day) selectDay(day);
});

for (const [dates, name, detail, policy] of hotels) {
  const neighborhood = hotelNeighborhoods[name];
  const card = make('article');
  const gallery = externalLink('Hotel photos', neighborhood.gallery);
  gallery.className = 'hotel-photo';
  const image = make('img');
  image.alt = name;
  image.loading = 'lazy';
  image.referrerPolicy = 'no-referrer';
  image.onerror = () => gallery.replaceChildren(document.createTextNode('View hotel photos'));
  gallery.replaceChildren(image);
  image.src = neighborhood.photo;
  const times = make('dl', null, 'hotel-times');
  times.append(make('dt','Check-in'), make('dd','From ' + policy.checkIn),
    make('dt','Checkout'), make('dd','By ' + policy.checkOut));
  card.append(gallery, make('small', dates), make('h3', name), make('p', detail),
    make('p', 'Train · ' + neighborhood.rail),
    externalLink(neighborhood.store, mapSearch(neighborhood.storeQuery)), times,
    externalLink('Hotel policy', policy.policy), document.createTextNode(' · '),
    externalLink('Open map', mapSearch(name)));
  document.querySelector('#hotels').append(card);
}
document.querySelector('#reservations').innerHTML = reservations.map(([dates, name, detail, url]) =>
  `<article><small>${dates}</small><h3>${name}</h3><p>${detail}</p>${url ? `<a href="${url}" target="_blank" rel="noopener">Festival website</a>` : ''}</article>`).join('');
document.querySelector('#guide').innerHTML=temples.map(([n,t,h])=>`<article><h3>${n}</h3>${picture(n)}<b>${t}</b><p>${h}</p>${link(t.split(' · ')[0])}</article>`).join('');document.querySelector('#restaurants').innerHTML=[['Supanniga Eating Room Tha Tien','Dec 11 · 12:15–1:30 PM · Planned lunch'],['Hikiniku to Come','Dec 12 · 7:00 PM · CentralWorld · Table for 3'],['Saffron at Banyan Tree Bangkok','Dec 10 · Optional dinner idea; not booked']].map(([n,d])=>`<article><h3>${n}</h3><p>${d}</p>${picture(n)}${link(n)}</article>`).join('');const clock=document.querySelector('#clock'),next=document.querySelector('#next');let today='';function tick(){const now=new Date();const start=new Date('2026-12-08T00:00:00-06:00');const end=new Date('2026-12-23T00:00:00-06:00');const remaining=Math.ceil((start-now)/86400000);document.querySelector('#countdown').textContent=now<start?remaining+' '+(remaining===1?'day':'days')+' to departure':now<end?'Trip underway':'Dec 8–22, 2026';clock.textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(now);const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);today=date.startsWith('2026-12-')?date.slice(-2):'';document.querySelectorAll('#schedule article').forEach(a=>a.classList.toggle('today',a.id==='day'+today));for(const dateLink of dates.children){if(dateLink.dataset.day===today)dateLink.setAttribute('aria-current','date');else dateLink.removeAttribute('aria-current');}const events=[['2026-12-12T19:00:00+07:00','Hikiniku to Come'],['2026-12-22T12:45:00+07:00','Return flight']];const e=events.find(([t])=>new Date(t)>now);if(e){let m=Math.floor((new Date(e[0])-now)/60000);next.textContent=`Next timed event: ${e[1]} · ${Math.floor(m/1440)}d ${Math.floor(m%1440/60)}h ${m%60}m`}else next.textContent='No upcoming timed events';const checks=[...document.querySelectorAll('#schedule .activity-toggle')];document.querySelector('#progress').textContent=`${checks.filter(button=>button.getAttribute('aria-pressed')==='true').length} / ${checks.length} activities completed`;}tick();setInterval(tick,1000);document.querySelector('#jump').onclick=()=>{if(document.querySelector('#day'+today))selectDay(today);document.querySelector('#days').scrollIntoView();};const jd=document.querySelector('#journalDay'),note=document.querySelector('#note'),photo=document.querySelector('#photo'),preview=document.querySelector('#preview'),saved=document.querySelector('#saved');days.forEach((_,index)=>jd.add(new Option('December '+numberDay(index),numberDay(index))));function load(){note.value=read('note'+jd.value)||'';const p=read('photo'+jd.value);preview.hidden=!p;if(p)preview.src=p;else preview.removeAttribute('src')}jd.onchange=load;note.oninput=()=>{write('note'+jd.value,note.value);saved.textContent='Saved on this device'};photo.onchange=()=>{const f=photo.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');const scale=Math.min(1,900/im.width);c.width=im.width*scale;c.height=im.height*scale;c.getContext('2d').drawImage(im,0,0,c.width,c.height);try{write('photo'+jd.value,c.toDataURL('image/jpeg',.65));load();saved.textContent='Photo saved on this device'}catch{saved.textContent='Storage full; photo not saved'}};im.src=r.result};r.readAsDataURL(f)};load();if('serviceWorker'in navigator&&window.isSecureContext)navigator.serviceWorker.register('./sw.js').catch(()=>{});


for (const image of document.querySelectorAll('.location-photo img')) {
  const hideUnavailable = () => { image.hidden = true; };
  image.addEventListener('error', hideUnavailable);
  if (image.complete && !image.naturalWidth) hideUnavailable();
}

const backToTop = document.querySelector('#back-to-top');
const hero = document.querySelector('.hero');
const topObserver = new IntersectionObserver(([entry]) => {
  backToTop.hidden = entry.isIntersecting;
});
topObserver.observe(hero);

for (const image of document.querySelectorAll('[data-guide-fallback]')) {
  const fallback = () => {
    image.removeEventListener('error', fallback);
    image.src = image.dataset.guideFallback;
    image.alt = image.dataset.fallbackAlt || 'Illustrative Thailand trip image';
  };
  image.addEventListener('error', fallback);
  if (image.complete && !image.naturalWidth) fallback();
}
