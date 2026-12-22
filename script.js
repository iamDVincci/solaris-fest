(() => {
  'use strict';

  const EDITIONS = {
    lagos: {
      symbol: '₦',
      label: 'Lagos Beachfront edition · Landmark & Oniru shoreline, priced in NGN.',
      tiers: [
        { id: 'ga', name: 'General Admission', desc: 'Full three-day access to Main Solar Stage, Lagoon Sound System, and Art Pavilion.', price: 85000 },
        { id: 'vip', name: 'VIP Terrace', desc: 'Elevated ocean-view deck, fast-track lane, private lounges, and shaded dining bars.', price: 210000 },
        { id: 'backstage', name: 'Backstage & Soundcheck', desc: 'Guided soundcheck access, artist green-room terrace, and festival merch kit.', price: 460000 }
      ],
      addons: { shuttle: 35000, vinyl: 58000 }
    },
    london: {
      symbol: '£',
      label: 'London Drumsheds edition · Meridian Water industrial warehouse, priced in GBP.',
      tiers: [
        { id: 'ga', name: 'General Admission', desc: 'Full three-day access across all indoor sound rooms and lighting installations.', price: 115 },
        { id: 'vip', name: 'VIP Terrace', desc: 'Balcony sightlines, expedited entry, dedicated coat check, and cocktail bar.', price: 245 },
        { id: 'backstage', name: 'Backstage & Soundcheck', desc: 'Production walk-through, artist lounge access, and numbered screenprint poster.', price: 420 }
      ],
      addons: { shuttle: 28, vinyl: 42 }
    }
  };

  const ARTISTS = [
    { id: 'kofi', name: 'Kofi Mensa', origin: 'Lagos / Accra', genre: 'Afrobeats', day: 'fri', stage: 'Main Solar Stage', img: './assets/artist-01.webp', freqs: [220, 277.2, 329.6, 440], bpm: 108 },
    { id: 'zainab', name: 'Zainab Bello', origin: 'Lagos', genre: 'Alté Soul', day: 'fri', stage: 'Lagoon Sound System', img: './assets/artist-02.webp', freqs: [261.6, 311.1, 392, 466.2], bpm: 96 },
    { id: 'teo', name: 'Téo Sound', origin: 'Abidjan / Paris', genre: 'Afro-House', day: 'sat', stage: 'Lagoon Sound System', img: './assets/artist-03.webp', freqs: [196, 246.9, 293.7, 370], bpm: 120 },
    { id: 'nora', name: 'Nora Adjei', origin: 'Lagos', genre: 'Live Percussion', day: 'sat', stage: 'Main Solar Stage', img: './assets/artist-04.webp', freqs: [174.6, 220, 261.6, 349.2], bpm: 114 },
    { id: 'darius', name: 'Darius Cole', origin: 'London', genre: 'UK Garage / Afro', day: 'sun', stage: 'Lagoon Sound System', img: './assets/artist-05.webp', freqs: [233.1, 293.7, 349.2, 415.3], bpm: 128 },
    { id: 'amina', name: 'Amina Diallo', origin: 'Dakar / London', genre: 'Afro-Jazz Brass', day: 'fri', stage: 'Art Pavilion', img: './assets/artist-06.webp', freqs: [293.7, 349.2, 440, 523.3], bpm: 92 },
    { id: 'juno', name: 'Juno Kalu', origin: 'Port Harcourt', genre: 'Afro-Fusion', day: 'sun', stage: 'Main Solar Stage', img: './assets/artist-07.webp', freqs: [246.9, 311.1, 370, 493.9], bpm: 104 },
    { id: 'sora', name: 'Sora Labs', origin: 'London / Lagos', genre: 'Audio-Visual Live', day: 'sat', stage: 'Art Pavilion', img: './assets/artist-08.webp', freqs: [164.8, 196, 246.9, 329.6], bpm: 118 }
  ];

  const TIMETABLE = [
    { id: 's-1', day: 'fri', start: '19:00', end: '20:15', artist: 'Amina Diallo', genre: 'Afro-Jazz Brass', stage: 'Art Pavilion' },
    { id: 's-2', day: 'fri', start: '19:30', end: '20:45', artist: 'Zainab Bello', genre: 'Alté Soul', stage: 'Lagoon Sound System' },
    { id: 's-3', day: 'fri', start: '21:00', end: '22:30', artist: 'Kofi Mensa', genre: 'Afrobeats', stage: 'Main Solar Stage' },
    { id: 's-4', day: 'fri', start: '22:30', end: '23:55', artist: 'Darius Cole (Late Set)', genre: 'UK Garage', stage: 'Lagoon Sound System' },
    { id: 's-5', day: 'sat', start: '18:30', end: '20:00', artist: 'Sora Labs', genre: 'Audio-Visual Live', stage: 'Art Pavilion' },
    { id: 's-6', day: 'sat', start: '19:15', end: '20:45', artist: 'Téo Sound', genre: 'Afro-House', stage: 'Lagoon Sound System' },
    { id: 's-7', day: 'sat', start: '21:15', end: '22:45', artist: 'Nora Adjei', genre: 'Live Percussion', stage: 'Main Solar Stage' },
    { id: 's-8', day: 'sat', start: '22:45', end: '23:55', artist: 'Kofi Mensa B2B Téo Sound', genre: 'Sunset Closer', stage: 'Main Solar Stage' },
    { id: 's-9', day: 'sun', start: '18:00', end: '19:30', artist: 'Amina Diallo Ensemble', genre: 'Brass Collective', stage: 'Art Pavilion' },
    { id: 's-10', day: 'sun', start: '19:00', end: '20:30', artist: 'Darius Cole', genre: 'UK Garage / Afro', stage: 'Lagoon Sound System' },
    { id: 's-11', day: 'sun', start: '20:45', end: '22:15', artist: 'Juno Kalu', genre: 'Afro-Fusion', stage: 'Main Solar Stage' },
    { id: 's-12', day: 'sun', start: '22:20', end: '23:55', artist: 'Solaris Finale Sound', genre: 'Full Lineup', stage: 'Main Solar Stage' }
  ];

  const DAY_LABEL = { fri: 'Fri Dec 18', sat: 'Sat Dec 19', sun: 'Sun Dec 20' };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  const state = {
    edition: 'lagos',
    day: 'fri',
    stage: 'all',
    schedule: new Set(loadJSON('solaris_schedule_v1', ['s-3', 's-7'])),
    qty: { ga: 1, vip: 0, backstage: 0 },
    promoApplied: false,
    playingId: null,
    lastPass: loadJSON('solaris_passes_v1', null)
  };

  function fmt(val) {
    return EDITIONS[state.edition].symbol + Math.round(val).toLocaleString('en-US');
  }

  let toastTimer = null;
  function notify(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 2400);
  }

  // Header & Mobile Drawer
  const siteHeader = document.getElementById('site-header');
  function syncHeader() {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  mobileMenuBtn.addEventListener('click', () => {
    const open = mobileDrawer.hidden;
    mobileDrawer.hidden = !open;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Scroll-Velocity Kinetic Marquee
  const mTop = document.getElementById('marquee-top');
  const mBot = document.getElementById('marquee-bot');
  let mxTop = 0;
  let mxBot = 0;
  let lastY = window.scrollY;
  let velBoost = 0;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function stepMarquee() {
    if (!reducedMotion) {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      velBoost = velBoost * 0.9 + Math.min(18, Math.abs(dy)) * 0.14;
      const speed = 0.55 + velBoost;

      mxTop -= speed;
      mxBot += speed * 0.85;
      const wTop = Math.max(600, mTop.scrollWidth / 2);
      const wBot = Math.max(600, mBot.scrollWidth / 2);
      if (mxTop <= -wTop) mxTop += wTop;
      if (mxBot >= 0) mxBot -= wBot;
      mTop.style.transform = `translate3d(${mxTop.toFixed(1)}px, 0, 0)`;
      mBot.style.transform = `translate3d(${mxBot.toFixed(1)}px, 0, 0)`;
    }
    requestAnimationFrame(stepMarquee);
  }
  if (!reducedMotion) requestAnimationFrame(stepMarquee);

  // Web Audio API Groove Preview Synth
  let audioCtx = null;
  let synthTimer = null;

  function stopPreview() {
    clearInterval(synthTimer);
    synthTimer = null;
    state.playingId = null;
    document.getElementById('audio-status').textContent = 'Drag sideways or use controls to inspect acts';
    document.querySelectorAll('.audio-btn').forEach((b) => {
      b.classList.remove('is-playing');
      b.setAttribute('aria-pressed', 'false');
      b.querySelector('.audio-label').textContent = 'Preview sound';
    });
  }

  function playPreview(artist) {
    if (state.playingId === artist.id) {
      stopPreview();
      return;
    }
    stopPreview();
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        let step = 0;
        const beatMs = Math.round((60000 / artist.bpm) * 0.5);
        const trigger = () => {
          const now = audioCtx.currentTime;
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = step % 2 === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(artist.freqs[step % artist.freqs.length], now);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.26);
          step += 1;
        };
        trigger();
        synthTimer = setInterval(trigger, beatMs);
      }
    } catch (_) {
      // Visual playback state still activates if browser blocks audio
    }

    state.playingId = artist.id;
    document.getElementById('audio-status').textContent = `Playing synth preview: ${artist.name} (${artist.bpm} BPM)`;
    const btn = document.querySelector(`[data-play-id="${artist.id}"]`);
    if (btn) {
      btn.classList.add('is-playing');
      btn.setAttribute('aria-pressed', 'true');
      btn.querySelector('.audio-label').textContent = 'Stop preview';
    }
  }

  // Interactive Artist Lineup Slider
  const vp = document.getElementById('lineup-viewport');
  const track = document.getElementById('lineup-track');
  const counter = document.getElementById('lineup-counter');
  const progress = document.getElementById('lineup-progress');
  const thumb = document.getElementById('lineup-thumb');
  let cur = 0;
  let target = 0;
  let rafId = null;

  function maxShift() {
    return Math.max(0, track.scrollWidth - vp.clientWidth);
  }

  function syncLineupUI(x, ms) {
    const p = ms > 0 ? Math.max(0, Math.min(1, x / ms)) : 0;
    thumb.style.left = `${(p * 62).toFixed(2)}%`;
    progress.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    const idx = Math.min(ARTISTS.length, Math.max(1, Math.round(p * (ARTISTS.length - 1)) + 1));
    counter.textContent = `${String(idx).padStart(2, '0')} / ${String(ARTISTS.length).padStart(2, '0')}`;
  }

  function stepLineup() {
    rafId = null;
    if (window.innerWidth <= 900) return;
    const ms = maxShift();
    target = Math.max(0, Math.min(ms, target));
    cur += (target - cur) * 0.16;
    if (Math.abs(target - cur) < 0.4) cur = target;
    track.style.transform = `translate3d(${(-cur).toFixed(1)}px, 0, 0)`;
    syncLineupUI(cur, ms);
    if (Math.abs(target - cur) >= 0.4) rafId = requestAnimationFrame(stepLineup);
  }

  function kickLineup() {
    if (rafId === null) rafId = requestAnimationFrame(stepLineup);
  }

  function renderLineup() {
    track.innerHTML = ARTISTS.map((a) => `
      <article class="artist-card">
        <div class="artist-img">
          <img src="${a.img}" alt="${a.name} performing live" draggable="false">
        </div>
        <div class="artist-body">
          <h3 class="artist-name">${a.name}</h3>
          <p class="artist-meta">${a.genre} · ${a.origin}</p>
          <p class="artist-meta">${DAY_LABEL[a.day]} · ${a.stage}</p>
          <button type="button" class="audio-btn" data-play-id="${a.id}" aria-pressed="false">
            <span class="audio-label">Preview sound</span>
            <span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
        </div>
      </article>
    `).join('');

    track.querySelectorAll('[data-play-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const artist = ARTISTS.find((a) => a.id === btn.dataset.playId);
        if (artist) playPreview(artist);
      });
    });
  }

  document.getElementById('lineup-prev').addEventListener('click', () => {
    if (window.innerWidth <= 900) track.scrollBy({ left: -286, behavior: 'smooth' });
    else { target = Math.max(0, target - 322); kickLineup(); }
  });
  document.getElementById('lineup-next').addEventListener('click', () => {
    if (window.innerWidth <= 900) track.scrollBy({ left: 286, behavior: 'smooth' });
    else { target = Math.min(maxShift(), target + 322); kickLineup(); }
  });
  progress.addEventListener('click', (e) => {
    const r = progress.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
    if (window.innerWidth <= 900) {
      const ms = Math.max(0, track.scrollWidth - track.clientWidth);
      track.scrollTo({ left: frac * ms, behavior: 'smooth' });
    } else {
      target = frac * maxShift();
      kickLineup();
    }
  });

  let drag = null;
  vp.addEventListener('pointerdown', (e) => {
    if (window.innerWidth <= 900 || (e.pointerType === 'mouse' && e.button !== 0) || e.target.closest('button')) return;
    drag = { x: e.clientX, start: target, moved: false };
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; vp.classList.add('is-dragging'); }
    if (drag.moved) {
      target = Math.max(0, Math.min(maxShift(), drag.start - dx * 1.15));
      kickLineup();
    }
  });
  window.addEventListener('pointerup', () => {
    drag = null;
    vp.classList.remove('is-dragging');
  });

  // Timetable & Conflict Detection
  function toMins(hhmm) {
    const [h, m] = hhmm.split(':').map(Number);
    return h * 60 + m;
  }

  function findConflicts(list) {
    const saved = list.filter((s) => state.schedule.has(s.id));
    const conflictIds = new Set();
    for (let i = 0; i < saved.length; i += 1) {
      for (let j = i + 1; j < saved.length; j += 1) {
        if (saved[i].day !== saved[j].day) continue;
        const a0 = toMins(saved[i].start);
        const a1 = toMins(saved[i].end);
        const b0 = toMins(saved[j].start);
        const b1 = toMins(saved[j].end);
        if (a0 < b1 && b0 < a1) {
          conflictIds.add(saved[i].id);
          conflictIds.add(saved[j].id);
        }
      }
    }
    return conflictIds;
  }

  function renderTimetable() {
    const conflicts = findConflicts(TIMETABLE);
    const daySlots = TIMETABLE.filter((s) => s.day === state.day && (state.stage === 'all' || s.stage === state.stage));
    const banner = document.getElementById('conflict-banner');
    const dayConflicts = [...conflicts].filter((id) => TIMETABLE.find((s) => s.id === id)?.day === state.day);
    if (dayConflicts.length) {
      banner.hidden = false;
      banner.textContent = `Schedule overlap detected on ${DAY_LABEL[state.day]}. Open My Schedule to adjust competing sets.`;
    } else {
      banner.hidden = true;
    }

    document.getElementById('timetable-list').innerHTML = daySlots.map((s) => {
      const isSaved = state.schedule.has(s.id);
      const isConflict = isSaved && conflicts.has(s.id);
      return `
        <div class="slot-row">
          <div class="slot-time tabular-val">${s.start} to ${s.end}</div>
          <div>
            <p class="slot-artist">${s.artist}</p>
            <p class="slot-sub">${s.genre}${isConflict ? ' · <span class="slot-conflict">Time overlap</span>' : ''}</p>
          </div>
          <div class="slot-stage">${s.stage}</div>
          <button type="button" class="slot-toggle ${isSaved ? 'is-saved' : ''}" data-slot-id="${s.id}" aria-pressed="${isSaved}">
            ${isSaved ? 'Saved' : 'Add set'}
          </button>
        </div>
      `;
    }).join('');

    document.querySelectorAll('[data-slot-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.slotId;
        if (state.schedule.has(id)) {
          state.schedule.delete(id);
          notify('Removed from schedule');
        } else {
          state.schedule.add(id);
          notify('Added to My Schedule');
        }
        saveJSON('solaris_schedule_v1', [...state.schedule]);
        syncCounts();
        renderTimetable();
        renderScheduleDrawer();
      });
    });
  }

  document.querySelectorAll('input[name="fest-day"]').forEach((r) => {
    r.addEventListener('change', (e) => {
      state.day = e.target.value;
      renderTimetable();
    });
  });
  document.getElementById('stage-select').addEventListener('change', (e) => {
    state.stage = e.target.value;
    renderTimetable();
  });

  // Schedule Drawer
  const schedDrawer = document.getElementById('schedule-drawer');
  const scrim = document.getElementById('drawer-scrim');

  function syncCounts() {
    document.querySelectorAll('[data-sched-count]').forEach((el) => {
      el.textContent = String(state.schedule.size);
    });
  }

  function renderScheduleDrawer() {
    const order = { fri: 0, sat: 1, sun: 2 };
    const saved = TIMETABLE
      .filter((s) => state.schedule.has(s.id))
      .sort((a, b) => order[a.day] - order[b.day] || toMins(a.start) - toMins(b.start));
    const conflicts = findConflicts(TIMETABLE);
    const body = document.getElementById('schedule-items');

    if (!saved.length) {
      body.innerHTML = '<p class="slot-sub">No sets saved yet. Add performances from the timetable to build your itinerary.</p>';
      return;
    }

    body.innerHTML = saved.map((s) => `
      <div class="sched-item">
        <div>
          <strong>${s.artist}</strong>
          <p class="tabular-val">${DAY_LABEL[s.day]} · ${s.start} to ${s.end}</p>
          <p>${s.stage}${conflicts.has(s.id) ? ' · Time overlap' : ''}</p>
        </div>
        <button type="button" class="rm-sched" data-rm-slot="${s.id}">Remove</button>
      </div>
    `).join('');

    body.querySelectorAll('[data-rm-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.schedule.delete(btn.dataset.rmSlot);
        saveJSON('solaris_schedule_v1', [...state.schedule]);
        syncCounts();
        renderTimetable();
        renderScheduleDrawer();
      });
    });
  }

  function openSchedule() {
    renderScheduleDrawer();
    scrim.hidden = false;
    schedDrawer.classList.add('is-open');
    schedDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeSchedule() {
    schedDrawer.classList.remove('is-open');
    schedDrawer.setAttribute('aria-hidden', 'true');
    scrim.hidden = true;
    document.body.style.overflow = '';
  }

  document.getElementById('open-schedule').addEventListener('click', openSchedule);
  document.getElementById('close-schedule').addEventListener('click', closeSchedule);
  scrim.addEventListener('click', closeSchedule);
  document.getElementById('copy-schedule').addEventListener('click', () => {
    const lines = TIMETABLE
      .filter((s) => state.schedule.has(s.id))
      .map((s) => `${DAY_LABEL[s.day]} ${s.start} ${s.artist} (${s.stage})`);
    const text = lines.length ? `Solaris Fest Schedule\n${lines.join('\n')}` : 'Solaris Fest Schedule (empty)';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => notify('Itinerary copied to clipboard')).catch(() => notify('Itinerary ready to copy'));
    } else {
      notify('Itinerary ready to copy');
    }
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && schedDrawer.classList.contains('is-open')) closeSchedule();
  });

  // Pass Configurator & Digital QR Pass
  function renderTiers() {
    const ed = EDITIONS[state.edition];
    document.getElementById('edition-venue-copy').textContent = ed.label;
    document.getElementById('addon-shuttle-price').textContent = fmt(ed.addons.shuttle);
    document.getElementById('addon-vinyl-price').textContent = fmt(ed.addons.vinyl);

    document.getElementById('tiers-list').innerHTML = ed.tiers.map((t) => `
      <div class="tier-row">
        <div>
          <h3 class="tier-title">${t.name}</h3>
          <p class="tier-desc">${t.desc}</p>
        </div>
        <div>
          <p class="tier-price tabular-val">${fmt(t.price)}</p>
          <div class="stepper">
            <button type="button" data-tier-dec="${t.id}" aria-label="Decrease ${t.name} quantity">−</button>
            <span class="tabular-val">${state.qty[t.id] || 0}</span>
            <button type="button" data-tier-inc="${t.id}" aria-label="Increase ${t.name} quantity">+</button>
          </div>
        </div>
      </div>
    `).join('');

    document.querySelectorAll('[data-tier-dec]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.tierDec;
        state.qty[id] = Math.max(0, (state.qty[id] || 0) - 1);
        renderTiers();
        renderTotals();
      });
    });
    document.querySelectorAll('[data-tier-inc]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.tierInc;
        state.qty[id] = Math.min(8, (state.qty[id] || 0) + 1);
        renderTiers();
        renderTotals();
      });
    });
  }

  function renderTotals() {
    const ed = EDITIONS[state.edition];
    const subtotal = ed.tiers.reduce((sum, t) => sum + t.price * (state.qty[t.id] || 0), 0);
    const totalCount = ed.tiers.reduce((sum, t) => sum + (state.qty[t.id] || 0), 0);
    const discount = state.promoApplied ? Math.round(subtotal * 0.15) : 0;
    const shuttleOn = document.getElementById('addon-shuttle').checked;
    const vinylOn = document.getElementById('addon-vinyl').checked;
    const addons = (shuttleOn ? ed.addons.shuttle * Math.max(1, totalCount) : 0) + (vinylOn ? ed.addons.vinyl : 0);
    const fee = Math.round((subtotal - discount + addons) * 0.05);
    const total = subtotal - discount + addons + fee;

    document.getElementById('sum-sub').textContent = fmt(subtotal);
    document.getElementById('sum-disc-row').hidden = !state.promoApplied;
    document.getElementById('sum-disc').textContent = '-' + fmt(discount);
    document.getElementById('sum-addons').textContent = fmt(addons);
    document.getElementById('sum-fee').textContent = fmt(fee);
    document.getElementById('sum-total').textContent = fmt(total);
    return { subtotal, totalCount, total };
  }

  function buildQrSvg(code) {
    let seed = 0;
    for (let i = 0; i < code.length; i += 1) seed = (seed * 31 + code.charCodeAt(i)) % 9973;
    const rects = [];
    for (let r = 0; r < 9; r += 1) {
      for (let c = 0; c < 9; c += 1) {
        const corner = (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
        const bit = corner || ((seed + r * 17 + c * 31) % 3 !== 0);
        if (bit) rects.push(`<rect x="${c * 10 + 2}" y="${r * 10 + 2}" width="8" height="8" fill="#11100E"/>`);
      }
    }
    return `<svg width="92" height="92" viewBox="0 0 94 94" aria-hidden="true"><rect width="94" height="94" fill="#FAF5EC"/>${rects.join('')}</svg>`;
  }

  function showPass(pass) {
    const box = document.getElementById('digital-pass');
    box.hidden = false;
    box.innerHTML = `
      <div>
        <strong>${pass.code}</strong>
        <p>${pass.holder} · ${pass.count} pass${pass.count === 1 ? '' : 'es'}</p>
        <p>${pass.edition === 'lagos' ? 'Lagos Beachfront' : 'London Drumsheds'} · ${pass.totalText}</p>
      </div>
      ${buildQrSvg(pass.code)}
    `;
  }

  function setEdition(ed) {
    state.edition = ed;
    document.querySelectorAll('input[name="edition"], input[name="edition-mobile"]').forEach((r) => {
      r.checked = r.value === ed;
    });
    renderTiers();
    renderTotals();
  }
  document.querySelectorAll('input[name="edition"], input[name="edition-mobile"]').forEach((r) => {
    r.addEventListener('change', (e) => setEdition(e.target.value));
  });

  document.getElementById('addon-shuttle').addEventListener('change', renderTotals);
  document.getElementById('addon-vinyl').addEventListener('change', renderTotals);
  document.getElementById('apply-promo').addEventListener('click', () => {
    const code = document.getElementById('promo-input').value.trim().toUpperCase();
    const msg = document.getElementById('promo-status');
    if (code === 'SOLARIS15') {
      state.promoApplied = true;
      msg.textContent = 'SOLARIS15 applied: 15% off passes.';
    } else {
      state.promoApplied = false;
      msg.textContent = code ? 'Code not recognized. Try SOLARIS15.' : '';
    }
    renderTotals();
  });

  document.getElementById('pass-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const err = document.getElementById('pass-error');
    const name = document.getElementById('buyer-name').value.trim();
    const emailEl = document.getElementById('buyer-email');
    const { totalCount, total } = renderTotals();
    if (totalCount < 1) {
      err.textContent = 'Select at least one festival pass.';
      return;
    }
    if (!name || !emailEl.validity.valid) {
      err.textContent = 'Enter your name and a valid email address.';
      return;
    }
    err.textContent = '';
    const code = `SLR-${Math.floor(100000 + Math.random() * 899999)}`;
    const pass = { code, holder: name, count: totalCount, edition: state.edition, totalText: fmt(total) };
    state.lastPass = pass;
    saveJSON('solaris_passes_v1', pass);
    showPass(pass);
    notify(`Digital pass ${code} issued`);
  });

  // Newsletter & Giant Footer Wordmark
  document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email');
    const status = document.getElementById('newsletter-status');
    if (!email.value || !email.validity.valid) {
      status.textContent = 'Enter a valid email address.';
      return;
    }
    status.textContent = 'Subscribed to Solaris Fest set time alerts.';
    email.value = '';
  });

  const wordmarkEl = document.getElementById('giant-wordmark');
  function sizeWordmark() {
    if (!wordmarkEl || !wordmarkEl.parentElement) return;
    const probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:800 100px/0.88 "Syne",sans-serif;letter-spacing:-0.02em';
    probe.textContent = 'SOLARIS FEST';
    document.body.append(probe);
    const ratio = probe.getBoundingClientRect().width / 100;
    probe.remove();
    const cs = getComputedStyle(wordmarkEl.parentElement);
    const avail = wordmarkEl.parentElement.clientWidth - parseFloat(cs.paddingLeft || '0') - parseFloat(cs.paddingRight || '0');
    const fit = (Math.max(180, avail) * 0.94) / Math.max(1, ratio);
    wordmarkEl.style.fontSize = `${Math.max(30, Math.min(fit, 180))}px`;
  }
  sizeWordmark();
  document.fonts.ready.then(sizeWordmark);
  window.addEventListener('resize', sizeWordmark, { passive: true });

  // Boot
  syncCounts();
  renderLineup();
  renderTimetable();
  renderScheduleDrawer();
  renderTiers();
  renderTotals();
  if (state.lastPass) showPass(state.lastPass);
})();
