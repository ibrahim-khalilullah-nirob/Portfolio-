document.getElementById('year').textContent = new Date().getFullYear();

// Draw a simple aperture-blade motif in the hero
(function drawBlades(){
  const g = document.getElementById('blades');
  const n = 7, cx = 100, cy = 100, r1 = 30, r2 = 88;
  for (let i = 0; i < n; i++){
    const a = (i / n) * 2 * Math.PI;
    const a2 = ((i + 1) / n) * 2 * Math.PI;
    const x1 = cx + r1 * Math.cos(a), y1 = cy + r1 * Math.sin(a);
    const x2 = cx + r2 * Math.cos(a), y2 = cy + r2 * Math.sin(a);
    const x3 = cx + r2 * Math.cos(a2), y3 = cy + r2 * Math.sin(a2);
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d', `M${x1},${y1} L${x2},${y2} L${x3},${y3} Z`);
    path.setAttribute('fill','none');
    path.setAttribute('stroke','currentColor');
    path.setAttribute('stroke-width','0.6');
    g.appendChild(path);
  }
})();

// Load photos.json and render gallery + filters
fetch('photos.json')
  .then(r => r.json())
  .then(photos => {
    const gallery = document.getElementById('gallery');
    const filters = document.getElementById('filters');
    const types = ['All', ...new Set(photos.map(p => p.shootType))];

    function render(filter){
      gallery.innerHTML = '';
      photos
        .filter(p => filter === 'All' || p.shootType === filter)
        .sort((a,b) => new Date(b.date) - new Date(a.date))
        .forEach(p => {
          const card = document.createElement('div');
          card.className = 'card';
          card.innerHTML = `
            <div class="thumb">
              <img src="${p.src}" alt="${p.title}"
                   onerror="this.replaceWith(Object.assign(document.createElement('span'),{textContent:'Add photo: ${p.src}'}))">
            </div>
            <div class="meta">
              <h3>${p.title}</h3>
              <div class="tag">${p.shootType}</div>
              <p>${p.description || ''}</p>
              <div class="where">${p.location} · ${p.date}</div>
            </div>`;
          gallery.appendChild(card);
        });
    }

    types.forEach(t => {
      const btn = document.createElement('button');
      btn.textContent = t;
      if (t === 'All') btn.classList.add('active');
      btn.addEventListener('click', () => {
        [...filters.children].forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        render(t);
      });
      filters.appendChild(btn);
    });

    render('All');
  })
  .catch(() => {
    document.getElementById('gallery').innerHTML =
      '<p style="color:#8b9096">Could not load photos.json — make sure it is in the same folder as index.html.</p>';
  });
