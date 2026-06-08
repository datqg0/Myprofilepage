document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const projectId = parseInt(urlParams.get('id'), 10);

  if (!projectId || !window.PROJECT_DATA) {
    window.location.href = 'index.html';
    return;
  }

  const project = window.PROJECT_DATA.find(p => p.id === projectId);

  if (!project) {
    window.location.href = 'index.html';
    return;
  }

  document.getElementById('detail-number').textContent = project.year;
  document.getElementById('detail-title').textContent = project.title;
  
  if (project.video) {
    document.getElementById('detail-image').style.display = 'none';
    
    // Auto convert YouTube and Drive links to embed format
    let embedUrl = project.video;
    let isIframe = false;
    
    let ytMatch = null;
    let driveMatch = null;

    if (project.video.includes('youtube.com/watch?v=')) {
      ytMatch = [null, project.video.split('v=')[1].split('&')[0]];
    } else if (project.video.includes('youtu.be/')) {
      ytMatch = [null, project.video.split('youtu.be/')[1].split('?')[0]];
    }

    if (project.video.includes('drive.google.com/file/d/')) {
      driveMatch = [null, project.video.split('/d/')[1].split('/')[0]];
    }
    
    if (ytMatch) {
      embedUrl = `https://www.youtube.com/embed/${ytMatch[1]}`;
      isIframe = true;
    } else if (driveMatch) {
      embedUrl = `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
      isIframe = true;
    } else if (project.video.includes('<iframe') || project.video.includes('embed')) {
      isIframe = true;
    }

    if (isIframe) {
      const iframe = document.getElementById('detail-iframe');
      iframe.style.display = 'block';
      iframe.src = embedUrl;
    } else {
      const vid = document.getElementById('detail-video');
      vid.style.display = 'block';
      vid.src = embedUrl;
    }
  } else {
    document.getElementById('detail-image').src = project.img;
    document.getElementById('detail-image').alt = project.title;
  }

  const descEl = document.getElementById('detail-description');
  if (project.description) {
    const paragraphs = project.description.split('\\n\\n').map(p => `<p style="margin-bottom: 1em; line-height: 1.6;">${p}</p>`).join('');
    descEl.innerHTML = paragraphs;
  } else {
    descEl.innerHTML = '<p>An interactive WebGL experience featuring custom shaders, particle systems, and real-time 3D rendering.</p>';
  }

  const btnLive = document.getElementById('btn-live');
  if (project.liveUrl && project.liveUrl !== '#') {
    btnLive.style.display = 'inline-block';
    btnLive.href = project.liveUrl;
  }

  const btnSource = document.getElementById('btn-source');
  if (project.sourceUrl && project.sourceUrl !== '#') {
    btnSource.style.display = 'inline-block';
    btnSource.href = project.sourceUrl;
  }

  if (project.gallery && project.gallery.length > 0) {
    document.getElementById('detail-gallery').style.display = 'block';
    const grid = document.getElementById('detail-gallery-grid');
    grid.innerHTML = project.gallery.map(img => 
      `<img src="${img}" alt="Gallery image" style="width: 100%; height: auto; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.2); object-fit: cover;">`
    ).join('');
  }
  
  // Set title of the page
  document.title = `${project.title} | Creative Developer`;

  // --- 3. SEO & META TAGS UPDATE ---
  // Create a clean short description for SEO (remove markdown/newlines)
  const plainDesc = project.description ? project.description.replace(/\\n/g, ' ').substring(0, 150) + '...' : '';
  const fullImageUrl = window.location.origin + window.location.pathname.replace('project.html', '') + project.img;

  // Update Standard Meta
  const metaTitle = document.querySelector('meta[name="title"]');
  if (metaTitle) metaTitle.setAttribute('content', document.title);
  
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', plainDesc);

  // Update Open Graph
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', document.title);
  
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', plainDesc);
  
  const ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage) ogImage.setAttribute('content', fullImageUrl);
  
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', window.location.href);

  // Update Twitter
  const twTitle = document.querySelector('meta[property="twitter:title"]');
  if (twTitle) twTitle.setAttribute('content', document.title);
  
  const twDesc = document.querySelector('meta[property="twitter:description"]');
  if (twDesc) twDesc.setAttribute('content', plainDesc);
  
  const twImage = document.querySelector('meta[property="twitter:image"]');
  if (twImage) twImage.setAttribute('content', fullImageUrl);
  
  const twUrl = document.querySelector('meta[property="twitter:url"]');
  if (twUrl) twUrl.setAttribute('content', window.location.href);

  // Initialize Particles Background
  if (window.ParticleBackground) {
    new window.ParticleBackground('particles-canvas');
  }
});
