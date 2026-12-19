/* Al Hekma - fleet picker: filter by type, choose a real car from the fleet, set pick-up and return, driver and delivery; see availability from the office's dashboard. */
window.FEATURE = (() => {
 const CL = [{ id: 'all', ar: 'الكل', en: 'All' }, { id: 'lux', ar: 'فاخرة', en: 'Luxury' }, { id: 'suv', ar: 'SUV', en: 'SUV' }, { id: 'van', ar: 'فان 7 راكب', en: '7-seat van' }];
 const st = { cls: 'all', car: 'g', from: 1, days: 2, drv: 'no', where: 'office' };
 const L = {
  ar: { kick: 'اختار عربيتك', title: 'شوف العربية، اختار الأيام، <em>وخلاص.</em>', sub: 'دي عربيات حقيقية من أسطولنا. التوافر مربوط بجدول الحجوزات في المكتب.', from: 'الاستلام', back: 'التسليم', days: 'يوم', drv: 'سواق', self: 'من غير سواق', with: 'بسواق', where: 'الاستلام فين', office: 'من المكتب (مدينة نصر)', home: 'توصيل لبيتي / شغلي', airport: 'مطار القاهرة', seats: 'راكب', free: 'متاحة', busy: 'محجوزة في الأيام دي', name: 'الاسم', phone: 'واتساب', book: 'اطلب العربية دي', need: 'اكتب اسمك ورقمك', ok: 'وصل طلبك! رقم الحجز', wa: 'أكد على واتساب', sum: 'ملخص', busyMsg: 'العربية دي محجوزة في الأيام دي، اختار عربية تانية أو غير اليوم' },
  en: { kick: 'Pick your car', title: 'See the car, pick the days, <em>done.</em>', sub: 'These are real cars from our fleet. Availability is linked to the office\'s booking schedule.', from: 'Pick-up', back: 'Return', days: 'day(s)', drv: 'Driver', self: 'Self-drive', with: 'With driver', where: 'Pick up where', office: 'At the office (Nasr City)', home: 'Deliver to my home / work', airport: 'Cairo Airport', seats: 'seats', free: 'Available', busy: 'Booked on these days', name: 'Name', phone: 'WhatsApp', book: 'Request this car', need: 'Add your name and number', ok: 'Request received! Ref.', wa: 'Confirm on WhatsApp', sum: 'Summary', busyMsg: 'This car is booked on these days. Pick another car or change the dates.' }
 };
 const fmt = (ctx, n) => new Date(ctx.DB.off(n) + 'T12:00').toLocaleDateString(ctx.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
 function busyCars(ctx) {
  const a = st.from, b = st.from + st.days - 1, set = new Set(), t0 = new Date(ctx.DB.off(0) + 'T12:00').getTime();
  ctx.DB.items().filter(j => j.car && j.status !== 'cancel' && j.status !== 'back').forEach(j => { const s = Math.round((new Date(j.date + 'T12:00').getTime() - t0) / 864e5), e = s + (+j.days || 1) - 1; if (s <= b && e >= a) set.add(j.car); });
  return set;
 }
 function draw(ctx) {
  const l = L[ctx.lang], busy = busyCars(ctx), list = FLEET.filter(f => st.cls === 'all' || f.cls === st.cls);
  ctx.$('#flGrid').innerHTML = list.map(f => `<button type="button" class="car ${f.id === st.car ? 'on' : ''} ${busy.has(f.id) ? 'x' : ''}" data-car="${f.id}"><img src="${f.img}" alt="${ctx.esc(ctx.nm(f))}" loading="lazy"><span class="car-t"><b>${ctx.nm(f)}</b><small>${f.seats} ${l.seats} · <i class="${busy.has(f.id) ? 'no' : 'yes'}">${busy.has(f.id) ? l.busy : l.free}</i></small></span></button>`).join('');
  ctx.$$('[data-car]').forEach(b => b.onclick = () => { st.car = b.dataset.car; draw(ctx); });
  const f = FLEET.find(x => x.id === st.car);
  ctx.$('#flSum').innerHTML = `<img src="${f.img}" alt=""><div><p class="kick">${l.sum}</p><h3>${ctx.nm(f)}</h3><p><bdi>${fmt(ctx, st.from)}</bdi> → <bdi>${fmt(ctx, st.from + st.days)}</bdi> · <b>${st.days}</b> ${l.days}</p><p>${st.drv === 'yes' ? l.with : l.self} · ${l[st.where]}</p>${busy.has(f.id) ? `<p class="fl-warn">${l.busyMsg}</p>` : ''}</div>`;
  ctx.$('#flBook').disabled = busy.has(f.id);
  ctx.$('#flDays').textContent = st.days;
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat fl-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="fleet"><div class="fl-left"><div class="fl-tabs">${CL.map(c => `<button type="button" data-cls="${c.id}" class="${c.id === st.cls ? 'on' : ''}">${ctx.nm(c)}</button>`).join('')}</div><div class="fl-grid" id="flGrid"></div></div>
   <div class="fl-right"><div class="fl-sum" id="flSum"></div>
    <div class="fl-row"><label><span>${l.from}</span><select id="flFrom">${[0, 1, 2, 3, 4, 5, 6, 7].map(n => `<option value="${n}" ${n === st.from ? 'selected' : ''}>${fmt(ctx, n)}</option>`).join('')}</select></label>
    <div class="fl-step"><span>${l.days}</span><div><button type="button" id="flMinus">−</button><b id="flDays">${st.days}</b><button type="button" id="flPlus">+</button></div></div></div>
    <div class="fl-tg">${[['no', l.self], ['yes', l.with]].map(([v, x]) => `<button type="button" data-drv="${v}" class="${st.drv === v ? 'on' : ''}">${x}</button>`).join('')}</div>
    <label><span>${l.where}</span><select id="flWhere">${['office', 'home', 'airport'].map(w => `<option value="${w}" ${w === st.where ? 'selected' : ''}>${l[w]}</option>`).join('')}</select></label>
    <div class="fl-row"><label><span>${l.name}</span><input id="flName" autocomplete="name"></label><label><span>${l.phone}</span><input id="flPhone" dir="ltr" inputmode="tel"></label></div>
    <button type="button" class="btn pri wide" id="flBook">${l.book}</button><p class="err" id="flErr" hidden>${l.need}</p><div class="fl-ok" id="flOk" hidden></div>
   </div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; draw(ctx);
   ctx.$$('[data-cls]').forEach(b => b.onclick = () => { st.cls = b.dataset.cls; ctx.$$('[data-cls]').forEach(x => x.classList.toggle('on', x === b)); const first = FLEET.find(f => st.cls === 'all' || f.cls === st.cls); if (first && !(st.cls === 'all' || FLEET.find(f => f.id === st.car).cls === st.cls)) st.car = first.id; draw(ctx); });
   ctx.$$('[data-drv]').forEach(b => b.onclick = () => { st.drv = b.dataset.drv; ctx.$$('[data-drv]').forEach(x => x.classList.toggle('on', x === b)); draw(ctx); });
   $('#flFrom').onchange = e => { st.from = +e.target.value; draw(ctx); };
   $('#flWhere').onchange = e => { st.where = e.target.value; draw(ctx); };
   $('#flMinus').onclick = () => { st.days = Math.max(1, st.days - 1); draw(ctx); };
   $('#flPlus').onclick = () => { st.days = Math.min(30, st.days + 1); draw(ctx); };
   $('#flBook').onclick = () => {
    const l = L[ctx.lang], n = $('#flName').value.trim(), ph = $('#flPhone').value.replace(/\D/g, '');
    if (n.length < 2 || ph.length < 8) { $('#flErr').hidden = false; return; }
    $('#flErr').hidden = true;
    const f = FLEET.find(x => x.id === st.car), svc = st.where === 'airport' ? 'airport' : st.drv === 'yes' ? 'driver' : f.cls === 'lux' ? 'lux' : 'self';
    const it = ctx.DB.add({ name: n, phone: ph, services: [svc], date: ctx.DB.off(st.from), car: st.car, days: st.days, drv: st.drv, where: L.en[st.where], docs: 'no', status: 'new', source: 'website' });
    $('#flOk').hidden = false; $('#flOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`Al Hekma rental ${it.id}: ${f.en}, from ${it.date}, ${st.days} day(s), ${st.drv === 'yes' ? 'with driver' : 'self-drive'}, ${L.en[st.where]}. ${n}`)}">${l.wa}</a>`;
    draw(ctx);
   };
  }
 };
})();
