import { gsap } from './vendor.js';
import { ScrollTrigger } from './vendor.js';
import { Lenis } from './vendor.js';
import { CinematicStage } from './engine/CinematicStage.js';
gsap.registerPlugin(ScrollTrigger);
function hasWebGLSupport() {
    try {
        const test = document.createElement('canvas');
        return !!(window.WebGLRenderingContext &&
            (test.getContext('webgl2') || test.getContext('webgl') || test.getContext('experimental-webgl')));
    }
    catch {
        return false;
    }
}
async function init() {
    const route = window.location.pathname.replace(/\/$/, '') || '/';
    const routePages = {
        '/about': {
            title: 'About — Fire Light Films',
            kicker: '01 / The Studio',
            headline: 'Stories that carry <em>their own light.</em>',
            lead: 'Fire Light Films is an independent production house crafting narrative cinema, commercial campaigns, and interactive visual worlds — rooted in the oldest human instinct: gathering around the flame.',
            heroImg: '/assets/env/desktop/twilight_vista.webp',
            heroAlt: 'Twilight valley horizon from Fire Light Films opening sequence',
            body: `
              <section class="route-section">
                <div class="route-section-head reveal-item">
                  <h2>From the first spark to the silver screen.</h2>
                  <p>Every medium evolves — cave walls, shadow theatre, brass zoetropes, magic lanterns, digital cinema. The craft remains constant: lighting a frame people remember long after it fades to black.</p>
                </div>
                <div class="editorial-rows">
                  <article class="editorial-row reveal-item">
                    <span class="editorial-index">01</span>
                    <h3>Narrative Origin</h3>
                    <div class="editorial-body">
                      <p>We begin before the camera rolls — distilling brand ambition and human truth into a single visual premise that holds attention without shouting.</p>
                      <div class="editorial-meta">Story Architecture · Treatments · Director's Reels</div>
                    </div>
                  </article>
                  <article class="editorial-row reveal-item">
                    <span class="editorial-index">02</span>
                    <h3>Practical &amp; Optical Craft</h3>
                    <div class="editorial-body">
                      <p>Tactile sets, deliberate lighting direction, anamorphic glass, and disciplined pacing give our films weight that synthetic templates cannot imitate.</p>
                      <div class="editorial-meta">Cinematography · Production Design · Sound &amp; Grade</div>
                    </div>
                  </article>
                  <article class="editorial-row reveal-item">
                    <span class="editorial-index">03</span>
                    <h3>Interactive Cinema</h3>
                    <div class="editorial-body">
                      <p>When a story belongs in the browser, we engineer real-time WebGL stages, custom shaders, and fluid scroll choreography with film-grade art direction.</p>
                      <div class="editorial-meta">WebGL &amp; GLSL · Scroll Choreography · Experiential Web</div>
                    </div>
                  </article>
                </div>
                <div class="still-strip reveal-item">
                  <figure class="still-frame">
                    <img src="/assets/env/desktop/cave_arch.webp" alt="Fire Light Films prehistoric cave chamber environment" loading="lazy" />
                    <figcaption class="still-caption">Chapter 01 · Prehistoric chamber lighting &amp; volumetric atmosphere</figcaption>
                  </figure>
                  <figure class="still-frame">
                    <img src="/assets/env/desktop/cliff_descent.webp" alt="Fire Light Films twilight cliff valley descent" loading="lazy" />
                    <figcaption class="still-caption">Chapter 02 · Twilight descent &amp; layered parallax horizon</figcaption>
                  </figure>
                </div>
              </section>
              <section class="route-section">
                <div class="route-cta-band reveal-item">
                  <h3>Meet the people behind the frame.</h3>
                  <div class="route-cta-actions">
                    <a class="studio-secondary-btn" style="display:inline-flex;align-items:center;text-decoration:none;" href="/team">Meet the Team</a>
                    <a class="cta-film-btn" href="/work">Explore Work</a>
                  </div>
                </div>
              </section>
            `,
        },
        '/services': {
            title: 'Services — Fire Light Films',
            kicker: '02 / Capabilities',
            headline: 'Four disciplines, <em>one shared story.</em>',
            lead: 'Creative direction, film production, interactive web cinema, and finishing — orchestrated under one roof so the visual voice never fractures between concept and final cut.',
            heroImg: '/assets/env/desktop/sky_horizon.webp',
            heroAlt: 'Fire Light Films amber twilight storm clouds over the horizon',
            body: `
              <section class="route-section">
                <div class="route-section-head reveal-item">
                  <h2>Production Disciplines</h2>
                  <p>Structured for feature-grade commercials, documentary storytelling, launch films, and bespoke interactive digital experiences.</p>
                </div>
                <div class="editorial-rows">
                  <article class="editorial-row reveal-item">
                    <span class="editorial-index">01</span>
                    <h3>Creative Direction &amp; Story</h3>
                    <div class="editorial-body">
                      <p>Concept development, director's treatments, visual worldbuilding, storyboards, and art direction tailored to brand launches and cultural moments.</p>
                      <div class="editorial-meta">Concepting · Scripting · Visual Systems · Lookbooks</div>
                    </div>
                  </article>
                  <article class="editorial-row reveal-item">
                    <span class="editorial-index">02</span>
                    <h3>Commercial &amp; Brand Film</h3>
                    <div class="editorial-body">
                      <p>End-to-end live-action production from casting and location scouting to multi-camera cinema capture, practical lighting, and on-set direction.</p>
                      <div class="editorial-meta">Brand Films · Anthem Spots · Documentary Shorts · BTS</div>
                    </div>
                  </article>
                  <article class="editorial-row reveal-item">
                    <span class="editorial-index">03</span>
                    <h3>Interactive &amp; WebGL Cinema</h3>
                    <div class="editorial-body">
                      <p>Scroll-driven interactive stories, custom Three.js and shader pipelines, editorial portfolios, and responsive digital flagships engineered for 60 FPS.</p>
                      <div class="editorial-meta">Interactive Storytelling · WebGL · Motion Design · Web Engineering</div>
                    </div>
                  </article>
                  <article class="editorial-row reveal-item">
                    <span class="editorial-index">04</span>
                    <h3>Post-Production &amp; Finishing</h3>
                    <div class="editorial-body">
                      <p>Rhythm-driven editorial assembly, visual effects compositing, bespoke key art, theatrical color grading, and multi-format mastering.</p>
                      <div class="editorial-meta">Offline &amp; Online Edit · Color Grade · VFX · Key Art &amp; Posters</div>
                    </div>
                  </article>
                </div>
              </section>
              <section class="route-section">
                <div class="route-cta-band reveal-item">
                  <h3>Have a brief or a rough spark?</h3>
                  <div class="route-cta-actions">
                    <a class="studio-secondary-btn" style="display:inline-flex;align-items:center;text-decoration:none;" href="/work">View Portfolio</a>
                    <a class="cta-film-btn" href="/contact">Start a Film</a>
                  </div>
                </div>
              </section>
            `,
        },
        '/contact': {
            title: 'Contact — Fire Light Films',
            kicker: '03 / Start a Film',
            headline: 'Bring us your <em>next story.</em>',
            lead: 'Share your script, launch timeline, or the question you are still shaping. Our producers respond within one business day.',
            heroImg: '/assets/env/desktop/cliff_descent.webp',
            heroAlt: 'Fire Light Films firelit stone cliff wall texture',
            body: `
              <section class="route-section">
                <div class="contact-grid">
                  <div class="contact-details reveal-item">
                    <div class="contact-block">
                      <h3>New Productions</h3>
                      <a href="mailto:hello@firelightfilms.com">hello@firelightfilms.com</a>
                      <small>Brand films, commercial spots, interactive cinema, and documentary commissions.</small>
                    </div>
                    <div class="contact-block">
                      <h3>Turnaround</h3>
                      <p>Within 24 Hours</p>
                      <small>Every brief is reviewed directly by our creative director and executive producer.</small>
                    </div>
                    <div class="contact-block">
                      <h3>Explore First</h3>
                      <p><a href="/work">Portfolio Archive</a> &nbsp;/&nbsp; <a href="/team">Meet the Circle</a></p>
                      <small>Browse recent films, key art, on-set breakdowns, and the eight storytellers behind the studio.</small>
                    </div>
                  </div>
                  <div class="contact-form-card reveal-item">
                    <form class="studio-form" id="route-contact-form">
                      <label class="studio-field">
                        <span>Your name</span>
                        <input type="text" name="name" required placeholder="Alex Rivera" autocomplete="name" />
                      </label>
                      <label class="studio-field">
                        <span>Email</span>
                        <input type="email" name="email" required placeholder="alex@studio.com" autocomplete="email" />
                      </label>
                      <label class="studio-field">
                        <span>Project discipline</span>
                        <select name="discipline">
                          <option value="Brand & Commercial Film">Brand &amp; Commercial Film</option>
                          <option value="Interactive / WebGL Experience">Interactive / WebGL Experience</option>
                          <option value="Creative Direction & Key Art">Creative Direction &amp; Key Art</option>
                          <option value="Post-Production & Finishing">Post-Production &amp; Finishing</option>
                        </select>
                      </label>
                      <label class="studio-field">
                        <span>Story concept &amp; timeline</span>
                        <textarea name="brief" rows="4" required placeholder="Tell us about your story, deliverables, and target launch window..."></textarea>
                      </label>
                      <div class="studio-form-actions">
                        <button type="submit" class="cta-film-btn">Send Production Brief</button>
                      </div>
                    </form>
                    <div class="studio-success" id="route-contact-success" hidden>
                      <p class="studio-success-title">Brief received</p>
                      <p class="studio-success-copy">Thank you for sharing your story. Our producers have your brief and will reply within one business day.</p>
                      <button type="button" class="studio-secondary-btn" id="route-contact-reset">Send another inquiry</button>
                    </div>
                  </div>
                </div>
              </section>
            `,
        },
    };
    if (route !== '/' && routePages[route]) {
        const cfg = routePages[route];
        document.title = cfg.title;
        document.body.classList.add('route-page');
        document.getElementById('cinematic-poster')?.classList.add('is-ready');
        const panel = document.createElement('main');
        panel.className = 'route-page-panel';
        panel.innerHTML = `
          <section class="route-hero">
            <div class="route-hero-media" aria-hidden="true">
              <img src="${cfg.heroImg}" alt="${cfg.heroAlt}" fetchpriority="high" />
            </div>
            <div class="route-hero-scrim" aria-hidden="true"></div>
            <div class="route-hero-inner">
              <div>
                <p class="route-kicker">${cfg.kicker}</p>
                <h1>${cfg.headline}</h1>
              </div>
              <p class="route-lead">${cfg.lead}</p>
            </div>
          </section>
          ${cfg.body}
          <footer class="route-footer">
            <span>Fire Light Films — Crafting cinema from the first spark.</span>
            <nav aria-label="Footer navigation">
              <a href="/">Home</a>
              <a href="/about">About</a>
              <a href="/work">Work</a>
              <a href="/services">Services</a>
              <a href="/team">Team</a>
              <a href="/contact">Contact</a>
            </nav>
          </footer>
        `;
        document.body.appendChild(panel);
        const reveals = Array.from(panel.querySelectorAll('.reveal-item'));
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion || !('IntersectionObserver' in window)) {
            reveals.forEach((el) => el.classList.add('is-visible'));
        }
        else {
            const io = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        io.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
            reveals.forEach((el) => io.observe(el));
        }
        const contactForm = document.getElementById('route-contact-form');
        const contactSuccess = document.getElementById('route-contact-success');
        const contactReset = document.getElementById('route-contact-reset');
        contactForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            contactForm.reset();
            contactForm.hidden = true;
            if (contactSuccess)
                contactSuccess.hidden = false;
        });
        contactReset?.addEventListener('click', () => {
            if (contactSuccess)
                contactSuccess.hidden = true;
            if (contactForm)
                contactForm.hidden = false;
        });
        return;
    }
    const canvas = document.getElementById('webgl-canvas');
    const poster = document.getElementById('cinematic-poster');
    const posterBarFill = document.getElementById('poster-bar-fill');
    const fallback = document.getElementById('webgl-fallback');
    const quoteOpening = document.getElementById('quote-opening');
    const quoteFinale = document.getElementById('quote-finale');
    const quoteShadows = document.getElementById('quote-shadows');
    const zoetropeEditorial = document.getElementById('zoetrope-editorial');
    const zoetropeTopEyebrow = document.getElementById('zoetrope-top-eyebrow');
    const zoetropeHeadlineBlock = document.getElementById('zoetrope-headline-block');
    const zoetropeCaption = document.getElementById('zoetrope-caption');
    const quoteLantern = document.getElementById('quote-lantern');
    const lanternEditorial = document.getElementById('lantern-editorial');
    const lanternCaption = document.getElementById('lantern-caption');
    const quoteCinema = document.getElementById('quote-cinema');
    const cinemaEditorial = document.getElementById('cinema-editorial');
    const cinemaCaption = document.getElementById('cinema-caption');
    const studioEditorial = document.getElementById('studio-editorial');
    const studioEyebrow = document.getElementById('studio-eyebrow');
    const studioTitleBlock = document.getElementById('studio-title-block');
    const studioTagline = document.getElementById('studio-tagline');
    const filmVignette = document.getElementById('film-vignette');
    const scrollPrompt = document.getElementById('scroll-prompt');
    const progressFill = document.getElementById('film-progress-fill');
    const topChapterButtons = Array.from(document.querySelectorAll('.chapter-link[data-progress]'));
    const timelineButtons = Array.from(document.querySelectorAll('.timeline-chapter'));
    const playFilmBtn = document.getElementById('play-film-btn');
    const playFilmLabel = document.getElementById('play-film-label');
    const playIcon = document.getElementById('play-icon');
    const pauseIcon = document.getElementById('pause-icon');
    const studioModal = document.getElementById('studio-modal');
    const studioKicker = document.getElementById('studio-modal-kicker');
    const studioTitle = document.getElementById('studio-modal-title');
    const studioDesc = document.getElementById('studio-modal-desc');
    const studioForm = document.getElementById('studio-form');
    const studioSuccess = document.getElementById('studio-success');
    const scrollTrack = document.getElementById('top');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth <= 820 ||
        window.matchMedia('(pointer: coarse)').matches;
    if (!hasWebGLSupport()) {
        poster.classList.add('is-ready');
        fallback.hidden = false;
        return;
    }
    const stage = new CinematicStage(canvas, isMobile, reducedMotion);
    // Preload environment layers & initial anchor video frames behind poster
    await stage.loadAssets((ratio) => {
        posterBarFill.style.transform = `scaleX(${Math.max(0.08, ratio).toFixed(3)})`;
    });
    // Smooth scrolling via Lenis coupled to GSAP ScrollTrigger — preserves native mobile touch scrolling
    const lenis = new Lenis({
        duration: reducedMotion ? 0.05 : 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: !reducedMotion,
        syncTouch: false,
        wheelMultiplier: 0.95,
    });
    lenis.on('scroll', ScrollTrigger.update);
    let targetProgress = 0;
    let smoothProgress = 0;
    let prevSmoothProgress = 0;
    let scrollDirection = 1;
    let lastFrameTime = performance.now();
    let isPlayingFilm = false;
    ScrollTrigger.create({
        trigger: scrollTrack,
        start: 'top top',
        end: 'bottom bottom',
        scrub: reducedMotion ? true : 1.2,
        onUpdate: (self) => {
            targetProgress = self.progress;
        },
    });
    let isAtEnd = false;
    const syncPlayLabel = () => {
        if (!playFilmLabel)
            return;
        if (isPlayingFilm) {
            playFilmLabel.textContent = 'Pause';
        }
        else if (isAtEnd) {
            playFilmLabel.innerHTML = 'Replay<span class="play-film-extra"> Film</span>';
        }
        else {
            playFilmLabel.innerHTML = 'Play<span class="play-film-extra"> Film</span>';
        }
    };
    const setPlayFilmState = (playing) => {
        isPlayingFilm = playing;
        if (playFilmBtn)
            playFilmBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
        syncPlayLabel();
        if (playIcon)
            playIcon.toggleAttribute('hidden', playing);
        if (pauseIcon)
            pauseIcon.toggleAttribute('hidden', !playing);
    };
    // Stop auto-play immediately on manual wheel or touch input
    window.addEventListener('wheel', () => { if (isPlayingFilm)
        setPlayFilmState(false); }, { passive: true });
    window.addEventListener('touchstart', () => { if (isPlayingFilm)
        setPlayFilmState(false); }, { passive: true });
    playFilmBtn?.addEventListener('click', () => {
        if (isPlayingFilm) {
            setPlayFilmState(false);
            return;
        }
        if (targetProgress >= 0.96) {
            lenis.scrollTo(0, { immediate: true });
            targetProgress = 0;
            smoothProgress = 0;
            isAtEnd = false;
        }
        setPlayFilmState(true);
    });
    // Start a Film & Upcoming Chapter Studio Modal
    const openStudioModal = (chapterName) => {
        if (!studioModal)
            return;
        setPlayFilmState(false);
        if (studioForm)
            studioForm.hidden = false;
        if (studioSuccess)
            studioSuccess.hidden = true;
        if (chapterName) {
            if (studioKicker)
                studioKicker.textContent = 'Upcoming Chapter';
            if (studioTitle)
                studioTitle.textContent = chapterName;
            if (studioDesc) {
                studioDesc.textContent = `Chapter "${chapterName}" is currently in production at Fire Light Films. Share your project below to preview early reels or start a film with our studio.`;
            }
        }
        else {
            if (studioKicker)
                studioKicker.textContent = 'Fire Light Films Studio';
            if (studioTitle)
                studioTitle.textContent = 'Start a Film';
            if (studioDesc) {
                studioDesc.textContent = 'Tell us about the story you want to bring into the light — brand films, interactive experiences, or cinema campaigns.';
            }
        }
        studioModal.hidden = false;
        document.getElementById('close-studio-modal')?.focus();
    };
    const closeStudioModal = () => {
        if (studioModal) {
            studioModal.hidden = true;
            document.getElementById('open-studio-modal')?.focus();
        }
    };
    document.getElementById('open-studio-modal')?.addEventListener('click', (e) => {
        e.preventDefault();
        openStudioModal();
    });
    document.getElementById('close-studio-modal')?.addEventListener('click', closeStudioModal);
    document.getElementById('cancel-studio-modal')?.addEventListener('click', closeStudioModal);
    document.getElementById('done-studio-modal')?.addEventListener('click', closeStudioModal);
    studioModal?.addEventListener('click', (e) => {
        if (e.target === studioModal)
            closeStudioModal();
    });
    studioForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (studioForm) {
            studioForm.reset();
            studioForm.hidden = true;
        }
        if (studioSuccess)
            studioSuccess.hidden = false;
    });
    // Wire all top nav & bottom timeline chapter jump buttons
    const bindChapterButton = (btn) => {
        btn.addEventListener('click', () => {
            setPlayFilmState(false);
            if (btn.dataset.openStudio === '1') {
                openStudioModal();
                return;
            }
            if (btn.dataset.upcoming) {
                openStudioModal(btn.dataset.upcoming);
                return;
            }
            const p = Number(btn.dataset.progress ?? '0');
            const maxScroll = Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
            lenis.scrollTo(p * maxScroll, { immediate: reducedMotion });
        });
    };
    topChapterButtons.forEach(bindChapterButton);
    timelineButtons.forEach(bindChapterButton);
    // Optional VFX Chroma-Key Calibration Drawer ('K' key or ?chroma=1)
    const inspector = document.getElementById('chroma-inspector');
    const inspectorClose = document.getElementById('inspector-close');
    if (new URLSearchParams(window.location.search).get('chroma') === '1') {
        inspector.hidden = false;
    }
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && studioModal && !studioModal.hidden) {
            closeStudioModal();
            return;
        }
        if (e.metaKey || e.ctrlKey || e.altKey)
            return;
        const key = e.key.toLowerCase();
        if (key === 'k') {
            inspector.hidden = !inspector.hidden;
        }
        else if (key === 'd') {
            stage.toggleDepthOfField();
        }
    });
    inspectorClose.addEventListener('click', () => {
        inspector.hidden = true;
    });
    const bindRange = (id, key) => {
        const input = document.getElementById(id);
        if (!input)
            return;
        input.addEventListener('input', () => {
            stage.updateChromaParams({ [key]: parseFloat(input.value) });
        });
    };
    bindRange('ctrl-similarity', 'similarity');
    bindRange('ctrl-smoothness', 'smoothness');
    bindRange('ctrl-spill', 'spillSuppression');
    bindRange('ctrl-edge', 'edgeColorCorrection');
    bindRange('ctrl-alpha', 'alphaScale');
    // Resize handling
    let resizeTimer = 0;
    const handleResize = () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
            stage.setSize(window.innerWidth, window.innerHeight);
            ScrollTrigger.refresh();
        }, 80);
    };
    window.addEventListener('resize', handleResize);
    const smoothstep01 = (v, edge0, edge1) => {
        const t = Math.max(0, Math.min(1, (v - edge0) / Math.max(0.0001, edge1 - edge0)));
        return t * t * (3 - 2 * t);
    };
    // Typography & UI updater derived strictly from single master progress P (0..1)
    const updateTypographyAndUI = (p) => {
        if (p > 0.02) {
            scrollPrompt.classList.add('is-hidden');
        }
        else {
            scrollPrompt.classList.remove('is-hidden');
        }
        quoteOpening.setAttribute('aria-hidden', p > 0.012 && p < 0.095 ? 'false' : 'true');
        quoteFinale.setAttribute('aria-hidden', p > 0.23 && p < 0.335 ? 'false' : 'true');
        quoteShadows?.setAttribute('aria-hidden', p > 0.365 && p < 0.455 ? 'false' : 'true');
        quoteLantern?.setAttribute('aria-hidden', p > 0.602 && p < 0.708 ? 'false' : 'true');
        quoteCinema?.setAttribute('aria-hidden', p > 0.742 && p < 0.870 ? 'false' : 'true');
        // Section 04: The Zoetrope editorial typography reveal, gentle scroll drift, and quick dissolve into the golden-ring zoom
        if (zoetropeEditorial) {
            const zIn = smoothstep01(p, 0.468, 0.506);
            const zOut = 1.0 - smoothstep01(p, 0.550, 0.580);
            const zVis = zIn * zOut;
            const zDrift = Math.max(0, Math.min(1, (p - 0.495) / 0.075));
            zoetropeEditorial.style.opacity = zVis.toFixed(4);
            zoetropeEditorial.setAttribute('aria-hidden', zVis > 0.2 ? 'false' : 'true');
            if (!reducedMotion && zVis > 0.001) {
                const exitPull = (1 - zOut) * 18;
                const topY = (1 - zIn) * -14 - zDrift * 3 - exitPull;
                const headY = (1 - zIn) * 26 - zDrift * 7 + exitPull;
                const capY = (1 - zIn) * 20 - zDrift * 5 + exitPull;
                if (zoetropeTopEyebrow) {
                    zoetropeTopEyebrow.style.transform = `translate3d(-50%, ${topY.toFixed(2)}px, 0)`;
                }
                if (zoetropeHeadlineBlock) {
                    zoetropeHeadlineBlock.style.transform = `translate3d(0, ${headY.toFixed(2)}px, 0)`;
                }
                if (zoetropeCaption) {
                    zoetropeCaption.style.transform = `translate3d(0, ${capY.toFixed(2)}px, 0)`;
                }
            }
        }
        // Section 05: The Lantern editorial caption reveal, parallax lift, and clean fade out before optical flash peak
        if (lanternEditorial) {
            const lIn = smoothstep01(p, 0.602, 0.640);
            const lOut = 1.0 - smoothstep01(p, 0.680, 0.708);
            const lVis = lIn * lOut;
            const lDrift = Math.max(0, Math.min(1, (p - 0.620) / 0.080));
            lanternEditorial.style.opacity = lVis.toFixed(4);
            lanternEditorial.setAttribute('aria-hidden', lVis > 0.2 ? 'false' : 'true');
            if (!reducedMotion && lVis > 0.001 && lanternCaption) {
                const capY = (1 - lIn) * 20 - lDrift * 6 + (1 - lOut) * 12;
                lanternCaption.style.transform = `translate3d(0, ${capY.toFixed(2)}px, 0)`;
            }
        }
        // Section 06: The Cinema editorial caption reveal, parallax drift, and smooth exit into the silver-screen portal
        if (cinemaEditorial) {
            const cIn = smoothstep01(p, 0.742, 0.778);
            const cOut = 1.0 - smoothstep01(p, 0.840, 0.870);
            const cVis = cIn * cOut;
            const cDrift = Math.max(0, Math.min(1, (p - 0.752) / 0.096));
            cinemaEditorial.style.opacity = cVis.toFixed(4);
            cinemaEditorial.setAttribute('aria-hidden', cVis > 0.2 ? 'false' : 'true');
            if (!reducedMotion && cVis > 0.001 && cinemaCaption) {
                const capY = (1 - cIn) * 22 - cDrift * 8 + (1 - cOut) * 18;
                const capX = (cDrift - 0.5) * -10;
                cinemaCaption.style.transform = `translate3d(${capX.toFixed(2)}px, ${capY.toFixed(2)}px, 0)`;
            }
        }
        // Section 07: The Studio staggered grand-finale editorial reveal synced to Fire Light Films logo ignition
        if (studioEditorial) {
            const sContainer = smoothstep01(p, 0.892, 0.916);
            const eyebrowIn = smoothstep01(p, 0.898, 0.942);
            const titleIn = smoothstep01(p, 0.922, 0.968);
            const tagIn = smoothstep01(p, 0.946, 0.986);
            studioEditorial.style.opacity = sContainer.toFixed(4);
            studioEditorial.setAttribute('aria-hidden', titleIn > 0.2 ? 'false' : 'true');
            if (studioEyebrow) {
                studioEyebrow.style.opacity = eyebrowIn.toFixed(4);
                if (!reducedMotion) {
                    const eyY = (1 - eyebrowIn) * -16;
                    studioEyebrow.style.transform = `translate3d(-50%, ${eyY.toFixed(2)}px, 0)`;
                }
            }
            if (studioTitleBlock) {
                studioTitleBlock.style.opacity = titleIn.toFixed(4);
                if (!reducedMotion) {
                    const titleY = (1 - titleIn) * 28;
                    const titleScale = 0.93 + titleIn * 0.07;
                    studioTitleBlock.style.transform = `translate3d(-50%, ${titleY.toFixed(2)}px, 0) scale(${titleScale.toFixed(4)})`;
                }
            }
            if (studioTagline) {
                studioTagline.style.opacity = tagIn.toFixed(4);
                if (!reducedMotion) {
                    const tagY = (1 - tagIn) * 12;
                    studioTagline.style.transform = `translate3d(0, ${tagY.toFixed(2)}px, 0)`;
                }
            }
        }
        // Lift dark film vignette during blinding optical transitions so light sweeps edge-to-edge
        if (filmVignette) {
            const flashIn = smoothstep01(p, 0.692, 0.720);
            const flashOut = 1.0 - smoothstep01(p, 0.720, 0.754);
            const flashBell = Math.min(flashIn, flashOut);
            const portalIn = smoothstep01(p, 0.854, 0.888);
            const portalOut = 1.0 - smoothstep01(p, 0.888, 0.924);
            const portalBell = Math.min(portalIn, portalOut);
            const lift = Math.max(flashBell * 0.96, portalBell * 0.55);
            filmVignette.style.opacity = (1.0 - lift).toFixed(3);
        }
        // Switch bottom-right button cleanly to "Replay Film" on Section 07 finale
        const nowAtEnd = p >= 0.965;
        if (nowAtEnd !== isAtEnd) {
            isAtEnd = nowAtEnd;
            syncPlayLabel();
        }
        // Bottom hairline progress
        progressFill.style.transform = `scaleX(${p.toFixed(4)})`;
        // Active chapter indicator across all 7 live chapters:
        //   0 -> The Spark   (0.000..0.200)
        //   1 -> The Fire    (0.200..0.352)
        //   2 -> Shadows     (0.352..0.468)
        //   3 -> Zoetrope    (0.468..0.585)
        //   4 -> The Lantern (0.585..0.720)
        //   5 -> The Cinema  (0.720..0.888)
        //   6 -> The Studio  (0.888..1.000)
        const activeChapter = p < 0.20
            ? '0'
            : p < 0.352
                ? '1'
                : p < 0.468
                    ? '2'
                    : p < 0.585
                        ? '3'
                        : p < 0.720
                            ? '4'
                            : p < 0.888
                                ? '5'
                                : '6';
        topChapterButtons.forEach((btn) => {
            btn.classList.toggle('is-active', btn.dataset.chapter === activeChapter);
        });
        timelineButtons.forEach((btn) => {
            btn.classList.toggle('is-active', btn.dataset.chapter === activeChapter);
        });
    };
    // Single synchronized render loop — automatically pauses when tab is backgrounded to save GPU/battery
    let loopPaused = document.hidden;
    const scheduleNext = () => {
        if (loopPaused)
            return;
        if (stage.isSoftwareGl) {
            stage.afterDraw(() => tick(performance.now()));
        }
        else {
            requestAnimationFrame(tick);
        }
    };
    const tick = (now) => {
        if (loopPaused)
            return;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
        lastFrameTime = now;
        // Auto-play cinema scroll when "Play Film" is active
        if (isPlayingFilm) {
            const maxScroll = Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
            const nextY = window.scrollY + maxScroll * dt * 0.020;
            if (nextY >= maxScroll) {
                window.scrollTo({ top: maxScroll, behavior: 'instant' });
                setPlayFilmState(false);
            }
            else {
                window.scrollTo({ top: nextY, behavior: 'instant' });
            }
            ScrollTrigger.update();
        }
        lenis.raf(now);
        // Frame-rate-independent exponential progress interpolation
        if (reducedMotion) {
            smoothProgress = targetProgress;
        }
        else {
            const alpha = 1 - Math.exp(-10.5 * dt);
            smoothProgress += (targetProgress - smoothProgress) * alpha;
            if (Math.abs(targetProgress - smoothProgress) < 0.0001) {
                smoothProgress = targetProgress;
            }
        }
        const deltaP = smoothProgress - prevSmoothProgress;
        if (Math.abs(deltaP) > 0.00002) {
            scrollDirection = deltaP >= 0 ? 1 : -1;
            stage.markDirty();
        }
        prevSmoothProgress = smoothProgress;
        const isScrolling = Math.abs(targetProgress - smoothProgress) > 0.0002;
        stage.renderStep(smoothProgress, scrollDirection, isScrolling);
        updateTypographyAndUI(smoothProgress);
        scheduleNext();
    };
    document.addEventListener('visibilitychange', () => {
        loopPaused = document.hidden;
        if (!loopPaused) {
            lastFrameTime = performance.now();
            stage.markDirty();
            scheduleNext();
        }
    });
    // Render initial opening frame before dismissing poster
    stage.renderStep(0, 1, false);
    updateTypographyAndUI(0);
    poster.classList.add('is-ready');
    scheduleNext();
}
init().catch((err) => {
    console.error('Initialization failed:', err);
    const poster = document.getElementById('cinematic-poster');
    const fallback = document.getElementById('webgl-fallback');
    poster?.classList.add('is-ready');
    if (fallback)
        fallback.hidden = false;
});
