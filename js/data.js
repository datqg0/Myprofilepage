window.PROJECT_DATA = [
  {
    id: 1,
    category: "award",
    year: "2024",
    title: "Exploding Particles",
    img: "media/images/exploding-particles.png",
    description: "This project explores the fascinating world of particle systems. Using raw WebGL and custom shaders, I simulated thousands of particles reacting to simulated physics forces. The goal was to achieve 60fps performance while maintaining visual fidelity.\\n\\nI also implemented a unique depth-sorting algorithm for transparent particles, ensuring that they blend perfectly across complex 3D environments without causing visual artifacts.",
    video: "https://www.w3schools.com/html/mov_bbb.mp4",
    gallery: [
      "media/images/shader-blob.png",
      "media/images/point-cloud-globe.png",
      "media/images/constellation.png"
    ],
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 2,
    category: "project",
    year: "2024",
    title: "Shader Blob",
    img: "media/images/shader-blob.png",
    description: "An organic, morphing blob rendered entirely with GLSL fragment shaders. The shape evolves in real-time using layered simplex noise, producing an otherworldly fluid effect.\\n\\nThe color palette shifts dynamically based on the blob's curvature and a time-driven gradient, creating a living, breathing aesthetic that reacts to subtle environmental parameters.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 3,
    category: "skill",
    year: "2024",
    title: "Point Cloud Globe",
    img: "media/images/point-cloud-globe.png",
    description: "A globe constructed from over 50,000 instanced points mapped to real geographic coordinates. Each point pulses with a subtle animation driven by latitude data, giving the Earth a heartbeat-like rhythm.\\n\\nUsers can rotate and zoom the globe, exploring data clusters. The rendering pipeline uses instanced meshes for maximum GPU efficiency.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 4,
    category: "award",
    year: "2024",
    title: "Fire Particle System",
    img: "media/images/fire-particles.png",
    description: "A physically-based fire simulation built on a custom particle emitter. Each flame particle follows turbulence fields derived from curl noise, producing realistic upward flow with natural variation.\\n\\nThe color gradient transitions from deep crimson at the base through amber and finally to translucent white at the tips, mimicking the thermal gradient of a real flame.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 5,
    category: "project",
    year: "2024",
    title: "Heroes Motion Carousel",
    img: "media/images/hero-carousel.png",
    description: "A full-screen hero carousel built for a fashion brand, featuring GPU-accelerated image transitions powered by custom displacement shaders. Each slide morphs into the next using a ripple-distortion effect.\\n\\nThe design prioritises visual storytelling — typography animates in layers, timed precisely to the shader transition, creating a cinematic reveal sequence.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 6,
    category: "skill",
    year: "2023",
    title: "Constellation",
    img: "media/images/constellation.png",
    description: "An interactive star map that procedurally generates constellation patterns from a seed value. Hover over any star cluster to reveal its name and mythology, rendered as animated SVG callouts layered over the WebGL canvas.\\n\\nThe background uses an HDR starfield with parallax depth simulated by separating star layers at different Z depths.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 7,
    category: "award",
    year: "2023",
    title: "Dark Flow",
    img: "media/images/shader-blob.png",
    description: "Dark Flow is a meditative audio-visual experience where abstract shapes drift through a deep-space environment. The motion is driven by a fluid simulation that responds to the ambient soundtrack in real-time.\\n\\nThe project won recognition for its minimalist approach — achieving striking visual depth through restraint rather than complexity.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 8,
    category: "project",
    year: "2023",
    title: "Space Dust",
    img: "media/images/exploding-particles.png",
    description: "Space Dust renders a vast asteroid field traversal experience, placing the viewer inside a procedurally generated cloud of debris. A first-person camera drifts forward automatically, while subtle mouse parallax lets users look around.\\n\\nThe dust particles use additive blending and per-particle opacity variation to create an authentic sense of depth and atmosphere.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 9,
    category: "skill",
    year: "2023",
    title: "Neon World",
    img: "media/images/point-cloud-globe.png",
    description: "Neon World reimagines city infrastructure as a glowing, cyber-punk network diagram. Streets become luminous veins of data flow, and buildings pulse in sync with a synthwave soundtrack.\\n\\nAll geometry is generated procedurally from an open data source, making every run of the simulation produce a unique city layout.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 10,
    category: "award",
    year: "2023",
    title: "Inferno",
    img: "media/images/fire-particles.png",
    description: "Inferno pushes the limits of real-time fire rendering in the browser. It combines a particle system, a heat-shimmer post-process pass, and a dynamic light source that casts moving shadows on surrounding geometry.\\n\\nThe result is a scene that feels genuinely dangerous — viewers instinctively lean away from the screen.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 11,
    category: "project",
    year: "2022",
    title: "Fashion Slider",
    img: "media/images/hero-carousel.png",
    description: "A luxury e-commerce hero slider built for a high-end fashion label. Garment images transition through a torn-paper reveal shader, then settle into a sharp editorial still.\\n\\nEvery interaction — hover, click, swipe — triggers a distinct micro-animation, making the interface feel handcrafted and intentional.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 12,
    category: "skill",
    year: "2022",
    title: "Star Map",
    img: "media/images/constellation.png",
    description: "Star Map is an accurate, data-driven visualisation of the night sky above any location on Earth. Powered by an astronomical dataset of 100,000+ stars, it renders magnitude-accurate brightness and colour temperature for each object.\\n\\nThe UI lets users choose any date and time, animating the sky rotation in real time.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 13,
    category: "award",
    year: "2022",
    title: "Quantum Physics",
    img: "media/images/exploding-particles.png",
    description: "A visual exploration of quantum superposition and wave-function collapse. Particles exist in a probability cloud until the user 'observes' them by clicking — at which point the waveform collapses into a definite position.\\n\\nThe project was designed as an educational tool for physics students, making abstract concepts tangible through interaction.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 14,
    category: "project",
    year: "2022",
    title: "Liquid Metal",
    img: "media/images/shader-blob.png",
    description: "Liquid Metal simulates a mercury-like substance responding to gravity and user interaction. A custom SPH (Smoothed Particle Hydrodynamics) solver runs on the GPU via compute shaders, enabling real-time physics for thousands of fluid particles.\\n\\nThe surface is reconstructed using a marching cubes algorithm, giving the liquid a smooth, reflective appearance.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 15,
    category: "skill",
    year: "2022",
    title: "Hologram",
    img: "media/images/point-cloud-globe.png",
    description: "Hologram recreates the sci-fi aesthetic of a rotating 3D projection using only browser-native technologies. Scanlines, chromatic aberration, and edge glow are layered as post-processing passes over a wireframe model.\\n\\nThe effect works on any uploaded 3D model, making it a reusable tool for product visualisation.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 16,
    category: "award",
    year: "2021",
    title: "Volcano",
    img: "media/images/fire-particles.png",
    description: "Volcano is a real-time geological simulation of a pyroclastic eruption. Lava flows are modelled with a viscous fluid shader, while ash clouds billow upward using a volumetric particle system.\\n\\nThe project was built as a companion piece to a documentary, running on an exhibition kiosk at 4K resolution.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 17,
    category: "project",
    year: "2021",
    title: "Editorial",
    img: "media/images/hero-carousel.png",
    description: "A WebGL-powered editorial layout engine that blends magazine typography with interactive 3D imagery. Text blocks float in 3D space, and readers scroll through an article that unfolds like a physical publication.\\n\\nThe typographic animations use SDF (Signed Distance Field) text rendering for crisp, resolution-independent glyphs at any zoom level.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 18,
    category: "skill",
    year: "2021",
    title: "Galaxy",
    img: "media/images/constellation.png",
    description: "Galaxy renders a procedurally generated spiral galaxy with realistic stellar density and colour distribution. Older stars toward the core glow amber and red, while younger stars in the arms are rendered in blue-white.\\n\\nThe camera follows a slow orbital path, giving viewers the sensation of drifting through interstellar space.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 19,
    category: "award",
    year: "2021",
    title: "Atomic",
    img: "media/images/exploding-particles.png",
    description: "Atomic visualises the electron probability distributions of various elements using quantum mechanical orbitals. Electrons are rendered as probability clouds rather than fixed paths, accurately representing their quantum nature.\\n\\nUsers can cycle through elements from Hydrogen to Uranium and observe how orbital complexity grows with atomic number.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 20,
    category: "project",
    year: "2021",
    title: "Iridescence",
    img: "media/images/shader-blob.png",
    description: "Iridescence explores the optical phenomenon of thin-film interference, producing rainbow-like colour shifts across a curved surface. The BRDF shader calculates angle-dependent colour using a physically accurate model of light wavelength interference.\\n\\nThe project was used as an art installation backdrop, projected onto a 6-metre curved screen.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 21,
    category: "skill",
    year: "2020",
    title: "Matrix Rain",
    img: "media/images/point-cloud-globe.png",
    description: "A modern reimagining of the iconic Matrix digital rain, rebuilt as a 3D volumetric effect rather than a flat 2D canvas. Characters fall through 3D space with depth-of-field blur applied via a bokeh post-process pass.\\n\\nThe character set was extended to include binary, Kanji, and custom glyphs, all rendered using SDF text for sharpness at any resolution.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 22,
    category: "award",
    year: "2020",
    title: "Campfire",
    img: "media/images/fire-particles.png",
    description: "Campfire is an interactive ambient experience — a cosy, crackling fire rendered in real-time WebGL. The flame simulation uses curl noise fields tuned specifically to match the low, gentle behaviour of a wood-burning fire.\\n\\nAmbient sound reacts to user interaction; blowing into the microphone causes the flame to gutter and sway.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 23,
    category: "project",
    year: "2020",
    title: "Lookbook",
    img: "media/images/hero-carousel.png",
    description: "A WebGL lookbook for a contemporary art gallery, presenting artworks in a virtual 3D exhibition space. Visitors can walk through the gallery using keyboard or touch controls and view high-resolution artwork details on demand.\\n\\nThe architecture was modelled in Blender and exported as compressed DRACO geometry for fast browser loading.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 24,
    category: "skill",
    year: "2020",
    title: "Zodiac",
    img: "media/images/constellation.png",
    description: "Zodiac maps the 12 astrological constellations as interactive 3D scenes. Each constellation expands into an animated tableau depicting its mythology — Leo roars, Scorpio snaps its claws, and Pisces circle each other in a slow dance.\\n\\nThe transitions between signs are powered by GSAP morphing animations between point cloud states.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 25,
    category: "award",
    year: "2020",
    title: "Nebula",
    img: "media/images/exploding-particles.png",
    description: "Nebula simulates the formation of a stellar nursery — vast clouds of gas and dust collapsing under gravity to form new stars. The simulation runs in real time using a Barnes-Hut tree approximation for N-body gravity calculations.\\n\\nAs stars ignite, they ionise the surrounding gas, producing colourful emission nebula effects rendered with additive particle blending.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 26,
    category: "project",
    year: "2019",
    title: "Morphing",
    img: "media/images/shader-blob.png",
    description: "Morphing demonstrates seamless topology-preserving transitions between 3D shapes. A sphere becomes a torus becomes a Klein bottle, each transformation animated by interpolating vertex positions in the vertex shader.\\n\\nThe project includes a timeline scrubber letting users control the morph speed and direction, making it a useful tool for geometry education.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 27,
    category: "skill",
    year: "2019",
    title: "Terrain Gen",
    img: "media/images/point-cloud-globe.png",
    description: "Terrain Gen procedurally generates infinite landscapes using multi-octave Perlin noise evaluated directly on the GPU. As the camera moves forward, new terrain chunks are generated and old ones recycled in a seamless ring buffer.\\n\\nBiome selection — desert, arctic, forest — is controlled by a secondary noise layer that shifts the colour palette and surface roughness.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 28,
    category: "award",
    year: "2019",
    title: "Ember",
    img: "media/images/fire-particles.png",
    description: "Ember focuses on the detail often overlooked in fire simulations: the glowing fragments that drift upward and slowly cool. Each ember is individually simulated with drag, gravity, and a cooling colour gradient from white-hot to dark orange to ash grey.\\n\\nThe project received recognition for its poetic quality — it evokes the experience of sitting beside a bonfire on a still night.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 29,
    category: "project",
    year: "2019",
    title: "Parallax",
    img: "media/images/hero-carousel.png",
    description: "A multi-layer parallax scrolling engine built for a travel agency's flagship campaign. Foreground, midground, and background elements are rendered on separate WebGL planes with independent scroll rates and blur levels.\\n\\nThe depth-of-field effect is simulated by progressively blurring background layers, producing a convincing camera-focus sensation as users scroll.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 30,
    category: "skill",
    year: "2019",
    title: "Aurora",
    img: "media/images/constellation.png",
    description: "Aurora recreates the Northern Lights as a real-time shader effect. Curtains of light ripple across the sky using a combination of sine wave fields and a custom colour ramp that transitions through green, teal, violet, and magenta.\\n\\nThe simulation is parameterised by solar wind strength, allowing users to experience everything from a faint glow to a full geomagnetic storm.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 31,
    category: "award",
    year: "2018",
    title: "Raymarcher",
    img: "media/images/exploding-particles.png",
    description: "Raymarcher implements a full ray-marching renderer inside a single WebGL fragment shader. Signed Distance Functions define complex implicit surfaces — Mandelbulb fractals, infinite mirrored corridors, and impossible Escher-like architectures.\\n\\nThe renderer supports ambient occlusion, soft shadows, and reflections — all computed analytically without any rasterisation.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 32,
    category: "project",
    year: "2018",
    title: "Glass Refraction",
    img: "media/images/shader-blob.png",
    description: "Glass Refraction demonstrates real-time physically-based refraction using a screen-space technique. A glass object bends the background scene according to Snell's law, with chromatic dispersion splitting light into its spectral components.\\n\\nThe glass material also includes Fresnel reflectance, caustic patterns projected onto the surface below, and sub-surface scattering for frosted variants.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 33,
    category: "skill",
    year: "2018",
    title: "Fluid Sim",
    img: "media/images/point-cloud-globe.png",
    description: "Fluid Sim solves the Navier-Stokes equations on the GPU using a stable semi-Lagrangian advection scheme. The result is a 2D fluid that can be stirred, splashed, and coloured with any hue — all running at 60fps in the browser.\\n\\nThe project is used as a teaching resource for computational fluid dynamics, paired with in-browser annotations explaining each simulation step.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 34,
    category: "award",
    year: "2018",
    title: "Smoke Trail",
    img: "media/images/fire-particles.png",
    description: "Smoke Trail traces the vapour path of a stylised rocket across a twilight sky. The smoke is rendered as a volumetric particle ribbon with turbulence applied to each segment, gradually dispersing as the trail ages.\\n\\nColour transitions from warm white near the rocket exhaust through cool grey as the smoke cools and spreads, set against a gradient sky that shifts from deep blue to amber at the horizon.",
    liveUrl: "#",
    sourceUrl: "#"
  },
  {
    id: 35,
    category: "project",
    year: "2018",
    title: "Orbit Gallery",
    img: "media/images/constellation.png",
    description: "Orbit Gallery arranges artwork in an elliptical 3D orbit around a central point of interest. Visitors can accelerate or decelerate the orbit with mouse drag, and clicking any piece pulls it to the foreground for a full-screen view.\\n\\nThe orbital dynamics use Kepler's second law — pieces travel faster when close to the centre and slower at apogee — lending the interface a natural, gravitational feel.",
    liveUrl: "#",
    sourceUrl: "#"
  },
];
