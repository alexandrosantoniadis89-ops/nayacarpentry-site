(function(){
  const data = window.PROJECTS_DATA;
  if(!data) return;

  const lang = (document.documentElement.lang || 'en').toLowerCase().split('-')[0];

  const tByLang = {
    en: {
      heroTitle: 'Projects',
      heroText: 'A structured view of the work, organised by category.',
      backProjects: 'Back to projects',
      gallery: 'Gallery',
      category: 'Category',
      noProject: 'Project not found.'
    },
    el: {
      heroTitle: 'Projects',
      heroText: 'A structured view of the work, organised by category.',
      backProjects: 'Back to projects',
      gallery: 'Gallery',
      category: 'Category',
      noProject: 'Project not found.'
    }
  };

  const t = tByLang[lang] || tByLang.en;

  function qs(sel, root = document){
    return root.querySelector(sel);
  }

  function qsa(sel, root = document){
    return Array.from(root.querySelectorAll(sel));
  }

  function getBasePrefix(){
    return document.body.dataset.projectsPrefix || 'NAYA_PROJECTS_FINAL/';
  }

  function pathFor(project, file){
    return getBasePrefix() + project.folder + '/' + file;
  }

  function categoryTitle(cat){
    if(!cat) return '';
    if(cat.title && typeof cat.title === 'object'){
      return cat.title[lang] || cat.title.en || Object.values(cat.title)[0] || '';
    }
    return cat.title || '';
  }

  function cleanProjectTitle(title){
    return String(title || '').replace(/\s+\d{1,2}$/, '');
  }

  function unique(arr){
    return arr.filter((v, i) => arr.indexOf(v) === i);
  }

  function fileSortValue(name){
    const s = String(name || '');
    const num = s.match(/\d+/);
    const n = num ? parseInt(num[0], 10) : 999999;
    return { n, s: s.toLowerCase() };
  }

  function sortFiles(files){
    return [...(files || [])].sort((a, b) => {
      const av = fileSortValue(a);
      const bv = fileSortValue(b);
      if(av.n !== bv.n) return av.n - bv.n;
      return av.s.localeCompare(bv.s, undefined, { numeric: true, sensitivity: 'base' });
    });
  }

  function getProjectThumbSrc(project){
    if(project.cover) return pathFor(project, project.cover);
    const files = sortFiles(project.files || []);
    if(files.length) return pathFor(project, files[0]);
    return '';
  }

  function getSlides(project){
    const files = sortFiles(project.files || []);
    if(files.length) return unique(files.map(file => pathFor(project, file)));
    if(project.cover) return [pathFor(project, project.cover)];
    return [];
  }

  function attachThumbFallback(img, project){
    if(!img || !project) return;

    function onErr(){
      img.removeEventListener('error', onErr);
      const files = sortFiles(project.files || []);
      if(files.length){
        img.src = pathFor(project, files[0]);
      }
    }

    img.addEventListener('error', onErr, { once: true });
  }

  function renderProjectsIndex(){
    const mount = qs('#projectsMount');
    if(!mount) return;

    mount.innerHTML = '';

    const hero = document.createElement('div');
    hero.className = 'projects-hero';
    hero.innerHTML = '<h1>' + t.heroTitle + '</h1><p class="muted">' + t.heroText + '</p>';
    mount.appendChild(hero);

    const stack = document.createElement('div');
    stack.className = 'projects-stack';
    mount.appendChild(stack);

    const byCat = {};
    (data.categories || []).forEach(c => {
      byCat[c.id] = [];
    });

    (data.projects || []).forEach(p => {
      if(byCat[p.category]) byCat[p.category].push(p);
    });

    Object.keys(byCat).forEach(key => {
      byCat[key].sort((a, b) =>
        String(a.title || '').localeCompare(String(b.title || ''), undefined, { sensitivity: 'base' })
      );
    });

    (data.categories || [])
      .filter(c => c.id !== 'selected-projects')
      .forEach(cat => {
        const items = byCat[cat.id] || [];
        if(!items.length) return;

        const section = document.createElement('section');
        section.className = 'projects-section section';
        section.innerHTML = '<h2>' + categoryTitle(cat) + '</h2>';

        const grid = document.createElement('div');
        grid.className = 'project-grid';

        items.forEach(project => {
          const a = document.createElement('a');
          a.className = 'project-card';
          a.href = 'project.html?project=' + encodeURIComponent(project.id);

          const thumb = document.createElement('div');
          thumb.className = 'thumb';

          const img = document.createElement('img');
          img.src = getProjectThumbSrc(project);
          img.alt = '';
          img.loading = 'lazy';
          attachThumbFallback(img, project);

          thumb.appendChild(img);
          a.appendChild(thumb);
          grid.appendChild(a);
        });

        section.appendChild(grid);
        stack.appendChild(section);
      });
  }

  function openLightbox(images, startIndex){
    const box = qs('#lightbox');
    const img = qs('#lightboxImg');
    const counter = qs('#lightboxCounter');

    if(!box || !img || !images || !images.length) return;

    let idx = Math.max(0, Math.min(startIndex || 0, images.length - 1));

    const prevBtn = qs('.lightbox-btn.prev');
    const nextBtn = qs('.lightbox-btn.next');
    const closeBtn = qs('.lightbox-close');

    function update(){
      img.src = images[idx];
      img.alt = '';
      if(counter) counter.textContent = (idx + 1) + ' / ' + images.length;
    }

    function prev(){
      idx = (idx - 1 + images.length) % images.length;
      update();
    }

    function next(){
      idx = (idx + 1) % images.length;
      update();
    }

    function onKey(e){
      if(e.key === 'Escape') close();
      if(e.key === 'ArrowLeft') prev();
      if(e.key === 'ArrowRight') next();
    }

    function close(){
      box.classList.remove('open');
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      if(prevBtn) prevBtn.onclick = null;
      if(nextBtn) nextBtn.onclick = null;
      if(closeBtn) closeBtn.onclick = null;
      box.onclick = null;
    }

    img.addEventListener('error', function onErr(){
      img.removeEventListener('error', onErr);
      next();
    }, { once: true });

    box.classList.add('open');
    document.body.style.overflow = 'hidden';
    update();

    if(prevBtn) prevBtn.onclick = function(e){
      e.stopPropagation();
      prev();
    };

    if(nextBtn) nextBtn.onclick = function(e){
      e.stopPropagation();
      next();
    };

    if(closeBtn) closeBtn.onclick = function(e){
      e.stopPropagation();
      close();
    };

    box.onclick = function(e){
      if(e.target === box) close();
    };

    document.addEventListener('keydown', onKey);
  }

  function renderProjectView(){
    const mount = qs('#projectMount');
    if(!mount) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('project');
    const project = (data.projects || []).find(p => p.id === id);

    if(!project){
      mount.innerHTML = '<section class="section"><h1>' + t.noProject + '</h1></section>';
      return;
    }

    const cat = (data.categories || []).find(c => c.id === project.category);
    const slides = getSlides(project);
    const heroSrc = getProjectThumbSrc(project);
    let activeImageIndex = 0;

    mount.innerHTML =
      '<section class="section project-view">' +
        '<a class="project-backlink" href="projects.html">← ' + t.backProjects + '</a>' +
        '<div>' +
          '<h1>' + cleanProjectTitle(project.title || '') + '</h1>' +
          '<div class="project-chip-row"><span class="project-chip">' + t.category + ': ' + categoryTitle(cat) + '</span></div>' +
        '</div>' +
        '<div class="project-cover"><img id="projectMainImage" src="' + heroSrc + '" alt=""></div>' +
        '<div>' +
          '<h2>' + t.gallery + '</h2>' +
          '<div class="project-gallery-grid" id="projectGallery"></div>' +
        '</div>' +
        '<p><a class="btn" href="projects.html">' + t.backProjects + '</a></p>' +
      '</section>';

    const gallery = qs('#projectGallery');
    const mainImage = qs('#projectMainImage');
    const heroFallback = slides[0] || heroSrc;

    if(mainImage){
      mainImage.addEventListener('error', function onHeroError(){
        mainImage.removeEventListener('error', onHeroError);
        mainImage.src = heroFallback;
      });
    }

    function setMainImage(index){
      activeImageIndex = index;

      if(mainImage){
        mainImage.src = slides[index] || heroFallback;
        mainImage.alt = '';
      }

      qsa('.project-gallery-item', gallery).forEach((btn, i) => {
        btn.classList.toggle('is-active', i === index);
      });
    }

    if(slides.length && gallery){
      slides.forEach((src, i) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'project-gallery-item';
        item.innerHTML = '<img src="' + src + '" alt="">';

        const thumbImg = item.querySelector('img');
        thumbImg.addEventListener('error', function(){
          item.style.display = 'none';
        });

        item.addEventListener('click', function(){
          setMainImage(i);
        });

        gallery.appendChild(item);
      });

      if(mainImage){
        mainImage.addEventListener('click', function(){
          openLightbox(slides, activeImageIndex);
        });
      }

      setMainImage(0);
    } else if(mainImage){
      mainImage.addEventListener('click', function(){
        openLightbox([heroFallback], 0);
      });
    }
  }

  renderProjectsIndex();
  renderProjectView();
})();