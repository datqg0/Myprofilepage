/**
 * WebGL Portfolio — Full Control System Upgrade
 * 
 * Modules:
 * 1. Scroll Engine (Inertia + Snap)
 * 2. Mouse Drag (Click vs Drag + Card Detail)
 * 3. Keyboard Navigation
 * 4. Custom Cursor Enhancement
 * 5. Smart Resize Handler
 * 6. View Transition Guard
 * 7. Accessibility
 */
(function () {
  'use strict';

  // ========================================
  // PROJECT DATA
  // ========================================
  const projects = window.PROJECT_DATA;

  // ========================================
  // BACKGROUND COLORS PER VIEW
  // ========================================
  const BG_COLORS = {
    list:  new THREE.Color(0x0f172a),
    stack: new THREE.Color(0x09090b),
  };

  // ========================================
  // THREE.JS CORE
  // ========================================
  let scene, camera, renderer, clock;
  let group;
  let raycaster, mouseNDC;
  let meshes = [];
  let hoveredMesh = null;

  // ========================================
  // STATE
  // ========================================
  let currentView = 'list';
  let scrollCurrent = 0;
  let scrollTarget = 0;
  let scrollVelocity = 0;          // Module 1: Inertia
  let mouseNorm = { x: 0, y: 0 };

  // Module 1: Scroll physics
  const SCROLL_FRICTION = 0.92;     // Higher = slower decay = more momentum
  const SCROLL_LERP = 0.06;          // Lower = smoother but slower catch-up
  const SNAP_THRESHOLD = 0.005;      // Velocity below which snap kicks in
  const ELASTIC_STRENGTH = 0.12;     // Bounce-back strength at edges

  // Module 2: Click vs Drag
  const DRAG_THRESHOLD = 5;         // px: below = click, above = drag
  let isDragging = false;
  let isActualDrag = false;          // true only after exceeding threshold
  let dragStartX = 0, dragStartY = 0;
  let dragDistance = 0;

  // Module 6: Transition Guard
  let isTransitioning = false;

  // Card sizing
  const CW = 2.4;
  const CH = 1.35;
  const GAP_X = 0.12;
  const GAP_Y = 0.9;

  // Scroll bounds
  let scrollMin = 0;
  let scrollMax = 0;

  // DOM
  const titlesContainer = document.getElementById('project-titles-container');
  const loadingScreen = document.getElementById('loading-screen');
  const loadingText = document.getElementById('loading-text');

  // ========================================
  // SHADERS
  // ========================================
  const vertexShader = `
    varying vec2 vUv;
    varying vec3 vLocalNormal;
    uniform float uHover;
    uniform float uTime;
    void main() {
      vUv = uv;
      vLocalNormal = normal;
      vec3 pos = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `;

  const fragmentShader = `
    varying vec2 vUv;
    varying vec3 vLocalNormal;
    uniform sampler2D uTexture;
    uniform float uHover;
    uniform float uOpacity;
    void main() {
      if (vLocalNormal.z > 0.9) {
        float borderX = 0.025;
        float borderY = borderX * (1.6 / 0.9);
        if (vUv.x < borderX || vUv.x > 1.0 - borderX || vUv.y < borderY || vUv.y > 1.0 - borderY) {
          gl_FragColor = vec4(vec3(0.95), uOpacity);
        } else {
          vec2 innerUv = vec2(
            (vUv.x - borderX) / (1.0 - 2.0 * borderX),
            (vUv.y - borderY) / (1.0 - 2.0 * borderY)
          );
          vec4 tex = texture2D(uTexture, innerUv);
          tex.rgb += 0.06 * uHover;
          float vig = smoothstep(0.7, 0.35, length(innerUv - 0.5));
          tex.rgb *= mix(0.9, 1.0, vig);
          tex.a *= uOpacity;
          gl_FragColor = tex;
        }
      } else {
        float lighting = 0.6 + 0.4 * dot(normalize(vLocalNormal), vec3(0.5, 1.0, 0.5));
        vec3 frameColor = vec3(0.9) * lighting;
        gl_FragColor = vec4(frameColor, uOpacity);
      }
    }
  `;

  // ========================================
  // INIT
  // ========================================
  function init() {
    const canvas = document.getElementById('webgl-canvas');

    scene = new THREE.Scene();
    scene.background = BG_COLORS.list.clone();
    scene.fog = new THREE.FogExp2(0xc8c8c8, 0.02);

    camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 300);
    camera.position.set(0, 0, 10);

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    scene.add(new THREE.AmbientLight(0xffffff, 1));

    group = new THREE.Group();
    scene.add(group);

    raycaster = new THREE.Raycaster();
    mouseNDC = new THREE.Vector2(-10, -10);
    clock = new THREE.Clock();

    loadTextures();
    setupUI();
    
    // Initialize Particles for About section
    if (window.ParticleBackground) {
      new window.ParticleBackground('particles-canvas');
    }
  }

  // ========================================
  // TEXTURE LOADING
  // ========================================
  function loadTextures() {
    const mgr = new THREE.LoadingManager(
      onAllLoaded,
      (url, loaded, total) => {
        if (loadingText) loadingText.innerText = `Loading Assets... ${Math.round((loaded / total) * 100)}%`;
      }
    );
    const loader = new THREE.TextureLoader(mgr);
    projects.forEach(p => { p.texture = loader.load(p.img); });
  }

  function onAllLoaded() {
    createMeshes();
    applyLayout('list', true);
    bindEvents();
    tick();
    gsap.to(loadingScreen, {
      opacity: 0, duration: 0.8,
      onComplete: () => { loadingScreen.style.display = 'none'; }
    });
  }

  // ========================================
  // CREATE MESHES
  // ========================================
  function createMeshes() {
    const THICKNESS = 0.08;
    const geom = new THREE.BoxGeometry(CW, CH, THICKNESS);

    projects.forEach((project, i) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uTexture: { value: project.texture },
          uHover:   { value: 0 },
          uTime:    { value: 0 },
          uOpacity: { value: 1 },
        },
        side: THREE.DoubleSide,
        transparent: true,
      });

      const mesh = new THREE.Mesh(geom, mat);
      mesh.userData = { index: i, title: project.title, id: project.id, baseScale: 1, titleEl: null };
      group.add(mesh);
      meshes.push(mesh);

      // HTML title overlay
      const el = document.createElement('div');
      el.className = 'project-title-overlay';
      el.textContent = `${String(project.id).padStart(2, '0')}. ${project.title}`;
      titlesContainer.appendChild(el);
      mesh.userData.titleEl = el;
    });
  }

  // ========================================
  // LAYOUT: LIST
  // ========================================
  function layoutList(dur, ease) {
    const cols = getCols();
    const rows = Math.ceil(meshes.length / cols);
    const totalW = cols * CW + (cols - 1) * GAP_X;
    const startX = -totalW / 2 + CW / 2;
    const startY = 2.5; 

    scrollMin = 0;
    const gridHeight = (rows - 1) * (CH + GAP_Y);
    scrollMax = Math.max(0, gridHeight - 2.0);

    gsap.to(scene.background, { r: BG_COLORS.list.r, g: BG_COLORS.list.g, b: BG_COLORS.list.b, duration: dur });
    scene.fog.color.copy(BG_COLORS.list);
    scene.fog.density = 0.02;
    camera.position.set(0, 0, 10);

    meshes.forEach((mesh, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = startX + col * (CW + GAP_X);
      const y = startY - row * (CH + GAP_Y);

      mesh.userData.baseScale = 1;
      mesh.visible = true;
      gsap.to(mesh.position, { x, y, z: 0, duration: dur, ease, delay: i * 0.006 });
      gsap.to(mesh.rotation, { x: 0, y: 0, z: 0, duration: dur, ease });
      gsap.to(mesh.scale, { x: 1, y: 1, z: 1, duration: dur, ease });
      gsap.to(mesh.material.uniforms.uOpacity, { value: 1, duration: dur });
    });
  }

  // ========================================
  // LAYOUT: STACK
  // ========================================
  function layoutStack(dur, ease) {
    scrollMin = 0;
    scrollMax = meshes.length - 1;

    gsap.to(scene.background, { r: BG_COLORS.stack.r, g: BG_COLORS.stack.g, b: BG_COLORS.stack.b, duration: dur });
    scene.fog.color.copy(BG_COLORS.stack);
    scene.fog.density = 0.04;
    camera.position.set(0, 0, 8);

    meshes.forEach(mesh => {
      mesh.userData.baseScale = 1.0;
      mesh.visible = true;
    });
  }



  // ========================================
  // HELPERS
  // ========================================
  function getCols() {
    const w = window.innerWidth;
    if (w >= 1500) return 5;
    if (w >= 1025) return 4;
    if (w >= 768)  return 3;
    return 2;
  }

  // ========================================
  // MODULE 6: TRANSITION GUARD + APPLY LAYOUT
  // ========================================
  function applyLayout(type, immediate) {
    if (isTransitioning && !immediate) return; // Guard: block during transition

    currentView = type;
    const dur = immediate ? 0 : 1.2;
    const ease = 'power3.inOut';

    if (!immediate) {
      isTransitioning = true;
      // Unlock after transition completes
      gsap.delayedCall(dur + 0.1, () => { isTransitioning = false; });
    }

    gsap.to(group.position, { x: 0, y: 0, z: 0, duration: dur, ease });
    gsap.to(group.rotation, { x: 0, y: 0, z: 0, duration: dur, ease });
    scrollTarget = 0;
    scrollCurrent = 0;
    scrollVelocity = 0;

    // Module 7: Update aria-pressed on view buttons
    document.querySelectorAll('[data-state-btn]').forEach(btn => {
      btn.setAttribute('aria-pressed', btn.dataset.posState === type ? 'true' : 'false');
    });

    switch (type) {
      case 'list':  layoutList(dur, ease);  break;
      case 'stack': layoutStack(dur, ease); break;
    }
  }

  // ========================================
  // MODULE 2: CARD CLICK → DETAIL PAGE
  // ========================================
  function handleCardClick(ndc) {
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(meshes);
    if (hits.length > 0) {
      const mesh = hits[0].object;
      const project = projects[mesh.userData.index];
      openProjectDetail(project, mesh);
    }
  }

  function openProjectDetail(project, mesh) {
    // Redirect to the new project detail page
    window.location.href = 'project.html?id=' + project.id;
  }

  // ========================================
  // EVENTS (Modules 1, 2, 3, 5)
  // ========================================
  function bindEvents() {

    // ------- MODULE 1: WHEEL → VELOCITY -------
    window.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (isTransitioning) return;
      // Push velocity instead of directly modifying scrollTarget
      scrollVelocity += e.deltaY * 0.0008;
    }, { passive: false });

    // ------- MODULE 2: MOUSE DRAG (Click vs Drag) -------
    window.addEventListener('mousedown', e => {
      if (isTransitioning) return;
      isDragging = true;
      isActualDrag = false;
      dragDistance = 0;
      dragStartY = e.clientY;
      dragStartX = e.clientX;
    });

    window.addEventListener('mousemove', e => {
      // Always update mouse for parallax + raycasting
      mouseNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseNorm.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseNorm.y = (e.clientY / window.innerHeight) * 2 - 1;

      if (isDragging && !isTransitioning) {
        const dy = dragStartY - e.clientY;
        const dx = dragStartX - e.clientX;
        dragStartY = e.clientY;
        dragStartX = e.clientX;
        dragDistance += Math.abs(dx) + Math.abs(dy);

        if (dragDistance > DRAG_THRESHOLD) {
          isActualDrag = true;
          document.body.style.cursor = 'grabbing';

          // Push velocity
          const delta = currentView === 'stack' ? dx : dy;
          scrollVelocity += delta * 0.0015;
        }
      }
    });

    window.addEventListener('mouseup', () => {
      if (isDragging && !isActualDrag) {
        // It was a click, not a drag
        handleCardClick(mouseNDC);
      }
      isDragging = false;
      isActualDrag = false;
      document.body.style.cursor = 'default';
    });

    window.addEventListener('mouseleave', () => {
      isDragging = false;
      isActualDrag = false;
    });

    // ------- TOUCH -------
    window.addEventListener('touchstart', e => {
      if (isTransitioning) return;
      isDragging = true;
      isActualDrag = false;
      dragDistance = 0;
      dragStartY = e.touches[0].clientY;
      dragStartX = e.touches[0].clientX;
      
      mouseNDC.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
      mouseNDC.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1;
      mouseNorm.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1;
      mouseNorm.y = (e.touches[0].clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });

    window.addEventListener('touchmove', e => {
      if (!isDragging || isTransitioning) return;
      const dy = dragStartY - e.touches[0].clientY;
      const dx = dragStartX - e.touches[0].clientX;
      dragStartY = e.touches[0].clientY;
      dragStartX = e.touches[0].clientX;
      dragDistance += Math.abs(dx) + Math.abs(dy);

      if (dragDistance > DRAG_THRESHOLD) {
        isActualDrag = true;
        const delta = currentView === 'stack' ? dx : dy;
        scrollVelocity += delta * 0.004;
      }
    }, { passive: true });

    window.addEventListener('touchend', () => {
      if (isDragging && !isActualDrag) {
        // Touch tap = click
        handleCardClick(mouseNDC);
      }
      isDragging = false;
      isActualDrag = false;
    });

    // ------- MODULE 5: SMART RESIZE (debounced) -------
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);

      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        // Save scroll progress
        const progress = scrollMax > 0 ? scrollCurrent / scrollMax : 0;
        applyLayout(currentView, true);
        // Restore scroll position proportionally
        scrollTarget = progress * scrollMax;
        scrollCurrent = scrollTarget;
      }, 250);
    });

    // ------- MODULE 3: KEYBOARD NAVIGATION -------
    window.addEventListener('keydown', (e) => {
      if (isTransitioning) return;

      // Close action no longer applies since it's a separate page, but we'll leave Esc logic for about panel

      // Arrow keys → scroll
      const scrollStep = currentView === 'stack' ? 1.0 : 0.8;
      switch (e.key) {
        case 'ArrowDown':
        case 'ArrowRight':
          e.preventDefault();
          scrollVelocity += scrollStep * 0.04;
          break;
        case 'ArrowUp':
        case 'ArrowLeft':
          e.preventDefault();
          scrollVelocity -= scrollStep * 0.04;
          break;
      }

      // Number keys → switch view
      if (e.key === '1') applyLayout('list');
      if (e.key === '2') applyLayout('stack');

      // Enter → open hovered card
      if (e.key === 'Enter' && hoveredMesh) {
        const project = projects[hoveredMesh.userData.index];
        openProjectDetail(project, hoveredMesh);
      }
    });


  }

  // ========================================
  // RENDER LOOP
  // ========================================
  function tick() {
    requestAnimationFrame(tick);
    const time = clock.getElapsedTime();

    // ====== MODULE 1: SCROLL ENGINE WITH INERTIA ======
    // Apply friction to velocity (momentum decay)
    scrollVelocity *= SCROLL_FRICTION;

    // Add velocity to target
    scrollTarget += scrollVelocity;

    // Elastic bounce at edges (Module 1)
    if (scrollTarget < scrollMin) {
      scrollTarget += (scrollMin - scrollTarget) * ELASTIC_STRENGTH;
    }
    if (scrollTarget > scrollMax) {
      scrollTarget += (scrollMax - scrollTarget) * ELASTIC_STRENGTH;
    }

    // Stack snap (Module 1): when velocity is very low, snap to nearest card
    if (currentView === 'stack' && Math.abs(scrollVelocity) < SNAP_THRESHOLD && !isDragging) {
      const snapTarget = Math.round(scrollTarget);
      scrollTarget += (snapTarget - scrollTarget) * 0.08;
    }

    // Smooth lerp toward target
    scrollCurrent += (scrollTarget - scrollCurrent) * SCROLL_LERP;

    // ====== VIEW-SPECIFIC LOGIC ======
    if (currentView === 'list') {
      group.position.y = scrollCurrent;
      camera.position.x += (0 - camera.position.x) * 0.05;
      camera.position.y += (0 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      // Show list titles, hide stack title
      document.getElementById('project-titles-container').style.display = 'block';

      // Update item titles= document.getElementById('stack-case-title');
      const st = document.getElementById('stack-case-title');
      if (st) st.classList.add('stack-title-container--hidden');

    } else if (currentView === 'stack') {
      camera.position.x += (0 - camera.position.x) * 0.05;
      camera.position.y += (0 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      // Position cards dynamically
      meshes.forEach((mesh, i) => {
        const d = i - scrollCurrent;
        const isLifting = Math.max(0, 1 - Math.abs(d));

        const queueX = d * 1.6;
        const queueY = -d * 0.9;
        const queueZ = -d * 1.6;

        const targetX = queueX;
        const targetY = queueY;
        const targetZ = queueZ;
        const targetScale = 1.0;

        let targetOpacity = 1.0;
        if (d < -3) targetOpacity = Math.max(0, 1.0 - (Math.abs(d) - 3) * 0.5);
        if (d > 15) targetOpacity = Math.max(0, 1.0 - (d - 15) * 0.2);

        mesh.position.x += (targetX - mesh.position.x) * 0.1;
        mesh.position.y += (targetY - mesh.position.y) * 0.1;
        mesh.position.z += (targetZ - mesh.position.z) * 0.1;
        mesh.rotation.y += (0 - mesh.rotation.y) * 0.1;
        mesh.scale.setScalar(mesh.scale.x + (targetScale - mesh.scale.x) * 0.1);
        mesh.material.uniforms.uOpacity.value += (targetOpacity - mesh.material.uniforms.uOpacity.value) * 0.1;
        mesh.visible = mesh.material.uniforms.uOpacity.value > 0.01;
      });

      // Update Stack Title UI
      const activeIdx = Math.max(0, Math.min(meshes.length - 1, Math.round(scrollCurrent)));
      const p = projects[activeIdx];
      const titleEl = document.getElementById('stack-case-title');
      if (titleEl && p) {
        titleEl.classList.remove('stack-title-container--hidden');
        document.getElementById('stack-case-number').textContent = p.year;
        document.getElementById('stack-case-name').textContent = p.title;
      }
      document.getElementById('project-titles-container').style.display = 'none';

    }

    // ====== RAYCASTING (disabled during drag) ======
    if (!isActualDrag) {
      raycaster.setFromCamera(mouseNDC, camera);
      const hits = raycaster.intersectObjects(meshes);
      if (hits.length > 0) {
        const hit = hits[0].object;
        if (hoveredMesh !== hit) {
          if (hoveredMesh) unhover(hoveredMesh);
          hoveredMesh = hit;
          hover(hoveredMesh);
        }
      } else {
        if (hoveredMesh) { unhover(hoveredMesh); hoveredMesh = null; }
      }
    } else {
      // Clear hover during drag
      if (hoveredMesh) { unhover(hoveredMesh); hoveredMesh = null; }
    }

    // Update uniforms
    meshes.forEach(mesh => {
      mesh.material.uniforms.uTime.value = time;
      updateTitlePosition(mesh);
    });

    renderer.render(scene, camera);
  }

  // ========================================
  // HOVER (Module 4: Cursor Enhancement)
  // ========================================
  function hover(mesh) {
    gsap.to(mesh.material.uniforms.uHover, { value: 1, duration: 0.4 });
    // Tạm thời vô hiệu hóa zoom
    // const s = mesh.userData.baseScale * 1.1;
    // gsap.to(mesh.scale, { x: s, y: s, z: s, duration: 0.5, ease: 'back.out(1.5)' });
    mesh.userData.titleEl.classList.add('hovered');

    if (!isActualDrag) document.body.style.cursor = 'pointer';
  }

  function unhover(mesh) {
    gsap.to(mesh.material.uniforms.uHover, { value: 0, duration: 0.4 });
    // Tạm thời vô hiệu hóa zoom
    // const s = mesh.userData.baseScale;
    // gsap.to(mesh.scale, { x: s, y: s, z: s, duration: 0.4, ease: 'power2.out' });
    mesh.userData.titleEl.classList.remove('hovered');

    if (!isActualDrag) document.body.style.cursor = 'default';
  }

  // ========================================
  // TITLE OVERLAY
  // ========================================
  function updateTitlePosition(mesh) {
    const el = mesh.userData.titleEl;
    
    // Left bottom corner
    const wpLeft = new THREE.Vector3();
    mesh.getWorldPosition(wpLeft);
    wpLeft.x -= CW * mesh.userData.baseScale * 0.5;
    wpLeft.y -= CH * mesh.userData.baseScale * 0.5 + 0.08; 

    // Right bottom corner (for width)
    const wpRight = new THREE.Vector3();
    mesh.getWorldPosition(wpRight);
    wpRight.x += CW * mesh.userData.baseScale * 0.5;
    wpRight.y -= CH * mesh.userData.baseScale * 0.5 + 0.08;

    const projLeft = wpLeft.project(camera);
    const projRight = wpRight.project(camera);

    if (projLeft.z > 1 || projLeft.z < -1) { el.classList.remove('visible'); return; }

    const x1 = (projLeft.x * 0.5 + 0.5) * window.innerWidth;
    const y1 = (projLeft.y * -0.5 + 0.5) * window.innerHeight;
    const x2 = (projRight.x * 0.5 + 0.5) * window.innerWidth;

    el.style.left = x1 + 'px';
    el.style.top = y1 + 'px';
    el.style.width = (x2 - x1) + 'px';

    if (currentView === 'list') {
      el.classList.add('visible');
    } else {
      el.classList.remove('visible');
    }
  }

  // ========================================
  // UI
  // ========================================
  function setupUI() {
    // About panel
    const aboutSection = document.querySelector('[data-about-me-section]');
    const aboutBtn = document.querySelector('[data-about-btn]');
    let aboutOpen = false;
    if (aboutBtn) {
      aboutBtn.addEventListener('click', () => {
        aboutOpen = !aboutOpen;
        aboutSection.classList.toggle('about-me--hidden', !aboutOpen);
        aboutBtn.classList.toggle('about-btn--close', aboutOpen);
        aboutBtn.setAttribute('aria-expanded', aboutOpen);
      });
    }
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && aboutOpen) {
        aboutOpen = false;
        aboutSection.classList.add('about-me--hidden');
        aboutBtn.classList.remove('about-btn--close');
        aboutBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // View toggle buttons
    const btns = document.querySelectorAll('[data-state-btn]');
    const bubble = document.querySelector('.state-control-button__bubble');
    if (btns.length && bubble) {
      const first = btns[0];
      bubble.style.width = first.offsetWidth + 'px';
      bubble.style.transform = `translateY(-50%) translateX(${first.offsetLeft - 14}px)`;
      first.classList.add('state-control-button--active');
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          const state = btn.dataset.posState;
          if (state === currentView || isTransitioning) return; // Module 6: Guard
          bubble.style.width = btn.offsetWidth + 'px';
          bubble.style.transform = `translateY(-50%) translateX(${btn.offsetLeft - 14}px)`;
          btns.forEach(b => b.classList.remove('state-control-button--active'));
          btn.classList.add('state-control-button--active');
          applyLayout(state);
        });
      });
    }
  }



  // Boot
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
