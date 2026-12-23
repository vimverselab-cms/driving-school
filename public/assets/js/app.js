/* app.js: landing page and package page. */
'use strict';
(function () {
  const { $, esc, money, icon } = UI, hours = (p) => (p.lessons * p.minutesPerLesson) / 60;
  const sign = (n, t) => '<div class="sign"><b>' + n + '</b><span>' + t + '</span></div>';
  function card(p) {
    return '<article class="pk' + (p.popular ? ' top' : '') + '">' + (p.popular ? '<span class="ribbon">Most chosen</span>' : '') +
      '<div class="pk-top"><div><h3>' + esc(p.name) + '</h3><p class="muted">' + esc(p.vehicle) + ', ' + hours(p) + ' hours</p></div>' + sign(p.lessons, 'lessons') + '</div><p class="muted">' + esc(p.summary) + '</p><ul>' +
      p.includes.slice(0, 3).map((x) => '<li>' + icon('check') + esc(x) + '</li>').join('') + '</ul><p class="price num">' + money(p.price) + '</p><div class="btn-row"><a class="btn ' + (p.popular ? 'btn-primary' : 'btn-ghost') + '" href="/book?package=' + p.id + '">Book this</a><a class="btn btn-ghost" href="/package?id=' + p.id + '" aria-label="Details of ' + esc(p.name) + '">Details</a></div></article>';
  }
  const grid = $('#packages-grid'); if (grid) grid.innerHTML = PACKAGES.map(card).join('');

  const cmp = $('#compare'); if (cmp) {
    const list = ["beginner-auto", "beginner-manual", "women-only"].map(Booking.pack), row = (t, f) => '<tr><th scope="row">' + t + '</th>' + list.map((p) => '<td>' + f(p) + '</td>').join('') + '</tr>';
    const has = (p, w) => p.includes.some((x) => x.toLowerCase().includes(w)) ? 'Included' : 'Not included';
    cmp.innerHTML = '<table><thead><tr><th scope="col">Compare</th>' + list.map((p) => '<th scope="col">' + esc(p.name) + '</th>').join('') + '</tr></thead><tbody>' + row('Lessons', (p) => p.lessons) + row('Road time', (p) => hours(p) + ' hours') + row('Gearbox', (p) => esc(p.transmission)) + row('Theory classes', (p) => has(p, 'theory')) + row('Pickup', (p) => has(p, 'pickup')) + row('Mock test', (p) => has(p, 'mock test')) + row('Price', (p) => '<strong>' + money(p.price) + '</strong>') + '</tbody></table>';
  }
  const people = $('#people'); if (people) people.innerHTML = INSTRUCTORS.map((t) => '<article class="person"><img src="' + t.photo + '" alt="Portrait of ' + esc(t.name) + '" width="480" height="480" loading="lazy"><div><h3>' + esc(t.name) + '</h3><p>' + t.years + ' years teaching. ' + esc(t.languages.join(' and ')) + '.</p><p>' + esc(t.specialty) + '</p><p class="hint">' + icon('clock') + esc(t.hint) + '</p></div></article>').join('');
  const areas = $('#areas-list'); if (areas) areas.innerHTML = PICKUPS.map((a) => '<span class="tag">' + icon('map-pin') + esc(a) + '</span>').join('');
  const pop = PACKAGES.find((p) => p.popular), badge = $('#hero-lessons'); if (badge && pop) badge.textContent = pop.lessons;
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-batch]'); if (b) Booking.setBatch(b.dataset.batch); });
  Booking.onChange((s) => UI.$$('[data-batch]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.batch === s.batch))));

  const view = $('#package'); if (!view) return;
  const p = Booking.pack(UI.param('id'));
  if (!p) {
    document.title = 'Package not found';
    view.innerHTML = '<div class="container" style="padding-block:72px 120px"><div class="empty">' + icon('signpost') + '<h1 style="font-size:2rem">We could not find that package</h1><p>The link may be old. All current packages are on the home page.</p><div class="btn-row"><a class="btn btn-primary" href="/#packages">See packages</a></div></div></div>'; return;
  }
  document.title = p.name + ' driving package';
  const manual = /manual|choice/i.test(p.transmission), bike = p.id === 'motorcycle';
  const topics = TOPICS.filter((t) => t[1] === 'all' || (t[1] === 'manual' && manual) || (t[1] === 'car' && !bike)).map((t) => t[0]).slice(p.id === 'refresher' ? 4 : 0);
  /* Spread the lessons over the topics so the plan always adds up to the package's lesson count. */
  let at = 1; const plan = []; const picked = topics.length > p.lessons ? topics.slice(0, p.lessons - 1).concat(topics[topics.length - 1]) : topics;
  picked.forEach((t, i) => { const n = Math.floor(p.lessons / picked.length) + (i < p.lessons % picked.length ? 1 : 0); plan.push([n > 1 ? 'Lessons ' + at + '–' + (at + n - 1) : 'Lesson ' + at, t]); at += n; });
  const i = PACKAGES.indexOf(p), sorted = PACKAGES.filter((x) => x !== p && x.id !== 'motorcycle').sort((a, b) => a.price - b.price), down = sorted.filter((x) => x.price < p.price).pop(), up = sorted.find((x) => x.price > p.price);
  const alt = (x, t) => x ? '<a class="opt" href="/package?id=' + x.id + '"><strong>' + t + ': ' + esc(x.name) + '</strong><span>' + x.lessons + ' lessons, ' + money(x.price) + '</span></a>' : '';
  view.innerHTML = '<div class="container"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/#packages">Packages</a><span>/</span><span>' + esc(p.name) + '</span></nav><div class="detail"><div><section>' + UI.img(p.image, p.name + ' training', 1100, 550, 'detail-hero') +
    '<h1 style="font-size:clamp(2.2rem,5vw,3.8rem)">' + esc(p.name) + '</h1><p class="lead" style="margin-top:16px">' + esc(p.summary) + '</p><dl class="facts"><div><dt>Lessons</dt><dd>' + p.lessons + '</dd></div><div><dt>Each lesson</dt><dd>' + p.minutesPerLesson + ' min</dd></div><div><dt>Vehicle</dt><dd>' + esc(p.vehicle) + '</dd></div><div><dt>Gearbox</dt><dd>' + esc(p.transmission) + '</dd></div></dl></section>' +
    '<section><h2>What the fee covers</h2><div class="grid-2"><ul class="ticks">' + p.includes.map((x) => '<li>' + icon('check') + '<span>' + esc(x) + '</span></li>').join('') + '</ul><ul class="ticks no">' + p.excludes.map((x) => '<li>' + icon('x') + '<span>' + esc(x) + '</span></li>').join('') + '</ul></div></section>' +
    '<section><h2>Lesson by lesson</h2><ol class="plan">' + plan.map((x) => '<li><b>' + x[0] + '</b><span>' + esc(x[1]) + '</span></li>').join('') + '</ol></section>' +
    '<section><h2>Who can join</h2><ul class="ticks"><li>' + icon('id-card') + '<span>Age ' + CONFIG.booking.minAge + ' or over to train. A licence needs a higher age, so check the current BRTA rule for your category.</span></li><li>' + icon('users') + '<span>Under ' + CONFIG.booking.adultAge + '? A guardian must give consent on the booking form.</span></li><li>' + icon('shield-check') + '<span>We teach and prepare you. The licence decision belongs to the authority, and we cannot promise a result.</span></li></ul></section>' +
    '<section><h2>Need more or less?</h2><div class="opts">' + alt(down, 'Lighter') + alt(up, 'Fuller') + '</div></section></div>' +
    '<aside class="side"><p class="price num">' + money(p.price) + '</p><p class="muted">' + money(p.price / p.lessons) + ' per lesson. Pay at the school after we confirm your seat.</p><a class="btn btn-primary btn-block" href="/book?package=' + p.id + '">Book this package</a><a class="btn btn-ghost btn-block" href="/book?package=' + p.id + '#slots">See free slots</a></aside></div></div>' +
    '<div class="action-bar"><strong class="price num" style="font-size:1.3rem">' + money(p.price) + '</strong><a class="btn btn-primary btn-sm" href="/book?package=' + p.id + '">Book this package</a></div>';
})();
