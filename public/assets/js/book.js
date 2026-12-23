/* book.js: the booking form and its WhatsApp message. */
'use strict';
(function () {
  const { $, $$, esc, money } = UI, form = $('#book-form'), K = CONFIG.storageKeys; let done = false;
  const wanted = UI.param('package'); if (Booking.pack(wanted)) Booking.setPackage(wanted);
  $('#pk-list').innerHTML = PACKAGES.map((p, i) => '<label class="opt"><input type="radio" name="package" value="' + p.id + '"' + (i ? '' : ' id="pk-first"') + '><strong>' + esc(p.name) + '</strong><span>' + p.lessons + ' lessons, ' + money(p.price) + '</span></label>').join('');
  $('#pickup').insertAdjacentHTML('beforeend', PICKUPS.map((a) => '<option>' + esc(a) + '</option>').join('') + '<option value="At the school">I will come to the school</option>');
  $('#instructor').insertAdjacentHTML('beforeend', INSTRUCTORS.map((t) => '<option>' + esc(t.name) + '</option>').join(''));
  UI.fill(form, UI.store.get(K.student, {}));

  function grid(s) {
    const days = Booking.days(), had = document.activeElement && document.activeElement.dataset.slot;
    $('#slot-grid').innerHTML = '<span></span>' + days.map((d) => '<span class="h">' + d.toLocaleDateString('en-GB', { weekday: 'short' }) + '<br>' + d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + '</span>').join('') +
      WINDOWS.map((w) => '<span class="r">' + w.label + '<small class="muted">' + w.time + '</small></span>' + days.map((d) => {
        const date = UI.iso(d), st = Booking.status(date, w.id, s.batch), on = s.date === date && s.window === w.id;
        return '<button type="button" class="slot" data-slot="' + date + '|' + w.id + '" aria-pressed="' + on + '" aria-label="' + UI.niceDate(d) + ', ' + w.label + ' ' + w.time + ', ' + st.text + '"' + (st.ok ? '' : ' disabled') + '>' + (on ? 'Chosen' : st.text) + '</button>';
      }).join('')).join('');
    if (had) { const b = $('[data-slot="' + had + '"]'); if (b) b.focus(); }
  }
  /* Arrow keys move between free slots. */
  $('#slot-grid').addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7 }[e.key]; if (!step) return;
    const all = $$('.slot'); let i = all.indexOf(document.activeElement); if (i < 0) return; e.preventDefault();
    for (i += step; i >= 0 && i < all.length; i += step) if (!all[i].disabled) { all[i].focus(); return; }
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-batch]'), s = e.target.closest('[data-slot]');
    if (b) Booking.setBatch(b.dataset.batch);
    if (s) { const v = s.dataset.slot.split('|'); Booking.setSlot(v[0], v[1]); }
  });
  form.addEventListener('change', (e) => { if (e.target.name === 'package') Booking.setPackage(e.target.value); });

  const age = $('#age'), minor = () => { const a = Number(age.value); return age.value !== '' && a < CONFIG.booking.adultAge; };
  const guardian = () => { $('#guardian-field').hidden = !minor(); $('#guardian').required = minor(); };
  age.addEventListener('input', guardian); guardian();

  Booking.onChange((s) => {
    if (done) return; grid(s); $$('[data-batch]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.batch === s.batch)));
    $$('input[name="package"]').forEach((r) => { r.checked = r.value === s.package; });
    const x = Booking.summary(), p = x.package;
    $('#sum').innerHTML = [['Package', p ? p.name : 'Not chosen'], ['Vehicle', p ? p.vehicle : '–'], ['Lessons', p ? p.lessons : '–'], ['First slot', x.slotText || 'Not chosen']].map((r) => '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>').join('');
    $$('[data-total]').forEach((t) => { t.textContent = p ? money(p.price) : 'Choose a package'; });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault(); const v = UI.values(form), errors = Booking.validate(), a = Number(v.age);
    if (v.name.length < 2) errors.push(['name', 'Enter the student name']);
    if (!UI.phoneOk(v.phone)) errors.push(['phone', 'Enter an 11 digit mobile number that starts with 01']);
    if (!v.age || !Number.isInteger(a) || a < CONFIG.booking.minAge || a > 80) errors.push(['age', 'Students must be between ' + CONFIG.booking.minAge + ' and 80']);
    if (minor() && v.guardian.length < 2) errors.push(['guardian', 'Enter a guardian name for a student under ' + CONFIG.booking.adultAge]);
    if (!v.pickup) errors.push(['pickup', 'Choose a pickup point']);
    if (!v.documents) errors.push(['documents', 'Confirm that you will bring your documents']);
    if (!v.consent) errors.push(['consent', 'Allow us to contact you about this booking']);
    if (!UI.report($('#errors'), errors)) return;
    if (v.save) UI.store.set(K.student, { name: v.name, phone: v.phone, age: v.age, pickup: v.pickup, guardian: v.guardian, save: true }); else UI.store.del(K.student);
    const x = Booking.summary(), p = x.package, id = UI.ref(), f = UI.fields;
    const text = UI.fit(() => UI.lines('🚗 DRIVING LESSON BOOKING — Ref: ' + id, f(['👤 Name', v.name], ['📞', UI.cleanPhone(v.phone)], ['🎂 Age', v.age]), f(['🎓 Package', p.name + ' (' + money(p.price) + ')'], ['🚙 Vehicle', p.vehicle]), f(['🗓️ Batch', x.batch === 'any' ? '' : x.batch], ['⏰ Slot', x.slotText], ['📍 Pickup', v.pickup]), f(['🧑‍🏫 Instructor preference', v.instructor]), f(['📄 Experience', v.experience], ['Guardian', minor() ? v.guardian : '']), f(['📝 Note', v.note])));
    done = true; const link = UI.send(text, { ref: id, package: p.id, slot: x.slotText });
    UI.success($('#book-view'), { title: 'Your request is ready to send', text: 'Press send in WhatsApp. Your seat for ' + x.slotText + ' is held only after the school replies.', ref: id, link: link, actions: '<a class="btn btn-ghost" href="/">Back to home</a>' });
    const bar = $('.action-bar'); if (bar) bar.remove(); Booking.reset();
  });
  $('#clear-saved').addEventListener('click', () => { UI.store.del(K.student); form.reset(); guardian(); Booking.reset(); UI.toast('Saved details cleared'); });
})();
