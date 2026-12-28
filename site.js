{
  const $ = id => document.getElementById(id);
  const list = a => a.map(x => `<li>${x}</li>`).join('');
  const chips = a => a.map(x => `<span>${x}</span>`).join('');
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11"/></svg>';
  const arabic = p => p.ar ? ` <span lang="ar" dir="rtl">${p.ar}</span>` : '';

  $('t').innerHTML = TOOLS.map(([f, n]) => `<li><div><img src="img/tools/${f}.svg" alt=""></div>${n}</li>`).join('');
  $('k').innerHTML = Object.entries(SKILLS).map(([k, v]) => `<div><dt>${k}</dt><dd>${chips(v)}</dd></div>`).join('');
  $('stack').innerHTML = PROJECTS.map(p => `<a class="card" href="#${p.id}"><div class="pic"><img src="img/${p.img}.jpg" alt=""></div><div class="txt"><div><h3>${p.name}${arabic(p)}</h3><p class="mute">${p.tag}</p></div><span class="go">${arrow}</span></div></a>`).join('');

  // Experience: scrolling turns the dial, one step per notch.
  const exp = $('experience'), dial = $('dial'), GAP = 34;
  const flat = matchMedia('(max-height:639px),(prefers-reduced-motion:reduce)');
  dial.insertAdjacentHTML('beforeend', STEPS.map((s, i) => `<span style="transform:rotate(${i * GAP}deg) translateY(calc(var(--r) * -1 - 34px))">${s.when}</span>`).join(''));
  $('steps').innerHTML = STEPS.map(s => `<li data-w="${s.when}"><h3>${s.role} <b>${s.bold}</b></h3><div class="at">${s.at}</div>${s.text.map(t => `<p>${t}</p>`).join('')}<div class="chips">${chips(s.tags)}</div></li>`).join('');
  $('jump').innerHTML = STEPS.map((s, i) => `<button data-i="${i}" aria-label="${s.when}, ${s.at}"></button>`).join('');
  const labels = dial.querySelectorAll('span'), items = $('steps').children, dots = $('jump').children;
  const room = () => exp.offsetHeight - innerHeight;
  const turn = () => {
    if (flat.matches || $('home').hidden) return;
    const at = Math.min(1, Math.max(0, -exp.getBoundingClientRect().top / room())) * (STEPS.length - 1);
    // Hold on each step for a moment, then swing to the next.
    const n = Math.floor(at), f = at - n, ease = Math.min(1, Math.max(0, (f - .25) / .5));
    const pos = n + ease * ease * (3 - 2 * ease), on = Math.round(pos);
    dial.style.transform = `rotate(${-pos * GAP}deg)`;
    for (let i = 0; i < STEPS.length; i++) {
      for (const el of [labels[i], items[i], dots[i]]) el.classList.toggle('on', i === on);
      items[i].style.setProperty('--y', i < on ? '-50px' : '50px');
    }
  };
  let busy = false;
  const queue = () => { if (!busy) { busy = true; requestAnimationFrame(() => { busy = false; turn(); }); } };
  addEventListener('scroll', queue, {passive: true});
  addEventListener('resize', queue);
  $('jump').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) scrollTo({top: exp.offsetTop + room() * b.dataset.i / (STEPS.length - 1), behavior: 'smooth'});
  });

  // Project pages: #rifq, #wathiq and so on.
  const page = p => {
    const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
    return `<a class="back" href="#projects">← All projects</a>
    <div class="pic"><img src="img/${p.img}.jpg" alt="${p.name} preview"></div>
    <h1>${p.name}${arabic(p)}</h1><p class="lead">${p.lead}</p>
    ${p.store ? `<div class="row"><a class="btn main" href="${p.store}" target="_blank" rel="noopener">View on the App Store <i>${arrow}</i></a></div>` : ''}
    <div class="bento"><div class="hot"><small>Made at</small><h3>${p.where}</h3></div><div><small>${p.status}</small><h3>${p.kind}</h3></div>
    ${p.big ? `<div class="wide"><p class="px" style="text-align:left">${p.big[0]}</p><h3 style="font-size:24px">${p.big[1]}</h3></div>` : ''}</div>
    <div class="panel rise"><h2>What it does</h2><ul>${list(p.does)}</ul></div>
    ${p.mine ? `<div class="panel rise"><h2>My work</h2><ul>${list(p.mine)}</ul></div>` : ''}
    ${p.stack ? `<div class="panel rise"><h2>Built with</h2><div class="chips">${chips(p.stack)}</div></div>` : ''}
    <a class="next" href="#${next.id}"><span><small>Next project</small>${next.name}</span><span class="go">${arrow}</span></a>`;
  };
  let last = null;
  const show = () => {
    const id = location.hash.slice(1), p = PROJECTS.find(x => x.id === id), wasCase = !$('case').hidden;
    if (p) {
      $('case').innerHTML = page(p);
      $('home').hidden = true; $('case').hidden = false; last = p;
      scrollTo({top: 0, behavior: 'instant'});
    } else if (wasCase) {
      $('case').hidden = true; $('home').hidden = false;
      const card = id === 'projects' && last ? document.querySelector(`a.card[href="#${last.id}"]`) : null;
      if (card) {
        // Cards are sticky, so measure from the list instead of the card itself.
        const i = PROJECTS.indexOf(last), box = $('stack');
        const y = box.getBoundingClientRect().top + scrollY + i * (card.offsetHeight + 28) - 112;
        scrollTo({top: y, behavior: 'instant'});
      } else $(id || 'about')?.scrollIntoView({behavior: 'instant'});
    }
    document.title = p ? `${p.name} by Rand Aljarbou` : 'Rand Aljarbou portfolio';
    turn();
  };
  addEventListener('hashchange', show);
  show(); turn();

  $('copy').addEventListener('click', async e => {
    try { await navigator.clipboard.writeText('Randaljarbou@outlook.com'); e.target.textContent = 'Copied'; }
    catch { e.target.textContent = 'Select and copy'; }
  });
}
