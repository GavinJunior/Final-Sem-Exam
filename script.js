// Shared navigation behavior on all four pages.
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });
  mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));
}
document.querySelectorAll('.year').forEach((item) => { item.textContent = new Date().getFullYear(); });

// Inventory controls only exist on cars.html.
const cars = [...document.querySelectorAll('.car-card')];
if (cars.length) {
  const makeFilter = document.querySelector('#make-filter');
  const bodyFilter = document.querySelector('#body-filter');
  const priceFilter = document.querySelector('#price-filter');
  const resultCount = document.querySelector('#result-count');
  const emptyState = document.querySelector('#empty-state');
  const carGrid = document.querySelector('#car-grid');
  const applyFilters = () => {
    const maxPrice = priceFilter.value === 'all' ? Infinity : Number(priceFilter.value);
    let count = 0;
    cars.forEach((car) => {
      const matches = (makeFilter.value === 'all' || car.dataset.make === makeFilter.value)
        && (bodyFilter.value === 'all' || car.dataset.body === bodyFilter.value)
        && Number(car.dataset.price) <= maxPrice;
      car.hidden = !matches;
      if (matches) count += 1;
    });
    resultCount.textContent = `${count} ${count === 1 ? 'car' : 'cars'}`;
    emptyState.hidden = count > 0;
  };
  document.querySelector('#search-button').addEventListener('click', () => {
    applyFilters();
    document.querySelector('#inventory').scrollIntoView({ behavior: 'smooth' });
  });
  [makeFilter, bodyFilter, priceFilter].forEach((select) => select.addEventListener('change', applyFilters));
  document.querySelector('#sort-select').addEventListener('change', (event) => {
    const sorters = {
      'price-low': (a, b) => Number(a.dataset.price) - Number(b.dataset.price),
      'price-high': (a, b) => Number(b.dataset.price) - Number(a.dataset.price),
      'year-new': (a, b) => Number(b.dataset.year) - Number(a.dataset.year),
      featured: (a, b) => cars.indexOf(a) - cars.indexOf(b),
    };
    [...cars].sort(sorters[event.target.value]).forEach((car) => carGrid.append(car));
  });

  const dialog = document.querySelector('#car-dialog');
  const descriptions = [
    'A comfortable, well-equipped SUV with a spacious cabin for city and upcountry driving.',
    'A practical all-wheel-drive SUV with a roomy interior and confident handling.',
    'A sporty premium sedan with a refined cabin and modern technology.',
    'A capable double-cab pickup with room for passengers and gear.',
    'A stylish executive sedan with a comfortable interior and smooth ride.',
    'A versatile compact SUV with a flexible interior and everyday practicality.',
  ];
  document.querySelectorAll('.details-button').forEach((button) => button.addEventListener('click', () => {
    const car = cars[Number(button.dataset.details)];
    const image = car.querySelector('img');
    document.querySelector('#dialog-image').src = image.src;
    document.querySelector('#dialog-image').alt = image.alt;
    document.querySelector('#dialog-year').textContent = `${car.dataset.year} · ${car.querySelector('.car-year').textContent.split('·')[1].trim()}`;
    document.querySelector('#dialog-title').textContent = car.dataset.name;
    document.querySelector('#dialog-price').textContent = car.querySelector('.car-price').textContent;
    document.querySelector('#dialog-summary').textContent = descriptions[Number(button.dataset.details)];
    const specs = document.querySelector('#dialog-specs');
    specs.replaceChildren(...[...car.querySelectorAll('.car-specs span')].map((item) => {
      const tag = document.createElement('span'); tag.textContent = item.textContent; return tag;
    }));
    dialog.showModal();
  }));
  document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  document.querySelector('#dialog-enquire').addEventListener('click', () => dialog.close());
  document.querySelectorAll('.save-button').forEach((button) => button.addEventListener('click', () => {
    const saved = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!saved));
    button.textContent = saved ? '♡' : '♥';
  }));
}

// The demo form confirms locally; it does not transmit or store form entries.
const enquiryForm = document.querySelector('#enquiry-form');
if (enquiryForm) enquiryForm.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#form-message').textContent = 'Thanks! This demo form is not connected to an inbox.';
  enquiryForm.reset();
});
