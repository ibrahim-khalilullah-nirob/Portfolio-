document.getElementById('year').textContent = new Date().getFullYear();

const gallery = document.getElementById('gallery');
const filters = document.getElementById('filters');
const breadcrumb = document.getElementById('breadcrumb');

let DATA = null;
let activeCategoryKey = null;
let activeClient = null; // {name, date, cover, photos} or null

function imgTag(src, alt, fallbackText){
  return `<img src="${src}" alt="${alt}"
    onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'${fallbackText}'}))">`;
}

function renderTabs(){
  filters.innerHTML = '';
  DATA.categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.textContent = cat.label;
    if (cat.key === activeCategoryKey) btn.classList.add('active');
    btn.addEventListener('click', () => {
      activeCategoryKey = cat.key;
      activeClient = null;
      renderTabs();
      renderGallery();
    });
    filters.appendChild(btn);
  });
}

function renderBreadcrumb(category){
  if (category.clients && activeClient){
    breadcrumb.hidden = false;
    breadcrumb.innerHTML = `<button id="back-btn">&larr; Back to ${category.label}</button> &nbsp;/&nbsp; ${activeClient.name}`;
    document.getElementById('back-btn').addEventListener('click', () => {
      activeClient = null;
      renderGallery();
    });
  } else {
    breadcrumb.hidden = true;
    breadcrumb.innerHTML = '';
  }
}

function renderGallery(){
  const category = DATA.categories.find(c => c.key === activeCategoryKey);
  gallery.innerHTML = '';
  renderBreadcrumb(category);

  // Category with per-client profiles (e.g. Convocation, Portrait)
  if (category.clients){
    if (!activeClient){
      category.clients
        .slice()
        .sort((a,b) => new Date(b.date) - new Date(a.date))
        .forEach(client => {
          const card = document.createElement('div');
          card.className = 'card client-card';
          card.innerHTML = `
            <div class="thumb">${imgTag(client.cover, client.name, 'Add cover: ' + client.cover)}</div>
            <div class="meta">
              <h3>${client.name}</h3>
              <div class="count">${client.photos.length} photo${client.photos.length === 1 ? '' : 's'} · ${client.date}</div>
            </div>`;
          card.addEventListener('click', () => {
            activeClient = client;
            renderGallery();
          });
          gallery.appendChild(card);
        });
      return;
    }
    // Inside one client's album
    activeClient.photos.forEach(p => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div class="thumb">${imgTag(p.src, p.caption || activeClient.name, 'Add photo: ' + p.src)}</div>
        <div class="meta">
          <p>${p.caption || ''}</p>
        </div>`;
      gallery.appendChild(card);
    });
    return;
  }

  // Flat categories (Tournament, Wild Shoot)
  category.photos
    .slice()
    .sort((a,b) => new Date(b.date) - new Date(a.date))
    .forEach(p => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div class="thumb">${imgTag(p.src, p.title, 'Add photo: ' + p.src)}</div>
        <div class="meta">
          <h3>${p.title}</h3>
          <div class="where">${p.location} · ${p.date}</div>
        </div>`;
      gallery.appendChild(card);
    });
}

fetch('photos.json')
  .then(r => r.json())
  .then(data => {
    DATA = data;

    // Brand / contact links from data
    if (data.brand){
      document.title = `${data.brand.name} — Photography`;
      const heroHandle = document.getElementById('hero-handle');
      if (heroHandle) heroHandle.textContent = data.brand.handle;
      const igLink = document.getElementById('contact-ig');
      if (igLink && data.brand.instagram){
        igLink.href = data.brand.instagram;
        igLink.textContent = data.brand.handle;
      }
    }

    activeCategoryKey = data.categories[0].key;
    renderTabs();
    renderGallery();
  })
  .catch(() => {
    gallery.innerHTML =
      '<p style="color:#8b9096">Could not load photos.json — make sure it is in the same folder as index.html.</p>';
  });
