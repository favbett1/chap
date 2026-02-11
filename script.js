const slotsData = [
  ['Sweet Bonanza', 'Pragmatic Play', 96.51],
  ['Gates of Olympus', 'Pragmatic Play', 96.5],
  ['The Dog House Megaways', 'Pragmatic Play', 96.55],
  ['Big Bass Bonanza', 'Pragmatic Play', 96.71],
  ['Big Bass Splash', 'Pragmatic Play', 96.7],
  ['Sugar Rush', 'Pragmatic Play', 96.5],
  ['Wolf Gold', 'Pragmatic Play', 96.01],
  ['Starlight Princess', 'Pragmatic Play', 96.5],
  ['Book of Dead', "Play'n GO", 96.21],
  ['Reactoonz', "Play'n GO", 96.51],
  ['Legacy of Dead', "Play'n GO", 96.58],
  ['Rise of Olympus', "Play'n GO", 96.5],
  ['Rich Wilde and the Tome of Madness', "Play'n GO", 96.25],
  ['Starburst', 'NetEnt', 96.09],
  ['Starburst XXXtreme', 'NetEnt', 96.26],
  ['Gonzo’s Quest', 'NetEnt', 95.97],
  ['Dead or Alive 2', 'NetEnt', 96.8],
  ['Divine Fortune', 'NetEnt', 96.59],
  ['Fruit Party', 'Pragmatic Play', 96.47],
  ['Wanted Dead or a Wild', 'Hacksaw Gaming', 96.38],
  ['Chaos Crew', 'Hacksaw Gaming', 96.3],
  ['Le Bandit', 'Hacksaw Gaming', 96.1],
  ['Hand of Anubis', 'Hacksaw Gaming', 96.35],
  ['Buffalo King Megaways', 'Pragmatic Play', 96.52],
  ['John Hunter and the Book of Tut', 'Pragmatic Play', 96.46],
  ['Money Train 3', 'Relax Gaming', 96.1],
  ['Temple Tumble Megaways', 'Relax Gaming', 96.47],
  ['Dead Man’s Trail', 'Relax Gaming', 96.25],
  ['Bonanza', 'Big Time Gaming', 96],
  ['Extra Chilli', 'Big Time Gaming', 96.82],
  ['White Rabbit Megaways', 'Big Time Gaming', 97.77],
  ['Fire in the Hole xBomb', 'Nolimit City', 96.1],
  ['Mental', 'Nolimit City', 96.08],
  ['San Quentin xWays', 'Nolimit City', 96.03],
  ['Jammin’ Jars', 'Push Gaming', 96.83],
  ['Razor Shark', 'Push Gaming', 96.71],
  ['Mad Cars', 'Push Gaming', 96.52],
  ['Immortal Romance', 'Microgaming', 96.86],
  ['Thunderstruck II', 'Microgaming', 96.65],
  ['9 Masks of Fire', 'GameArt', 96.23],
];

const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);
revealItems.forEach((item) => observer.observe(item));

const menuToggle = document.querySelector('.menu-toggle');
const menuList = document.querySelector('#menu-list');
if (menuToggle && menuList) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    menuList.classList.toggle('open');
  });
  menuList.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuList.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const slotsGrid = document.querySelector('#slots-grid');
const searchInput = document.querySelector('#slot-search');
const providerFilter = document.querySelector('#provider-filter');
const slotsResult = document.querySelector('#slots-result');
const slotsCount = document.querySelector('#slots-count');

const providers = ['all', ...new Set(slotsData.map((slot) => slot[1]))];
providers.forEach((provider) => {
  if (!providerFilter) return;
  const option = document.createElement('option');
  option.value = provider;
  option.textContent = provider === 'all' ? 'Усі провайдери' : provider;
  providerFilter.append(option);
});

function renderSlots() {
  if (!slotsGrid || !searchInput || !providerFilter || !slotsResult) return;
  const query = searchInput.value.trim().toLowerCase();
  const provider = providerFilter.value;
  const filteredSlots = slotsData.filter(([name, currentProvider]) => {
    const byName = name.toLowerCase().includes(query);
    const byProvider = provider === 'all' || currentProvider === provider;
    return byName && byProvider;
  });

  slotsGrid.innerHTML = '';
  filteredSlots.forEach(([name, currentProvider, rtp]) => {
    const card = document.createElement('article');
    card.className = 'slot-card glass';
    card.innerHTML = `
      <div class="slot-meta">
        <span class="provider-tag">${currentProvider}</span>
        <span class="rtp-tag">RTP ${rtp.toFixed(2)}%</span>
      </div>
      <h3>${name}</h3>
      <button class="slot-play" type="button">Play demo</button>
    `;
    slotsGrid.append(card);
  });

  slotsResult.textContent = `${filteredSlots.length} слотів`;
  if (slotsCount) slotsCount.textContent = String(slotsData.length);
}

if (searchInput && providerFilter) {
  searchInput.addEventListener('input', renderSlots);
  providerFilter.addEventListener('change', renderSlots);
  renderSlots();
}

document.addEventListener('click', (event) => {
  if (!(event.target instanceof HTMLElement)) return;
  if (!event.target.classList.contains('slot-play')) return;
  const slotName = event.target.closest('.slot-card')?.querySelector('h3')?.textContent || 'Slot';
  window.alert(`🎰 ${slotName} відкрито в DEMO-режимі GOVbet.`);
});
