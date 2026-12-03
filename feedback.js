(() => {
  const callback = new URL(location.href);
  const attemptedCallback = callback.searchParams.has('code')
    || callback.searchParams.has('error_code') || callback.hash.includes('error_code=');
  const db = window.supabase?.createClient(
    'https://lufenyxxmksqaocmppan.supabase.co',
    'sb_publishable_siCRxxqtMjyl8u5vVSysNg_5IX2KkqA',
    { auth: { flowType: 'pkce' } }
  );
  const home = 'https://jacquelope8.github.io/thailand-2026/';
  const status = document.querySelector('#profile-status');
  const refreshPlans = document.querySelector('#refresh-trip');
  const syncStatus = document.querySelector('#sync-status');
  const form = document.querySelector('#sign-in');
  const signOut = document.querySelector('#sign-out');
  const people = {
    '🦁': ['Dannon', 'lion'],
    '🐉': ['Jacque', 'dragon'],
    '🐅': ['Shane', 'tiger']
  };
const aliases=[[/Saffron/i,'saffron'],[/Hikiniku/i,'hikiniku'],[/Banyan/i,'banyan'],[/Dinso/i,'dinso'],[/Angsana/i,'angsana'],[/Ammata/i,'ammata'],[/Emerald Buddha|Grand Palace/i,'emerald'],[/Wat Pho|Sleeping Buddha/i,'pho'],[/Wat Arun|Porcelain Tower/i,'arun'],[/Wat Chalong|Golden Pagoda/i,'chalong'],[/Big Buddha|Giant White Buddha/i,'bigbuddha'],[/Elephant Sanctuary/i,'elephants'],[/Pearl farm/i,'pearls']];
function canonical(n,f){return aliases.find(([r])=>r.test(n))?.[1]||f}
  const preferenceKey = 'thailand-preferred-traveler';
  let preferred = localStorage.getItem(preferenceKey);
  for (const option of form.elements.player) option.checked = option.value === preferred;
  const panels = new Set();
  const composers = new Map();
  const addedPosts = new Map();
  let votes = [];
  let comments = [];
  let activities = [];
  let traveler = null;
  let activeUser = null;
  let channel;
  let generation = 0;
  let request = 0;
  let ready = false;

  function el(tag, content) {
    const node = document.createElement(tag);
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function avatar(emoji) {
    const img = el('img');
    const [name, animal] = people[emoji];
    img.src = 'assets/carnival/mascots/' + animal + '.webp';
    img.alt = name;
    img.title = name;
    img.className = 'feedback-avatar';
    return img;
  }

  function render() {
    document.body.classList.toggle('traveler-signed-in', Boolean(traveler));
    refreshPlans.disabled = !traveler || !navigator.onLine;
    syncStatus.textContent = !traveler ? 'Sign in to sync activities and votes.'
      : !navigator.onLine ? 'Reconnect to sync activities and votes.'
        : ready ? 'Activities and votes are synced.' : 'Shared plans are waiting to sync.';
    renderActivities();
    for (const update of panels) update();
  }

  async function readAll(table, order) {
    const rows = [];
    for (let offset = 0; ; offset += 500) {
      let query = db.from(table).select('*');
      for (const column of order) query = query.order(column);
      const { data, error } = await query.range(offset, offset + 499);
      if (error) throw error;
      rows.push(...data);
      if (data.length < 500) return rows;
    }
  }

  async function refresh() {
    if (!traveler || !navigator.onLine) return;
    const current = generation;
    const revision = ++request;
    try {
      const [freshVotes, freshComments, freshActivities] = await Promise.all([
        readAll('trip_votes', ['item_id', 'traveler']),
        readAll('trip_comments', ['created_at', 'id']),
        readAll('trip_activities', ['created_at', 'id'])
      ]);
      if (generation !== current || revision !== request) return;
      votes = freshVotes;
      comments = freshComments;
      activities = freshActivities;
      ready = true;
      const name = people[traveler][0];
      status.textContent = preferred && preferred !== traveler && Object.hasOwn(people, preferred)
        ? 'Signed in as ' + name + '. To use ' + people[preferred][0] + ', sign out and choose their Google account.'
        : 'Signed in as ' + name + '.';
    } catch {
      if (generation !== current || revision !== request) return;
      ready = false;
      status.textContent = 'Shared feedback could not sync. Retrying when connected.';
    }
    render();
  }

  refreshPlans.onclick = async () => {
    refreshPlans.disabled = true;
    syncStatus.textContent = 'Refreshing shared plans…';
    await refresh();
  };

  async function connect(session) {
    const user = session?.user.id || null;
    if (user && user === activeUser) return;
    const current = ++generation;
    activeUser = user;
    if (channel) {
      void db.removeChannel(channel);
      channel = null;
    }
    votes = [];
    comments = [];
    activities = [];
    for (const {input, note, message, dialog} of composers.values()) {
      dialog.close();
      note.value = '';
      input.value = '';
      message.textContent = '';
    }
    traveler = null;
    ready = false;
    form.hidden = Boolean(user);
    signOut.hidden = !user;
    document.querySelectorAll('.feedback textarea').forEach(input => { input.value = ''; });
    render();
    if (!user) {
      if (attemptedCallback) {
        status.textContent = 'Google sign-in could not finish. Choose your player and try again in this browser.';
        history.replaceState(null, '', location.pathname);
      }
      return;
    }
    status.textContent = 'Checking traveler access…';
    const { data, error } = await db.rpc('trip_emoji');
    if (generation !== current) return;
    if (error || !Object.hasOwn(people, data)) {
      activeUser = null;
      status.textContent = error
        ? 'Could not check access. Reconnect or reload to try again.'
        : 'This Google account does not have traveler access. Sign out and choose your trip email.';
      return;
    }
    traveler = data;
    channel = db.channel('thailand-trip-feedback-' + current)
      .on('postgres_changes', {event: '*', schema: 'public', table: 'trip_votes'}, refresh)
      .on('postgres_changes', {event: '*', schema: 'public', table: 'trip_comments'}, refresh)
      .on('postgres_changes', {event: '*', schema: 'public', table: 'trip_activities'}, refresh)
      .subscribe(state => { if (state === 'SUBSCRIBED') void refresh(); });
    await refresh();
  }


  function reactionIcon(dislike) {
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('aria-hidden', 'true');
    icon.setAttribute('focusable', 'false');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M7 10v12H3V10h4Zm0 0 5-8a3 3 0 0 1 3 3l-1 5h5a2 2 0 0 1 2 2l-1 8a2 2 0 0 1-2 2H7');
    icon.append(path);
    if (dislike) icon.classList.add('thumb-down');
    return icon;
  }

  function mount(slot, id, canVote = true, isDay = false) {
    const box = el('div');
    box.className = 'feedback';
    const buttons = el('div');
    buttons.className = 'votes';
    const up = el('button');
    const down = el('button');
    up.className = 'reaction-like';
    down.className = 'reaction-dislike';
    up.setAttribute('aria-label', 'Thumbs up');
    down.setAttribute('aria-label', 'Thumbs down');
    const details = el('details');
    details.open = isDay;
    const summary = el('summary');
    const list = el('div');
    const input = el('textarea');
    input.placeholder = 'Leave a comment…';
    input.maxLength = 1000;
    input.setAttribute('aria-label', 'Comment');
    const post = el('button', 'Post comment');
    const result = el('small');
    result.setAttribute('role', 'status');
    details.append(summary, list, input, post);
    buttons.append(up, down);
    if (canVote) box.append(buttons);
    if (isDay || slot.closest('#hotels')) box.append(details);
    box.append(result);
    slot.append(box);
    let busy = false;

    async function write(operation, done) {
      if (!traveler || !ready || busy || !navigator.onLine) return;
      const current = generation;
      busy = true;
      result.textContent = 'Saving…';
      update();
      try {
        const { error } = await operation;
        if (error) throw error;
        if (generation === current) {
          if (done) done();
          result.textContent = 'Saved.';
          await refresh();
        }
      } catch {
        if (generation === current) result.textContent = 'Could not save. Try again.';
      } finally {
        busy = false;
        update();
      }
    }

    function react(value) {
      const mine = votes.find(row => row.item_id === id && row.traveler === traveler);
      void write(db.from('trip_votes').upsert({
        item_id: id, traveler, vote: mine?.vote === value ? 0 : value
      }));
    }
    up.onclick = () => react(1);
    down.onclick = () => react(-1);
    post.onclick = () => {
      const body = input.value.trim();
      if (!body) return;
      void write(db.from('trip_comments').insert({item_id: id, traveler, body}),
        () => { input.value = ''; });
    };

    function update() {
      const enabled = Boolean(traveler && ready && !busy && navigator.onLine);
      for (const [button, value] of [[up, 1], [down, -1]]) {
        const who = votes.filter(row => row.item_id === id && row.vote === value);
        const icon = reactionIcon(value < 0);
        icon.setAttribute('aria-hidden', 'true');
        button.replaceChildren(icon, String(who.length));
        button.append(...who.filter(row => Object.hasOwn(people, row.traveler))
          .map(row => avatar(row.traveler)));
        button.setAttribute('aria-pressed', String(who.some(row => row.traveler === traveler)));
        button.disabled = !enabled;
      }
      const visible = comments.filter(row => row.item_id === id && row.body);
      summary.textContent = 'Comments (' + visible.length + ')';
      input.disabled = post.disabled = !enabled;
      list.replaceChildren();
      for (const comment of visible) {
        const line = el('p');
        line.className = 'comment';
        if (Object.hasOwn(people, comment.traveler)) line.append(avatar(comment.traveler), ' ');
        line.append(comment.body);
        if (comment.traveler === traveler) {
          const remove = el('button', 'Delete');
          remove.disabled = !enabled;
          remove.onclick = () => void write(db.from('trip_comments')
            .update({body: ''}).eq('id', comment.id));
          line.append(' ', remove);
        }
        list.append(line);
      }
    }
    panels.add(update);
    update();
    return () => panels.delete(update);
  }

  function renderActivities() {
    const visible = new Set(activities.filter(activity => activity.title).map(activity => activity.id));
    for (const [id, post] of addedPosts) {
      if (!visible.has(id)) {
        post.dispose();
        post.card.remove();
        addedPosts.delete(id);
      }
    }

    const enabled = Boolean(traveler && ready && navigator.onLine);
    for (const composer of composers.values()) {
      composer.open.disabled = composer.input.disabled = composer.note.disabled = composer.add.disabled = !enabled || composer.busy;
      composer.hint.textContent = !traveler ? 'Sign in to add a shared activity.'
        : !navigator.onLine ? 'Reconnect to add an activity.' : '';
      composer.hint.hidden = !composer.hint.textContent;
    }

    for (const activity of activities) {
      if (!activity.title) continue;
      if (!addedPosts.has(activity.id)) {
        const composer = composers.get(activity.day);
        if (!composer) continue;
        const card = el('div');
        card.className = 'activity-post';
        card.append(activityRow(activity.title));
        if (activity.note) card.append(el('p', activity.note));
        const remove = el('button', 'Remove activity');
        remove.className = 'activity-remove';
        remove.hidden = activity.traveler !== traveler;
        remove.onclick = async () => {
          remove.disabled = true;
          const { error } = await db.from('trip_activities').update({ title: '', note: '' }).eq('id', activity.id);
          if (error) composer.message.textContent = 'Could not remove the activity. Try again.';
          await refresh();
        };
        card.append(remove);
        composer.container.before(card);
        const dispose = mount(card, 'activity-' + activity.id);
        addedPosts.set(activity.id, {card, remove, dispose});
      }
      addedPosts.get(activity.id).remove.disabled = !enabled;
    }
  }

  for (const card of document.querySelectorAll('.day-card')) {
    const day = Number(card.dataset.day);
    const form = el('form');
    const container = el('div');
    container.className = 'activity-composer';
    const dialog = el('dialog');
    dialog.setAttribute('aria-label', 'Add an activity for December ' + day);
    const open = el('button', '＋ Add activity');
    open.type = 'button';
    open.onclick = () => { dialog.showModal(); input.focus(); };
    const input = el('input');
    input.type = 'text';
    input.placeholder = 'Add an activity…';
    input.maxLength = 100;
    const note = el('input');
    note.type = 'text';
    note.maxLength = 140;
    note.placeholder = 'Time or note (optional)';
    note.setAttribute('aria-label', 'Time or note');
    const cancel = el('button', 'Cancel');
    cancel.type = 'button';
    cancel.onclick = () => dialog.close();
    input.required = true;
    input.setAttribute('aria-label', 'Add an activity for December ' + day);
    const add = el('button', 'Save activity');
    add.type = 'submit';
    const hint = el('small');
    const message = el('small');
    message.setAttribute('role', 'status');
    const composer = {container, dialog, input, note, open, add, hint, message, busy: false};
    const actions = el('div');
    actions.className = 'dialog-actions';
    actions.append(cancel, add);
    form.append(el('h2', 'Add an activity'), el('p', 'December ' + day), input, note,
      el('p', 'Shared with signed-in travelers.'), actions, message);
    dialog.append(form);
    container.append(open, hint, dialog);
    card.querySelector('.day-comments').before(container);
    composers.set(day, composer);
    form.onsubmit = async event => {
      event.preventDefault();
      const activityName = input.value.trim();
      const extra = note.value.trim();
      if (!activityName || !traveler || !ready || composer.busy || !navigator.onLine) return;
      const current = generation;
      composer.busy = true;
      message.textContent = '';
      renderActivities();
      try {
        const { error } = await db.from('trip_activities').insert({day, traveler, title: activityName, note: extra});
        if (error) throw error;
        if (generation === current) {
          form.reset();
          dialog.close();
          await refresh();
        }
      } catch {
        if (generation === current) message.textContent = 'Could not add the activity. Try again.';
      } finally {
        composer.busy = false;
        renderActivities();
      }
    };
  }
  renderActivities();

  for (const slot of document.querySelectorAll('.feedback-slot')) {
    if (slot.dataset.votable === 'true') mount(slot, canonical(slot.dataset.item, slot.dataset.fallback));
  }
  for (const section of document.querySelectorAll('[data-day-comments]')) {
    mount(section, 'day-comments-' + section.dataset.dayComments, false, true);
  }
  for (const card of document.querySelectorAll('#hotels article')) {
    const title = card.querySelector('h3').textContent;
    mount(card, canonical(title, title), false);
  }

  if (!db) {
    form.hidden = true;
    status.textContent = 'Shared feedback is temporarily unavailable.';
    return;
  }

  form.onsubmit = async event => {
    event.preventDefault();
    const button = form.querySelector('button');
    preferred = form.elements.player.value;
    localStorage.setItem(preferenceKey, preferred);
    button.disabled = true;
    status.textContent = 'Opening Google sign-in…';
    try {
      const { error } = await db.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: home, queryParams: { prompt: 'select_account' } }
      });
      if (error) throw error;
    } catch {
      status.textContent = 'Google sign-in could not start. Check your connection and try again.';
      button.disabled = false;
    }
  };
  signOut.onclick = async () => {
    const { error } = await db.auth.signOut({scope: 'local'});
    status.textContent = error ? 'Could not sign out. Please retry.' : 'Signed out.';
  };
  db.auth.onAuthStateChange((_event, session) => {
    setTimeout(() => void connect(session), 0);
  });
  window.addEventListener('online', () => {
    render();
    if (traveler) void refresh();
    else void db.auth.getSession().then(({data}) => connect(data.session));
  });
  window.addEventListener('offline', () => {
    status.textContent = 'Offline. Shared feedback will refresh when you reconnect.';
    render();
  });
  setInterval(() => { if (!document.hidden) void refresh(); }, 30000);
})();
