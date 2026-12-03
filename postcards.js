(() => {
  const byId = id => document.getElementById(id);
  const status = byId('postcard-status');
  const display = byId('postcard-display');
  const controls = byId('postcard-controls');
  const play = byId('postcard-play');
  let cards = [];
  let active = 0;
  let timer;
  function show() {
    const card = cards[active];
    display.replaceChildren();
    controls.hidden = cards.length < 2;
    if (!card) return;
    const figure = document.createElement('figure');
    figure.className = 'postcard';
    if (/^assets\/postcards\/[A-Za-z0-9_-]+\.(?:webp|jpg|png)$/.test(card.photo || '')) {
      const img = document.createElement('img');
      img.src = card.photo;
      img.alt = 'Travel postcard photo from ' + card.author;
      figure.append(img);
    }
    const text = document.createElement('figcaption');
    const heading = document.createElement('p');
    heading.className = 'day-meta';
    heading.textContent = 'December ' + card.day + ' · ' + card.author;
    text.append(heading);
    if (card.caption) {
      const caption = document.createElement(card.photo ? 'p' : 'blockquote');
      caption.textContent = card.caption;
      text.append(caption);
    }
    figure.append(text);
    display.append(figure);
    status.textContent = 'Postcard ' + (active + 1) + ' of ' + cards.length;
  }

  function stop() {
    clearInterval(timer);
    timer = undefined;
    play.textContent = 'Play slideshow';
  }

  function move(direction) {
    if (!cards.length) return;
    active = (active + direction + cards.length) % cards.length;
    show();
  }

  byId('postcard-prev').onclick = () => { stop(); move(-1); };
  byId('postcard-next').onclick = () => { stop(); move(1); };
  play.onclick = () => {
    if (timer) { stop(); return; }
    active = 0;
    show();
    play.textContent = 'Pause slideshow';
    timer = setInterval(() => {
      if (active === cards.length - 1) stop();
      else move(1);
    }, 5000);
  };

  async function load() {
    try {
      const response = await fetch('./postcards.json');
      if (!response.ok) throw new Error('Postcards unavailable');
      const data = await response.json();
      cards = data.filter(card => Number.isInteger(card.day) && card.day >= 8 && card.day <= 22
        && typeof card.author === 'string' && (card.caption || card.photo))
        .sort((a, b) => a.day - b.day);
      active = Math.max(0, cards.length - 1);
      if (cards.length) show();
      else status.textContent = 'The first postcard will appear here once it’s shared.';
    } catch {
      status.textContent = 'Postcards couldn’t load. Try again when you’re online.';
    }
  }

  void load();
})();
