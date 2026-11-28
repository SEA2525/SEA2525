/**
 * AURA ENGLISH ACADEMY — A-Z ALPHABET RAIN ENGINE
 * Big chunky 3D clay letters, all 26 (A-Z) cycling continuously
 * Ocean Blue palette, drag & toss physics, liquid splash
 */

// Force browser to ALWAYS start at top of Home page upon refresh/reload
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

window.addEventListener('beforeunload', () => {
  window.scrollTo(0, 0);
});

window.addEventListener('load', () => {
  window.scrollTo(0, 0);
  setTimeout(() => window.scrollTo(0, 0), 20);
});

document.addEventListener('DOMContentLoaded', () => {
  window.scrollTo(0, 0);
  // Elements
  const canvas = document.getElementById('alphabetCanvas');
  const stage = document.getElementById('visualStage');

  const modal = document.getElementById('diagnosticDialog');
  const navTrigger = document.getElementById('navModalTrigger');
  const heroEnrollBtn = document.getElementById('heroEnrollBtn');
  const closeBtn = document.getElementById('closeDialogBtn');
  const form = document.getElementById('diagnosticForm');
  const toast = document.getElementById('statusToast');

  // --- 2. Modal Handlers ---
  function openModal() {
    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }
  }

  function closeModal() {
    if (typeof modal.close === 'function') {
      modal.close();
    } else {
      modal.removeAttribute('open');
    }
  }

  if (navTrigger) navTrigger.addEventListener('click', openModal);
  if (heroEnrollBtn) heroEnrollBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    const rect = modal.getBoundingClientRect();
    const inDialog =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    if (!inDialog) closeModal();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    closeModal();
    form.reset();

    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  });

  // --- 2.2 Boutique Courses Syllabus Dossier Modal Controller ---
  const coursesData = {
    ripples: {
      age: 'AGES 8 – 10 / 8+',
      title: 'Little Ripples',
      tagline: 'Immersive, nature-based pedagogy that sparks curiosity, observation, and natural language expression.',
      duration: '12 Weeks • 24 Studio Hours',
      focusKey: 'junior',
      phases: [
        {
          num: 'PHASE 01',
          weeks: 'Weeks 1 – 3',
          title: 'Sensory Observation & Sound Play',
          desc: 'Curiosity-led nature prompts, vocal rhythm games, and overcoming early hesitation in English.'
        },
        {
          num: 'PHASE 02',
          weeks: 'Weeks 4 – 6',
          title: 'Nature Narratives & Spoken Vocabulary',
          desc: 'Describing living ecosystems, textures, and building intuitive sentence structures effortlessly.'
        },
        {
          num: 'PHASE 03',
          weeks: 'Weeks 7 – 9',
          title: 'Show & Tell Discovery Recitals',
          desc: 'Holding the microphone, presenting discoveries, and articulating observations with smiling confidence.'
        },
        {
          num: 'PHASE 04',
          weeks: 'Weeks 10 – 12',
          title: 'Little Orators Nature Showcase',
          desc: 'A joyful stage presentation sharing original nature stories before parents and friends.'
        }
      ],
      outcomes: [
        'Fearless vocal spontaneity in social circles',
        'Rich observational English vocabulary',
        'Intuitive sentence generation without native translation',
        'Day-one spoken confidence and curiosity'
      ]
    },
    character_quest: {
      age: 'AGES 10 – 12',
      title: 'Character Quest',
      tagline: 'Character-building training paired with English development to nurture values, mindset, and confident self-expression.',
      duration: '12 Weeks • 24 Studio Hours',
      focusKey: 'scholar',
      phases: [
        {
          num: 'PHASE 01',
          weeks: 'Weeks 1 – 3',
          title: 'Moral Mindset & Narrative Sparks',
          desc: 'Roleplaying ethical dilemmas, courage challenges, and expressing core values in clear English.'
        },
        {
          num: 'PHASE 02',
          weeks: 'Weeks 4 – 6',
          title: 'Collaborative Quests & Structured Debates',
          desc: 'Group problem-solving, structured team discussions, and defending ideas constructively.'
        },
        {
          num: 'PHASE 03',
          weeks: 'Weeks 7 – 9',
          title: 'Expressive Tone & Vocal Modulation',
          desc: 'Mastering pauses, expressive pitch, and body language to captivate listeners with integrity.'
        },
        {
          num: 'PHASE 04',
          weeks: 'Weeks 10 – 12',
          title: 'The Quest Leader Symposium',
          desc: 'Delivering a live character keynote presenting personal values and visionary ideas.'
        }
      ],
      outcomes: [
        'Strong moral conviction and assertive vocabulary',
        'Quick-thinking conversational adaptability',
        'Team leadership and constructive debate poise',
        'Confident self-expression with empathy'
      ]
    },
    stage_voice: {
      age: 'SCHOOL STUDENTS',
      title: 'Stage & Voice',
      tagline: 'Practical English communication, public speaking, and accent training to build stage confidence and clarity.',
      duration: '12 Weeks • 24 Studio Hours',
      focusKey: 'scholar',
      phases: [
        {
          num: 'PHASE 01',
          weeks: 'Weeks 1 – 3',
          title: 'Diaphragmatic Breath & Vocal Projection',
          desc: 'Overcoming stage anxiety, eliminating nervous tremors, and projecting voice clearly across auditoriums.'
        },
        {
          num: 'PHASE 02',
          weeks: 'Weeks 4 – 6',
          title: 'Speech Structure & Rhetorical Hooks',
          desc: 'Crafting persuasive speeches, TED-style hooks, storytelling arcs, and memorable conclusions.'
        },
        {
          num: 'PHASE 03',
          weeks: 'Weeks 7 – 9',
          title: 'Microphone Dynamics & Stage Presence',
          desc: 'Podium etiquette, lapel mic control, pacing the stage, and commanding audience attention.'
        },
        {
          num: 'PHASE 04',
          weeks: 'Weeks 10 – 12',
          title: 'Grand Stage Keynote Showcase',
          desc: 'Delivering an auditorium keynote recorded in studio quality with verified speech audit.'
        }
      ],
      outcomes: [
        'Zero stage fright behind podiums or mics',
        'Resonant vocal delivery and crisp diction',
        'Impromptu speaking without hesitation',
        'Standout inter-school competition distinction'
      ]
    },
    accent_training: {
      age: 'AGE GROUP: 5 & ABOVE',
      title: 'Accent Training',
      tagline: 'Pronunciation correction, intonation, pitch, rhythm, and neutralization of mother tongue influence.',
      duration: '10 Weeks • 20 Studio Hours',
      focusKey: 'accent',
      phases: [
        {
          num: 'PHASE 01',
          weeks: 'Weeks 1 – 2',
          title: 'Phonetic Ear Calibration & Vowel Shapes',
          desc: 'International Phonetic Alphabet (IPA) sound mapping, pure vowels, diphthongs, and mouth postures.'
        },
        {
          num: 'PHASE 02',
          weeks: 'Weeks 3 – 5',
          title: 'Consonant Articulation & MTI Neutralization',
          desc: 'Correcting regional tongue placements (th, r, v/w, p/b) and eliminating Mother Tongue Influence.'
        },
        {
          num: 'PHASE 03',
          weeks: 'Weeks 6 – 8',
          title: 'Stress, Rhythm & Musical Cadence',
          desc: 'Sentence stress, unstressed reductions, connected speech, elision, and natural English cadence.'
        },
        {
          num: 'PHASE 04',
          weeks: 'Weeks 9 – 10',
          title: 'Acoustic Sound Signature Audit',
          desc: 'Studio acoustic voice recording and comprehensive accent precision benchmark report.'
        }
      ],
      outcomes: [
        'Complete neutralization of Mother Tongue Influence (MTI)',
        'Crystal-clear consonant and vowel precision',
        'Natural conversational rhythm and intonation',
        'Effortless international clarity understood globally'
      ]
    },
    english_communication: {
      age: 'AGE GROUP: GENERAL / OPEN',
      title: 'English Communication',
      tagline: 'Practical spoken English, grammar mastery, everyday conversational fluency, and confidence building.',
      duration: '12 Weeks • 24 Studio Hours',
      focusKey: 'fluency',
      phases: [
        {
          num: 'PHASE 01',
          weeks: 'Weeks 1 – 3',
          title: 'Spontaneous Thought Formation',
          desc: 'Overcoming mental hesitation, thinking directly in English, and instinctive sentence formation.'
        },
        {
          num: 'PHASE 02',
          weeks: 'Weeks 4 – 6',
          title: 'Intuitive Grammar & Conversational Flow',
          desc: 'Mastering tenses, prepositions, and active sentence structures through lively social roleplay.'
        },
        {
          num: 'PHASE 03',
          weeks: 'Weeks 7 – 9',
          title: 'Real-World Dialogue & Social Scenarios',
          desc: 'Active cafe discussions, networking icebreakers, expressive storytelling, and telephone fluency.'
        },
        {
          num: 'PHASE 04',
          weeks: 'Weeks 10 – 12',
          title: 'Conversational Mastery Showcase',
          desc: 'Participating in unscripted roundtables and fluent group interactions with natural poise.'
        }
      ],
      outcomes: [
        'Natural spoken fluency without pausing to translate',
        'Flawless foundational grammar applied automatically',
        'Comfortable small talk, discussions, and social ease',
        'Complete elimination of conversational self-consciousness'
      ]
    },
    business_communication: {
      age: 'PROFESSIONALS & JOB SEEKERS',
      title: 'Business Communication',
      tagline: 'Corporate email etiquette, executive presentations, meeting dynamics, and professional negotiation.',
      duration: '10 Weeks • 20 Studio Hours',
      focusKey: 'executive',
      phases: [
        {
          num: 'PHASE 01',
          weeks: 'Weeks 1 – 2',
          title: 'Executive Writing & Corporate Email Etiquette',
          desc: 'Brevity, tone calibration, diplomatic escalations, proposal writing, and executive summaries.'
        },
        {
          num: 'PHASE 02',
          weeks: 'Weeks 3 – 5',
          title: 'Meeting Dynamics & Steering Conversations',
          desc: 'Interjecting constructively, leading stand-ups, agenda moderation, and active stakeholder influence.'
        },
        {
          num: 'PHASE 03',
          weeks: 'Weeks 6 – 8',
          title: 'High-Stakes Presentations & Data Storytelling',
          desc: 'Slide presentation impact, fielding hostile Q&A, and maintaining composure under pressure.'
        },
        {
          num: 'PHASE 04',
          weeks: 'Weeks 9 – 10',
          title: 'Interview Mastery & Negotiation Tactics',
          desc: 'Salary negotiation simulations, executive interviewing, and closing commercial discussions.'
        }
      ],
      outcomes: [
        'Crisp, professional corporate emails and documents',
        'Commanding presence in executive boardrooms and calls',
        'High-converting interview and negotiation techniques',
        'Effortless collaboration with C-level stakeholders'
      ]
    },
    global_currents: {
      age: 'ADULTS',
      title: 'Global Currents',
      tagline: 'Tailored English Communication, business English and accent training for workplace and everyday success.',
      duration: '12 Weeks • 24 Studio Hours',
      focusKey: 'executive',
      phases: [
        {
          num: 'PHASE 01',
          weeks: 'Weeks 1 – 3',
          title: 'Global Acoustic Cadence & Tone',
          desc: 'Refining international sound signature, natural sentence linking, and eliminating speech barriers.'
        },
        {
          num: 'PHASE 02',
          weeks: 'Weeks 4 – 6',
          title: 'Tailored Workplace English & Nuance',
          desc: 'Assertive phrasing, diplomatic tact, cross-cultural workplace idioms, and executive brevity.'
        },
        {
          num: 'PHASE 03',
          weeks: 'Weeks 7 – 9',
          title: 'Global Client Calls & Public Speaking',
          desc: 'Leading cross-border pitches, product walk-throughs, townhalls, and handling spontaneous Q&A.'
        },
        {
          num: 'PHASE 04',
          weeks: 'Weeks 10 – 12',
          title: 'Executive Sound Signature Certification',
          desc: 'Final capstone acoustic diagnostic portfolio recording and bespoke global leadership roadmap.'
        }
      ],
      outcomes: [
        'Polished international sound signature and accent',
        'Tailored workplace English for everyday global success',
        'Executive authority and cross-border leadership poise',
        'Unshakable readiness for international career growth'
      ]
    }
  };

  const dossierDialog = document.getElementById('dossierDialog');
  const closeDossierBtn = document.getElementById('closeDossierBtn');
  const dossierEnrollBtn = document.getElementById('dossierEnrollBtn');
  const dossierAge = document.getElementById('dossierAge');
  const dossierTitle = document.getElementById('dossierTitle');
  const dossierTagline = document.getElementById('dossierTagline');
  const dossierDuration = document.getElementById('dossierDuration');
  const dossierPhases = document.getElementById('dossierPhases');
  const dossierOutcomes = document.getElementById('dossierOutcomes');

  let activeDossierCourse = 'junior';

  function openDossier(courseKey) {
    const data = coursesData[courseKey] || coursesData.junior;
    activeDossierCourse = courseKey;

    if (dossierAge) dossierAge.textContent = data.age;
    if (dossierTitle) dossierTitle.textContent = data.title;
    if (dossierTagline) dossierTagline.textContent = data.tagline;
    if (dossierDuration) dossierDuration.textContent = data.duration;

    // Render Phases
    if (dossierPhases) {
      dossierPhases.innerHTML = data.phases.map(p => `
        <div class="phase-card">
          <div class="phase-header">
            <span class="phase-badge">${p.num}</span>
            <span class="phase-weeks">${p.weeks}</span>
          </div>
          <div class="phase-title">${p.title}</div>
          <p class="phase-desc">${p.desc}</p>
        </div>
      `).join('');
    }

    // Render Outcomes
    if (dossierOutcomes) {
      dossierOutcomes.innerHTML = data.outcomes.map(o => `
        <div class="outcome-pill">
          <span class="outcome-dot"></span>
          <span>${o}</span>
        </div>
      `).join('');
    }

    if (dossierDialog) {
      document.body.style.overflow = 'hidden'; // Lock background body scroll completely
      if (typeof dossierDialog.showModal === 'function') {
        dossierDialog.showModal();
      } else {
        dossierDialog.setAttribute('open', '');
      }
    }
  }

  function closeDossier() {
    document.body.style.overflow = ''; // Restore background scroll cleanly
    if (!dossierDialog) return;
    if (typeof dossierDialog.close === 'function') {
      dossierDialog.close();
    } else {
      dossierDialog.removeAttribute('open');
    }
  }

  if (closeDossierBtn) closeDossierBtn.addEventListener('click', closeDossier);

  if (dossierDialog) {
    dossierDialog.addEventListener('cancel', () => {
      document.body.style.overflow = '';
    });

    dossierDialog.addEventListener('click', (e) => {
      const rect = dossierDialog.getBoundingClientRect();
      const inDialog =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (!inDialog) closeDossier();
    });
  }

  // Connect Dossier "Reserve Cohort Seat" directly to Diagnostic Modal with course pre-selected
  if (dossierEnrollBtn) {
    dossierEnrollBtn.addEventListener('click', () => {
      closeDossier();
      const targetSelect = document.getElementById('focusTarget');
      if (targetSelect && coursesData[activeDossierCourse]) {
        targetSelect.value = coursesData[activeDossierCourse].focusKey || 'all';
      }
      openModal();
    });
  }

  // Bind Open Dossier triggers to all course cards and "View Course" buttons
  document.querySelectorAll('.btn-view-course, .btn-open-dossier, .btn-card-learn-more').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const courseKey = btn.getAttribute('data-course');
      openDossier(courseKey);
    });
  });

  document.querySelectorAll('.course-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const courseKey = card.getAttribute('data-course');
      openDossier(courseKey);
    });
    
    // Keyboard accessibility: Enter or Space opens dossier
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const courseKey = card.getAttribute('data-course');
        openDossier(courseKey);
      }
    });
  });

  // Category Switcher Tabs Controller for All 7 Courses
  const filterTabs = document.querySelectorAll('.filter-tab');
  const courseCards = document.querySelectorAll('.course-card');
  const coursesGridEl = document.getElementById('coursesGrid');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      if (coursesGridEl) {
        coursesGridEl.classList.add('fanned-out');
        if (filter !== 'all') {
          coursesGridEl.classList.add('is-filtered');
        } else {
          coursesGridEl.classList.remove('is-filtered');
        }
      }

      courseCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const course = card.getAttribute('data-course');
        const isMatch = (filter === 'all' || category === filter || course === filter);

        if (isMatch) {
          card.classList.remove('is-hidden');
          card.style.display = '';
          card.style.opacity = '1';
          card.style.transform = '';
        } else {
          card.classList.add('is-hidden');
          card.style.display = 'none';
        }
      });
    });
  });

  // --- 3. Real Ocean Sea Waves & 3D Alphabet Splash Engine ---
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const viewportCanvas = document.getElementById('viewportCanvas') || document.querySelector('.viewport-canvas');
  let width, height;

  function resizeCanvas() {
    const rect = viewportCanvas ? viewportCanvas.getBoundingClientRect() : (stage ? stage.getBoundingClientRect() : { width: window.innerWidth, height: window.innerHeight });
    const dpr = window.devicePixelRatio || 1;
    width = canvas.width = rect.width * dpr;
    height = canvas.height = rect.height * dpr;
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Glossy 3D Vinyl Toy-Block Palettes matching reference A-Z showcase
  const TOY_PALETTES = {
    purple: { front: '#9333EA', depth: '#4C1D95', highlight: '#F3E8FF', top: '#C084FC', mid: '#9333EA', bottom: '#7E22CE', sideLight: '#7E22CE', sideDark: '#4C1D95', rim: '#F3E8FF' },
    royal:  { front: '#2563EB', depth: '#1E3A8A', highlight: '#DBEAFE', top: '#60A5FA', mid: '#2563EB', bottom: '#1D4ED8', sideLight: '#1D4ED8', sideDark: '#1E3A8A', rim: '#DBEAFE' },
    teal:   { front: '#14B8A6', depth: '#115E59', highlight: '#CCFBF1', top: '#5EEAD4', mid: '#14B8A6', bottom: '#0D9488', sideLight: '#0D9488', sideDark: '#115E59', rim: '#CCFBF1' },
    gold:   { front: '#FACC15', depth: '#92400E', highlight: '#FEF9C3', top: '#FEF08A', mid: '#FACC15', bottom: '#F59E0B', sideLight: '#D97706', sideDark: '#92400E', rim: '#FEF9C3' },
    pink:   { front: '#EC4899', depth: '#831843', highlight: '#FCE7F3', top: '#F9A8D4', mid: '#EC4899', bottom: '#DB2777', sideLight: '#BE185D', sideDark: '#831843', rim: '#FCE7F3' },
    sky:    { front: '#0EA5E9', depth: '#0C4A6E', highlight: '#E0F2FE', top: '#7DD3FC', mid: '#0EA5E9', bottom: '#0284C7', sideLight: '#0369A1', sideDark: '#0C4A6E', rim: '#E0F2FE' },
    orange: { front: '#F97316', depth: '#7C2D12', highlight: '#FFEDD5', top: '#FDBA74', mid: '#F97316', bottom: '#EA580C', sideLight: '#C2410C', sideDark: '#7C2D12', rim: '#FFEDD5' },
  };

  // Color assignment per letter (A-Z) matching reference image
  const LETTER_STYLE_MAP = {
    A: 'purple', B: 'royal',  C: 'teal',   D: 'gold',   E: 'pink',
    F: 'sky',    G: 'gold',   H: 'purple', I: 'sky',    J: 'teal',   K: 'royal',
    L: 'pink',   M: 'royal',  N: 'orange', O: 'teal',   P: 'purple', Q: 'gold',
    R: 'teal',   S: 'purple', T: 'royal',  U: 'pink',   V: 'teal',   W: 'royal',
    X: 'gold',   Y: 'sky',    Z: 'purple',
  };

  function getLetterStyle(char) {
    const key = LETTER_STYLE_MAP[char] || 'teal';
    return TOY_PALETTES[key];
  }

  function lerpHex(hexA, hexB, t) {
    const a = parseInt(hexA.slice(1), 16);
    const b = parseInt(hexB.slice(1), 16);
    const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * t);
    const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * t);
    const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * t);
    return `rgb(${r},${g},${bl})`;
  }

  const SPRITE_BASE_FONT = 108;
  const SPRITE_BASE_BOX = 196;
  const toyLetterSpriteCache = new Map();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      toyLetterSpriteCache.clear();
    });
  }

  function createSilhouetteCrescent(size, fontSpec, char, puffStroke, dx, dy, color, blurPx) {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d');
    const cx = size * 0.47;
    const cy = size * 0.46;

    g.font = fontSpec;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineJoin = 'round';
    g.lineCap = 'round';

    g.fillStyle = color;
    g.strokeStyle = color;
    g.lineWidth = puffStroke;
    if (blurPx > 0) g.filter = `blur(${blurPx}px)`;
    g.strokeText(char, cx, cy);
    g.fillText(char, cx, cy);
    g.filter = 'none';

    g.globalCompositeOperation = 'destination-out';
    g.lineWidth = puffStroke * 0.96;
    g.strokeText(char, cx + dx, cy + dy);
    g.fillText(char, cx + dx, cy + dy);
    return c;
  }

  function getToyLetterSprite(char, dpr) {
    const cacheKey = `${char}@${dpr.toFixed(2)}`;
    if (toyLetterSpriteCache.has(cacheKey)) {
      return toyLetterSpriteCache.get(cacheKey);
    }

    const style = getLetterStyle(char);
    const size = Math.round(SPRITE_BASE_BOX * dpr);
    const fontSize = Math.round(SPRITE_BASE_FONT * dpr);
    const puffStroke = fontSize * 0.145;
    const cx = size * 0.47;
    const cy = size * 0.46;
    const fontSpec = `700 ${fontSize}px 'Fredoka', 'Arial Rounded MT Bold', 'Nunito', 'Plus Jakarta Sans', sans-serif`;

    const sprite = document.createElement('canvas');
    sprite.width = size;
    sprite.height = size;
    const sctx = sprite.getContext('2d');

    sctx.font = fontSpec;
    sctx.textAlign = 'center';
    sctx.textBaseline = 'middle';
    sctx.lineJoin = 'round';
    sctx.lineCap = 'round';

    // 1. Soft studio drop shadow behind deepest 3D extrusion slice
    const slices = 20;
    const maxOffX = 7.5 * dpr;
    const maxOffY = 17.5 * dpr;
    sctx.save();
    sctx.shadowColor = 'rgba(0, 32, 60, 0.24)';
    sctx.shadowBlur = 13 * dpr;
    sctx.shadowOffsetX = 3 * dpr;
    sctx.shadowOffsetY = 6 * dpr;
    sctx.lineWidth = puffStroke;
    sctx.strokeStyle = style.sideDark;
    sctx.fillStyle = style.sideDark;
    sctx.strokeText(char, cx + maxOffX, cy + maxOffY);
    sctx.fillText(char, cx + maxOffX, cy + maxOffY);
    sctx.restore();

    // 2. Smoothly shaded 3D side extrusion wall
    sctx.lineWidth = puffStroke;
    for (let s = slices; s >= 1; s--) {
      const t = (slices - s) / slices;
      const col = lerpHex(style.sideDark, style.sideLight, t);
      const ox = (s / slices) * maxOffX;
      const oy = (s / slices) * maxOffY;
      sctx.strokeStyle = col;
      sctx.fillStyle = col;
      sctx.strokeText(char, cx + ox, cy + oy);
      sctx.fillText(char, cx + ox, cy + oy);
    }

    // 3. Inflated pillowy front face on isolated canvas
    const faceCanvas = document.createElement('canvas');
    faceCanvas.width = size;
    faceCanvas.height = size;
    const fctx = faceCanvas.getContext('2d');
    fctx.font = fontSpec;
    fctx.textAlign = 'center';
    fctx.textBaseline = 'middle';
    fctx.lineJoin = 'round';
    fctx.lineCap = 'round';

    const faceGrad = fctx.createLinearGradient(cx - fontSize * 0.45, cy - fontSize * 0.55, cx + fontSize * 0.45, cy + fontSize * 0.55);
    faceGrad.addColorStop(0, style.top);
    faceGrad.addColorStop(0.52, style.mid);
    faceGrad.addColorStop(1, style.bottom);

    fctx.lineWidth = puffStroke;
    fctx.strokeStyle = faceGrad;
    fctx.fillStyle = faceGrad;
    fctx.strokeText(char, cx, cy);
    fctx.fillText(char, cx, cy);

    // 4. Pillowy dome highlight swell + crisp curved white glossy vinyl highlights
    fctx.globalCompositeOperation = 'source-atop';

    const swellGrad = fctx.createRadialGradient(cx - fontSize * 0.16, cy - fontSize * 0.18, 2 * dpr, cx, cy, fontSize * 0.65);
    swellGrad.addColorStop(0, 'rgba(255, 255, 255, 0.34)');
    swellGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.06)');
    swellGrad.addColorStop(1, 'rgba(0, 0, 0, 0.08)');
    fctx.fillStyle = swellGrad;
    fctx.fillRect(0, 0, size, size);

    // Soft top-left contour glow ribbon
    const softCrescent = createSilhouetteCrescent(size, fontSpec, char, puffStroke, 5.2 * dpr, 7.2 * dpr, '#ffffff', 1.4 * dpr);
    fctx.globalAlpha = 0.42;
    fctx.drawImage(softCrescent, 1.5 * dpr, 1.8 * dpr);

    // Crisp bright shiny specular streak along upper-left curve
    const sharpCrescent = createSilhouetteCrescent(size, fontSpec, char, puffStroke, 2.5 * dpr, 3.8 * dpr, '#ffffff', 0.3 * dpr);
    fctx.globalAlpha = 0.72;
    fctx.drawImage(sharpCrescent, 2.8 * dpr, 3.4 * dpr);

    // Subtle bottom-right cushion rim shadow
    const shadeCrescent = createSilhouetteCrescent(size, fontSpec, char, puffStroke, -3.5 * dpr, -4.5 * dpr, style.sideDark, 1.2 * dpr);
    fctx.globalAlpha = 0.24;
    fctx.drawImage(shadeCrescent, -1 * dpr, -1 * dpr);

    fctx.globalAlpha = 1;
    fctx.globalCompositeOperation = 'source-over';

    sctx.drawImage(faceCanvas, 0, 0);
    toyLetterSpriteCache.set(cacheKey, sprite);
    return sprite;
  }

  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const MAX_ON_SCREEN = 9;
  const SPAWN_INTERVAL_MS = 620;
  const editorialStage = document.getElementById('editorialStage');

  // Keep falling & floating alphabets strictly inside the left visual zone (never entering right content)
  function getLeftAlphabetBounds(dpr, margin) {
    const canvasRect = canvas.getBoundingClientRect();
    const stageRect = stage ? stage.getBoundingClientRect() : null;
    const editorialRect = editorialStage ? editorialStage.getBoundingClientRect() : null;

    let minX = margin;
    let maxX = width - margin;

    if (editorialRect && stageRect) {
      const isSideBySide = editorialRect.left > (stageRect.left + stageRect.width * 0.45);
      if (isSideBySide) {
        const editorialLeftInCanvas = (editorialRect.left - canvasRect.left) * dpr;
        const stageRightInCanvas = (stageRect.right - canvasRect.left) * dpr;
        maxX = Math.min(editorialLeftInCanvas, stageRightInCanvas + 24 * dpr) - margin - 18 * dpr;
      }
      minX = Math.max(margin, (stageRect.left - canvasRect.left) * dpr + margin + 8 * dpr);
    } else if (width > 900 * dpr) {
      maxX = width * 0.46 - margin;
    }

    if (maxX <= minX + 40 * dpr) {
      maxX = Math.min(width - margin, minX + Math.max(120 * dpr, width * 0.35));
    }

    return { minX, maxX };
  }

  // --- Real Ocean Wave Model (Multi-Harmonic Gerstner Swells) ---
  function getSeaWaveHeight(x, time, layer = 'front') {
    const t = time * 0.001;
    if (layer === 'back') {
      const s1 = Math.sin(x * 0.003 + t * 1.2) * 16;
      const s2 = Math.sin(x * 0.007 - t * 0.9) * 8;
      return s1 + s2;
    } else if (layer === 'mid') {
      const s1 = (Math.pow((Math.sin(x * 0.004 + t * 1.5 + 1.1) + 1) * 0.5, 1.6) * 2 - 1) * 20;
      const s2 = Math.sin(x * 0.009 - t * 1.1 + 0.6) * 10;
      const s3 = Math.cos(x * 0.016 + t * 1.8) * 5;
      return s1 + s2 + s3;
    } else {
      // Front prominent swell (Gerstner-style trochoidal peaks with sharp crests)
      const s1 = (Math.pow((Math.sin(x * 0.0045 + t * 1.9 + 2.1) + 1) * 0.5, 1.8) * 2 - 1) * 24;
      const s2 = Math.sin(x * 0.011 - t * 1.5 + 1.5) * 11;
      const s3 = Math.cos(x * 0.022 + t * 2.4) * 6;
      const s4 = Math.sin(x * 0.042 - t * 3.1) * 3;
      return s1 + s2 + s3 + s4;
    }
  }

  // --- Draw Real Ocean Sea Waves (With Crest Whitecaps & Foam Shimmer) ---
  function drawRealisticOceanWaves(ctx, width, height, time, layer) {
    const dpr = window.devicePixelRatio || 1;
    // Raised water level (~22% coverage) sitting cleanly below bottom cards & CTA buttons
    const baseY = height * 0.78;
    const step = 8 * dpr;

    if (layer === 'back') {
      // 1. Back Swell (Distant Soft Ocean Layer)
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width + step; x += step) {
        const rightDip = (x / width) * 18 * dpr;
        const y = baseY + rightDip - 18 * dpr + getSeaWaveHeight(x, time, 'back') * dpr * 0.75;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      const backGrad = ctx.createLinearGradient(0, baseY - 50 * dpr, 0, height);
      backGrad.addColorStop(0, 'rgba(224, 247, 250, 0.7)');
      backGrad.addColorStop(0.35, 'rgba(186, 230, 253, 0.55)');
      backGrad.addColorStop(1, 'rgba(125, 211, 252, 0.45)');
      ctx.fillStyle = backGrad;
      ctx.fill();
      ctx.restore();
    } else if (layer === 'front') {
      // 2. Mid Swell Layer (Translucent Turquoise Lagoon)
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width + step; x += step) {
        const rightDip = (x / width) * 20 * dpr;
        const y = baseY + rightDip - 8 * dpr + getSeaWaveHeight(x, time, 'mid') * dpr * 0.75;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      const midGrad = ctx.createLinearGradient(0, baseY - 35 * dpr, 0, height);
      midGrad.addColorStop(0, 'rgba(34, 211, 238, 0.38)');
      midGrad.addColorStop(0.4, 'rgba(0, 157, 196, 0.45)');
      midGrad.addColorStop(1, 'rgba(8, 145, 178, 0.55)');
      ctx.fillStyle = midGrad;
      ctx.fill();

      // 3. Front Active Swell Layer (The Main Sea Wave with Crest Foam Whitecaps)
      const frontPoints = [];
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width + step; x += step) {
        const rightDip = (x / width) * 22 * dpr;
        const y = baseY + rightDip + getSeaWaveHeight(x, time, 'front') * dpr * 0.75;
        frontPoints.push({ x, y });
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      const frontGrad = ctx.createLinearGradient(0, baseY - 25 * dpr, 0, height);
      frontGrad.addColorStop(0, 'rgba(34, 211, 238, 0.55)');
      frontGrad.addColorStop(0.3, 'rgba(0, 157, 196, 0.65)');
      frontGrad.addColorStop(0.7, 'rgba(0, 138, 175, 0.78)');
      frontGrad.addColorStop(1, 'rgba(1, 102, 130, 0.88)');
      ctx.fillStyle = frontGrad;
      ctx.fill();

      // 4. Whitecap Seafoam & Specular Highlights (Matching Reference Photo)
      for (let i = 0; i < frontPoints.length - 1; i++) {
        const pt = frontPoints[i];
        const nextPt = frontPoints[i + 1];
        const waveAmp = (baseY - pt.y) / dpr;

        // On wave crests (high peaks):
        if (waveAmp > 7) {
          const foamAlpha = Math.min(0.95, (waveAmp - 7) / 12);

          // White seafoam cap along crest
          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y);
          ctx.lineTo(nextPt.x, nextPt.y);
          ctx.strokeStyle = `rgba(255, 255, 255, ${foamAlpha * 0.94})`;
          ctx.lineWidth = (3.5 + (waveAmp - 7) * 0.35) * dpr;
          ctx.lineCap = 'round';
          ctx.stroke();

          // Delicate sparkling spray foam glints on highest peaks
          if (waveAmp > 14 && (i % 3 === 0)) {
            ctx.beginPath();
            ctx.arc(pt.x, pt.y - 1.5 * dpr, 2.5 * dpr, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${foamAlpha})`;
            ctx.shadowColor = '#ffffff';
            ctx.shadowBlur = 8 * dpr;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }

      // 5. Multi-depth Caustic Rays & Water Texture across 35% depth
      ctx.beginPath();
      for (let cx = 15 * dpr; cx < width; cx += 40 * dpr) {
        const waveY = baseY + getSeaWaveHeight(cx, time, 'front') * dpr;
        for (let depthOffset of [30, 75, 135]) {
          const cy = waveY + (depthOffset + Math.sin(cx * 0.04 + time * 0.0025 + depthOffset) * 14) * dpr;
          if (cy < height - 10 * dpr) {
            ctx.moveTo(cx - 15 * dpr, cy);
            ctx.lineTo(cx + 15 * dpr, cy + 5 * dpr);
          }
        }
      }
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1.6 * dpr;
      ctx.stroke();

      ctx.restore();
    }
  }

  // --- Real Ocean Water Splash Droplets ---
  class OceanSplashDroplet {
    constructor(x, y, vx, vy, color, size) {
      const dpr = window.devicePixelRatio || 1;
      this.x = x;
      this.y = y;
      this.vx = vx;
      this.vy = vy;
      this.gravity = 0.38 * dpr;
      this.radius = (size || (Math.random() * 4 + 2)) * dpr;
      this.alpha = 1;
      this.color = color || '#ffffff';
      this.decay = Math.random() * 0.02 + 0.025;
    }

    update() {
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.alpha -= this.decay;
    }

    draw() {
      if (this.alpha <= 0) return;
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowColor = 'rgba(56, 189, 248, 0.45)';
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.restore();
    }
  }

  // --- Water Impact Concentric Rings ---
  class OceanWaveRipple {
    constructor(x, y, intensity) {
      const dpr = window.devicePixelRatio || 1;
      this.x = x;
      this.y = y;
      this.rX = (6 + intensity * 4) * dpr;
      this.rY = (2.5 + intensity * 1.5) * dpr;
      this.alpha = 0.85;
      this.speed = (2.2 + intensity * 1.2) * dpr;
      this.lineWidth = (2.5 + intensity * 0.5) * dpr;
    }

    update() {
      this.rX += this.speed;
      this.rY += this.speed * 0.32;
      this.alpha -= 0.022;
    }

    draw() {
      if (this.alpha <= 0) return;
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.beginPath();
      ctx.ellipse(this.x, this.y, this.rX, this.rY, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = this.lineWidth;
      ctx.shadowColor = 'rgba(34, 211, 238, 0.6)';
      ctx.shadowBlur = 6;
      ctx.stroke();
      ctx.restore();
    }
  }

  const splashes = [];
  const ripples = [];

  function triggerWaterSplash(x, y, speed) {
    const dpr = window.devicePixelRatio || 1;
    const intensity = Math.min(2.2, Math.max(1, speed / (3.2 * dpr)));
    const count = Math.floor(20 * intensity);

    const waterColors = [
      'rgba(224, 247, 250, 0.92)',
      'rgba(186, 230, 253, 0.9)',
      'rgba(125, 211, 252, 0.88)',
      'rgba(56, 189, 248, 0.85)',
      'rgba(34, 211, 238, 0.85)',
      'rgba(0, 157, 196, 0.82)'
    ];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI / 6) + Math.random() * (2 * Math.PI / 3);
      const vel = (Math.random() * 5.2 + 2.8) * intensity * dpr;
      const vx = Math.cos(angle) * (Math.random() > 0.5 ? 1 : -1) * (vel * 0.65);
      const vy = -Math.sin(angle) * vel;
      const col = waterColors[Math.floor(Math.random() * waterColors.length)];
      splashes.push(new OceanSplashDroplet(
        x + (Math.random() - 0.5) * 35 * dpr,
        y - 4 * dpr,
        vx, vy, col, Math.random() * 3.5 + 1.8
      ));
    }

    ripples.push(new OceanWaveRipple(x, y, intensity));
    ripples.push(new OceanWaveRipple(x, y, intensity * 0.65));
  }

  // --- Ambient Floating Ocean Micro-Bubbles ---
  class AmbientBubble {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      const dpr = window.devicePixelRatio || 1;
      const waterPalette = [
        'rgba(0, 157, 196, ',
        'rgba(14, 165, 233, ',
        'rgba(34, 211, 238, ',
        'rgba(56, 189, 248, '
      ];
      this.x = Math.random() * (width || 800);
      this.y = initial ? Math.random() * (height || 600) : (height || 600) + 15 * dpr;
      this.radius = (Math.random() * 3 + 1.8) * dpr;
      this.speed = (Math.random() * 0.45 + 0.25) * dpr;
      this.driftPhase = Math.random() * Math.PI * 2;
      this.driftSpeed = Math.random() * 0.02 + 0.01;
      this.driftAmp = (Math.random() * 1.5 + 0.8) * dpr;
      this.alpha = Math.random() * 0.35 + 0.18;
      this.color = waterPalette[Math.floor(Math.random() * waterPalette.length)];
    }

    update() {
      this.driftPhase += this.driftSpeed;
      this.x += Math.sin(this.driftPhase) * this.driftAmp * 0.35;
      this.y -= this.speed;

      if (this.y < -20) {
        this.reset(false);
      }
    }

    draw() {
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.alpha + ')';
      ctx.fill();

      // Soft reflection glint
      ctx.beginPath();
      ctx.arc(this.x - this.radius * 0.3, this.y - this.radius * 0.3, this.radius * 0.35, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha * 1.2})`;
      ctx.fill();
      ctx.restore();
    }
  }

  const ambientBubbles = [];
  for (let b = 0; b < 28; b++) {
    ambientBubbles.push(new AmbientBubble());
  }

  // --- 3D Clay Alphabet with Real Ocean Buoyancy ---
  class ClayAlphabet {
    constructor(charData, x, y) {
      this.dpr = window.devicePixelRatio || 1;
      this.char = charData.char;
      this.frontColor = charData.front;
      this.depthColor = charData.depth;
      this.highlightColor = charData.highlight;

      this.x = x;
      this.y = y;
      this.vx = (Math.random() - 0.5) * 1.1 * this.dpr;
      this.vy = (Math.random() * 1.5 + 2.4) * this.dpr;

      this.gravity = 0.62 * this.dpr;
      this.bounce = 0.55;
      this.friction = 0.985;

      this.fontSize = (Math.random() * 22 + 92) * this.dpr;
      this.extrusion = 18 * this.dpr;
      this.radius = this.fontSize * 0.42;

      this.rotation = (Math.random() - 0.5) * 0.35;
      this.rotSpeed = (Math.random() - 0.5) * 0.025;

      this.scaleX = 1;
      this.scaleY = 1;
      this.isDragging = false;
      this.dragOffsetX = 0;
      this.dragOffsetY = 0;
      this.idlePhase = Math.random() * Math.PI * 2;
      this.lastTick = 0;

      // Lifecycle
      this.state = 'falling';
      this.floatStartTime = 0;
      this.fadeAlpha = 1;
      this.dead = false;
      this.hasLanded = false;
      this.inWater = false;
      this.entryScale = 1.15;
    }

    update(now, allLetters) {
      const rawDt = this.lastTick ? (now - this.lastTick) / 16.667 : 1;
      const dt = Math.min(2.0, Math.max(0.35, rawDt));
      this.lastTick = now;

      this.idlePhase += 0.028 * dt;
      this.scaleX += (1 - this.scaleX) * 0.12;
      this.scaleY += (1 - this.scaleY) * 0.12;
      this.entryScale += (1 - this.entryScale) * 0.06;

      if (this.isDragging) {
        this.state = 'falling';
        this.fadeAlpha = 1;
        this.hasLanded = false;
        this.inWater = false;
        return;
      }

      // Natural Gravity & Air physics
      this.vy += this.gravity * dt;
      this.vx *= Math.pow(this.friction, dt);
      this.vy *= Math.pow(0.997, dt);

      this.x += this.vx * dt;
      this.y += this.vy * dt;

      this.rotation += this.rotSpeed * dt;
      this.rotSpeed *= Math.pow(0.992, dt);

      const bounds = getLeftAlphabetBounds(this.dpr, this.radius);

      // Repulsion between floating letters (kept strictly inside left zone bounds)
      if (allLetters) {
        for (let j = 0; j < allLetters.length; j++) {
          const other = allLetters[j];
          if (other === this || other.dead) continue;
          const dx = this.x - other.x;
          const dy = this.y - other.y;
          const dist = Math.hypot(dx, dy);
          const minDist = (this.radius + other.radius) * 1.15;
          if (dist < minDist && dist > 0.1) {
            const overlap = (minDist - dist) * 0.5;
            const nx = dx / dist;
            this.x += nx * overlap * 0.22;
            this.vx += nx * 0.28 * this.dpr;
            other.x -= nx * overlap * 0.22;
            other.vx -= nx * 0.28 * this.dpr;
          }
        }
      }

      // Ocean Water Surface Collision & Archimedes Buoyancy (Synchronized with realistic waves)
      const rightDip = (this.x / width) * 22 * this.dpr;
      const baseY = height * 0.78 + rightDip;
      const waterY = baseY + getSeaWaveHeight(this.x, now, 'front') * this.dpr * 0.75;
      const bottomY = this.y + this.radius * 0.45;

      if (bottomY >= waterY) {
        this.inWater = true;

        // Splash trigger on entry
        if (!this.hasLanded) {
          this.hasLanded = true;
          this.state = 'floating';
          this.floatStartTime = now;
          const impactSpeed = Math.abs(this.vy);
          if (impactSpeed > 1.2 * this.dpr) {
            triggerWaterSplash(this.x, waterY, impactSpeed, this.frontColor);
            this.scaleX = 1 + Math.min(0.35, impactSpeed * 0.025);
            this.scaleY = Math.max(0.7, 1 - Math.min(0.3, impactSpeed * 0.022));
          }
        }

        // Archimedes Buoyancy Force
        const submerged = bottomY - waterY;
        const buoyantForce = Math.min(submerged * 0.19, 4.8 * this.dpr) * dt;
        this.vy -= buoyantForce;

        // Water resistance damping
        this.vy *= Math.pow(0.84, dt);
        this.vx *= Math.pow(0.93, dt);
        this.rotSpeed *= Math.pow(0.85, dt);

        // Gentle in-place ocean sway (no rightward drift into editorial content)
        this.vx += Math.sin(now * 0.002 + this.idlePhase) * 0.03 * this.dpr * dt;

        // Micro ripples while floating
        if (Math.random() < 0.04) {
          ripples.push(new OceanWaveRipple(this.x, waterY, 0.35));
        }
      } else {
        this.inWater = false;
        if (this.hasLanded && this.vy < -1.8 * this.dpr) {
          this.hasLanded = false; // Player flung it into the air!
        }
      }

      // Left Zone Wall Boundary (Never let alphabets cross onto the right editorial content)
      if (this.x < bounds.minX) {
        this.x = bounds.minX;
        this.vx = Math.abs(this.vx) * 0.45;
      } else if (this.x > bounds.maxX) {
        this.x = bounds.maxX;
        this.vx = -Math.abs(this.vx) * 0.5 - 0.15 * this.dpr;
      }

      // Lifecycle transitions
      if (this.state === 'floating' && (now - this.floatStartTime) > 2800) {
        this.state = 'fading';
      }

      if (this.state === 'fading') {
        this.fadeAlpha -= (16.67 * dt / 750);
        if (this.fadeAlpha <= 0) {
          this.fadeAlpha = 0;
          this.dead = true;
        }
      }
    }

    draw() {
      if (this.dead) return;

      const sprite = getToyLetterSprite(this.char, this.dpr);
      const scaleToFont = this.fontSize / (SPRITE_BASE_FONT * this.dpr);
      const drawW = sprite.width * scaleToFont;
      const drawH = sprite.height * scaleToFont;

      ctx.save();
      ctx.globalAlpha = Math.max(0, this.fadeAlpha);
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      const sc = this.entryScale;
      ctx.scale(this.scaleX * sc, this.scaleY * sc);
      ctx.drawImage(sprite, -drawW * 0.47, -drawH * 0.46, drawW, drawH);
      ctx.restore();
    }
  }

  // --- Letter Pool & Spawning ---
  const lettersPool = [];
  let nextCharIdx = 0;
  let lastSpawnTime = 0;

  function getNextChar() {
    const char = ALPHABET[nextCharIdx % 26];
    nextCharIdx++;
    return char;
  }

  function spawnLetter(now) {
    const activeCount = lettersPool.filter(l => !l.dead).length;
    if (activeCount >= MAX_ON_SCREEN) return;

    const char = getNextChar();
    const color = getLetterStyle(char);

    const charData = {
      char: char,
      front: color.front,
      depth: color.depth,
      highlight: color.highlight,
    };

    const dpr = window.devicePixelRatio || 1;
    const stageRect = stage ? stage.getBoundingClientRect() : null;
    const canvasRect = canvas.getBoundingClientRect();
    const bounds = getLeftAlphabetBounds(dpr, 56 * dpr);

    let x, y;
    const span = Math.max(40 * dpr, bounds.maxX - bounds.minX);
    x = bounds.minX + Math.random() * span;
    if (stageRect) {
      y = (stageRect.top - canvasRect.top + 10 + Math.random() * 35) * dpr;
    } else {
      y = (60 + Math.random() * 25) * dpr;
    }

    lettersPool.push(new ClayAlphabet(charData, x, y));
  }

  // Initial batch — 3 letters
  function spawnInitialBatch() {
    const dpr = window.devicePixelRatio || 1;
    const stageRect = stage ? stage.getBoundingClientRect() : null;
    const canvasRect = canvas.getBoundingClientRect();
    const bounds = getLeftAlphabetBounds(dpr, 56 * dpr);
    const span = Math.max(40 * dpr, bounds.maxX - bounds.minX);
    const laneFractions = [0.18, 0.5, 0.82];

    for (let i = 0; i < 3; i++) {
      const char = getNextChar();
      const color = getLetterStyle(char);

      const charData = {
        char: char,
        front: color.front,
        depth: color.depth,
        highlight: color.highlight,
      };

      const x = bounds.minX + span * laneFractions[i];
      const y = stageRect
        ? (stageRect.top - canvasRect.top - (i * 75) + 30) * dpr
        : (70 - i * 70) * dpr;

      lettersPool.push(new ClayAlphabet(charData, x, y));
    }
  }

  spawnInitialBatch();

  // --- Interactive Drag & Throw into Ocean ---
  let draggedLetter = null;
  let lastX = 0;
  let lastY = 0;
  let tossVx = 0;
  let tossVy = 0;

  window.addEventListener('mousedown', (e) => {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const clickX = (e.clientX - rect.left) * dpr;
    const clickY = (e.clientY - rect.top) * dpr;

    for (let i = lettersPool.length - 1; i >= 0; i--) {
      const letter = lettersPool[i];
      if (letter.dead) continue;
      const dist = Math.hypot(clickX - letter.x, clickY - letter.y);

      if (dist < letter.radius * 1.45) {
        draggedLetter = letter;
        draggedLetter.isDragging = true;
        draggedLetter.hasLanded = false; // Allow re-splashing when thrown!
        draggedLetter.dragOffsetX = letter.x - clickX;
        draggedLetter.dragOffsetY = letter.y - clickY;

        lastX = clickX;
        lastY = clickY;
        tossVx = 0;
        tossVy = 0;

        lettersPool.splice(i, 1);
        lettersPool.push(draggedLetter);
        break;
      }
    }
  });

  window.addEventListener('mousemove', (e) => {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const curX = (e.clientX - rect.left) * dpr;
    const curY = (e.clientY - rect.top) * dpr;

    if (!draggedLetter) {
      let isOver = false;
      for (let i = 0; i < lettersPool.length; i++) {
        const letter = lettersPool[i];
        if (!letter.dead && Math.hypot(curX - letter.x, curY - letter.y) < letter.radius * 1.3) {
          isOver = true;
          break;
        }
      }
      if (viewportCanvas) {
        viewportCanvas.style.cursor = isOver ? 'grab' : '';
      }
      return;
    }

    tossVx = (curX - lastX) * 0.95;
    tossVy = (curY - lastY) * 0.95;

    draggedLetter.x = curX + draggedLetter.dragOffsetX;
    draggedLetter.y = curY + draggedLetter.dragOffsetY;

    lastX = curX;
    lastY = curY;
    if (viewportCanvas) viewportCanvas.style.cursor = 'grabbing';
  });

  window.addEventListener('mouseup', () => {
    if (draggedLetter) {
      draggedLetter.isDragging = false;
      draggedLetter.vx = tossVx * 1.25;
      draggedLetter.vy = tossVy * 1.25;
      draggedLetter.rotSpeed = tossVx * 0.015;
      draggedLetter = null;
      if (viewportCanvas) viewportCanvas.style.cursor = '';
    }
  });

  // --- Animation Loop ---
  let isCanvasActive = true;
  let isSplashBlockingCanvas = !!document.getElementById('seaSplashScreen');
  let canvasFrameId = null;

  function animate(timestamp) {
    if (!isCanvasActive || isSplashBlockingCanvas) {
      canvasFrameId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    // 1. Ambient Ocean Micro-Bubbles
    for (let b = 0; b < ambientBubbles.length; b++) {
      ambientBubbles[b].update();
      ambientBubbles[b].draw();
    }

    // 2. Draw Back Ocean Swell (Distant Horizon Sea Layer)
    drawRealisticOceanWaves(ctx, width, height, timestamp, 'back');

    // 3. Update & Draw Water Surface Ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.update();
      r.draw();
      if (r.alpha <= 0) ripples.splice(i, 1);
    }

    // 4. Update & Draw 3D Clay Alphabet Letters
    for (let i = lettersPool.length - 1; i >= 0; i--) {
      const letter = lettersPool[i];
      letter.update(timestamp, lettersPool);
      letter.draw();
      if (letter.dead && !letter.isDragging) {
        lettersPool.splice(i, 1);
      }
    }

    // 5. Draw Mid & Front Ocean Wave Swell (With Crest Whitecaps & Foam Shimmer)
    // This renders over the submerged part of the floating letters, naturally dipping them in the ocean!
    drawRealisticOceanWaves(ctx, width, height, timestamp, 'front');

    // 6. Update & Draw Water Spray Splashes
    for (let i = splashes.length - 1; i >= 0; i--) {
      const s = splashes[i];
      s.update();
      s.draw();
      if (s.alpha <= 0) splashes.splice(i, 1);
    }

    // Spawn new letters
    if (timestamp - lastSpawnTime > SPAWN_INTERVAL_MS) {
      spawnLetter(timestamp);
      lastSpawnTime = timestamp;
    }

    canvasFrameId = requestAnimationFrame(animate);
  }

  // Canvas Intersection Observer — pause physics canvas when user scrolls down to save 100% CPU/GPU
  if ('IntersectionObserver' in window && viewportCanvas) {
    const canvasObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        isCanvasActive = entry.isIntersecting;
        if (isCanvasActive && !isSplashBlockingCanvas) {
          if (!canvasFrameId) {
            canvasFrameId = requestAnimationFrame(animate);
          }
        } else {
          if (canvasFrameId) {
            cancelAnimationFrame(canvasFrameId);
            canvasFrameId = null;
          }
        }
      });
    }, { threshold: 0.05 });
    canvasObserver.observe(viewportCanvas);
  }

  window.__seaResumeHeroCanvas = () => {
    isSplashBlockingCanvas = false;
    if (isCanvasActive && !canvasFrameId) {
      canvasFrameId = requestAnimationFrame(animate);
    }
  };

  if (!isSplashBlockingCanvas) {
    canvasFrameId = requestAnimationFrame(animate);
  }

// --- 4. Sticky Frosted Header & Scroll Controller (Zero Jank / 120 FPS Native) ---
  const studioNav = document.getElementById('studioNav');
  const navScrollProgress = document.getElementById('navScrollProgress');
  const navLinkHome = document.getElementById('navLinkHome');
  const navLinkCourses = document.getElementById('navLinkCourses');
  const navLinkBlogs = document.getElementById('navLinkBlogs');
  const navLinkImpacts = document.getElementById('navLinkImpacts');
  const navLinkAbout = document.getElementById('navLinkAbout');
  const coursesSection = document.getElementById('coursesSection');
  const impactSection = document.getElementById('impactSection');
  const learnSection = document.getElementById('learnSection');
  const aboutSection = document.getElementById('aboutSection');
  const coursesHeaderBlock = document.getElementById('coursesHeaderBlock');
  const coursesGrid = document.getElementById('coursesGrid') || document.querySelector('.courses-grid-seven') || document.querySelector('.courses-grid');
  const coursesGridDuo = document.querySelector('.courses-grid-duo');
  const learnCardsTrack = document.getElementById('learnCardsTrack');
  const orbLeft = document.getElementById('orbLeft');
  const orbRight = document.getElementById('orbRight');

  const navLinksArray = [navLinkHome, navLinkCourses, navLinkBlogs, navLinkImpacts, navLinkAbout].filter(Boolean);

  function setActiveNavLink(activeLink) {
    navLinksArray.forEach(link => {
      if (link === activeLink) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  function handleScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

    // A. Dynamic Scroll Depth Indicator in Navbar
    if (navScrollProgress) {
      navScrollProgress.style.width = `${scrollPercent}%`;
    }

    // B. Sticky Frosted Capsule Docking & Morph
    if (studioNav) {
      if (scrollY > 30) {
        studioNav.classList.add('scrolled');
      } else {
        studioNav.classList.remove('scrolled');
      }
    }

    // C. Active Section Indicator Spy for 5 Sections
    const aboutTop = aboutSection ? aboutSection.offsetTop - 280 : Infinity;
    const blogsTop = learnSection ? learnSection.offsetTop - 280 : Infinity;
    const impactsTop = impactSection ? impactSection.offsetTop - 280 : Infinity;
    const coursesTop = coursesSection ? coursesSection.offsetTop - 280 : 800;

    if (scrollY >= aboutTop) {
      setActiveNavLink(navLinkAbout);
    } else if (scrollY >= blogsTop) {
      setActiveNavLink(navLinkBlogs);
    } else if (scrollY >= impactsTop) {
      setActiveNavLink(navLinkImpacts);
    } else if (scrollY >= coursesTop) {
      setActiveNavLink(navLinkCourses);
    } else {
      setActiveNavLink(navLinkHome);
    }

    // D. Lightweight Parallax for Ambient Ocean Blue Orbs
    if (orbLeft && coursesSection) {
      const offset = (scrollY - coursesSection.offsetTop) * 0.06;
      orbLeft.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    }
    if (orbRight && coursesSection) {
      const offset = (scrollY - coursesSection.offsetTop) * -0.05;
      orbRight.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    }
  }

  // --- Butter-Smooth 120FPS Scroll Listener ---
  let isScrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!isScrollTicking) {
      window.requestAnimationFrame(() => {
        handleScroll();
        isScrollTicking = false;
      });
      isScrollTicking = true;
    }
  }, { passive: true });

  handleScroll();

  // --- 5. GPU-Driven Scroll Entrances for All Sections (Re-triggers smoothly from Top or Bottom) ---
  if ('IntersectionObserver' in window) {
    // All Section Headers Observer — triggers smoothly when scrolling DOWN or UP into sections
    const headerObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        } else {
          entry.target.classList.remove('revealed');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    const allHeaders = [
      coursesHeaderBlock,
      document.querySelector('.impacts-header-block'),
      document.querySelector('.learn-header-center'),
      ...document.querySelectorAll('.about-header-block'),
      document.querySelector('.contact-title-wrap')
    ].filter(Boolean);

    allHeaders.forEach(el => headerObserver.observe(el));

    // Courses Grid (Row 1 Fan-Out) Observer
    if (coursesGrid) {
      const gridObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            coursesGrid.classList.add('fanned-out');
          } else {
            coursesGrid.classList.remove('fanned-out');
          }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
      gridObserver.observe(coursesGrid);
    }

    // Courses Grid Duo (Row 2 Fan-Out) Observer
    if (coursesGridDuo) {
      const duoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            coursesGridDuo.classList.add('fanned-out');
          } else {
            coursesGridDuo.classList.remove('fanned-out');
          }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
      duoObserver.observe(coursesGridDuo);
    }

    // Learn With Us (Section 3) Observer
    if (learnSection) {
      const learnObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            learnSection.classList.add('revealed');
            if (learnCardsTrack) learnCardsTrack.classList.add('fanned-out');
          } else {
            learnSection.classList.remove('revealed');
            if (learnCardsTrack) learnCardsTrack.classList.remove('fanned-out');
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
      learnObserver.observe(learnSection);
    }

    // Studio Footer Cinematic Wave Surge Observer
    const studioFooter = document.getElementById('studioFooter');
    if (studioFooter) {
      const footerObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            studioFooter.classList.add('wave-surged');
          } else {
            studioFooter.classList.remove('wave-surged');
          }
        });
      }, { threshold: 0.1 });
      footerObserver.observe(studioFooter);
    }
  } else {
    // Fallback if IntersectionObserver not supported
    document.querySelectorAll('.courses-header-block, .impacts-header-block, .learn-header-center, .about-header-block, .contact-title-wrap').forEach(el => el.classList.add('revealed'));
    if (coursesGrid) coursesGrid.classList.add('fanned-out');
    if (coursesGridDuo) coursesGridDuo.classList.add('fanned-out');
    if (learnSection) learnSection.classList.add('revealed');
    if (learnCardsTrack) learnCardsTrack.classList.add('fanned-out');
    const studioFooterFallback = document.getElementById('studioFooter');
    if (studioFooterFallback) studioFooterFallback.classList.add('wave-surged');
  }

  // --- About Showcase Segmented Pill Switcher (with Scroll-Driven Morph) ---
  const btnAboutAtelier = document.getElementById('btnAboutAtelier');
  const btnAboutTrainer = document.getElementById('btnAboutTrainer');
  const panelAboutAtelier = document.getElementById('panelAboutAtelier');
  const panelAboutTrainer = document.getElementById('panelAboutTrainer');

  function switchAboutTab(tabName) {
    if (tabName === 'trainer') {
      if (btnAboutTrainer) {
        btnAboutTrainer.classList.add('active');
        btnAboutTrainer.setAttribute('aria-selected', 'true');
      }
      if (btnAboutAtelier) {
        btnAboutAtelier.classList.remove('active');
        btnAboutAtelier.setAttribute('aria-selected', 'false');
      }
      if (panelAboutTrainer) {
        panelAboutTrainer.classList.add('active');
        const hb = panelAboutTrainer.querySelector('.about-header-block');
        if (hb) hb.classList.add('revealed');
      }
      if (panelAboutAtelier) panelAboutAtelier.classList.remove('active');
    } else {
      if (btnAboutAtelier) {
        btnAboutAtelier.classList.add('active');
        btnAboutAtelier.setAttribute('aria-selected', 'true');
      }
      if (btnAboutTrainer) {
        btnAboutTrainer.classList.remove('active');
        btnAboutTrainer.setAttribute('aria-selected', 'false');
      }
      if (panelAboutAtelier) {
        panelAboutAtelier.classList.add('active');
        const hb = panelAboutAtelier.querySelector('.about-header-block');
        if (hb) hb.classList.add('revealed');
      }
      if (panelAboutTrainer) panelAboutTrainer.classList.remove('active');
    }
  }

  // About Showcase Segmented Pill Switcher (Click-Driven, Natural Page Scroll)
  if (btnAboutAtelier) {
    btnAboutAtelier.addEventListener('click', () => {
      switchAboutTab('atelier');
    });
  }
  if (btnAboutTrainer) {
    btnAboutTrainer.addEventListener('click', () => {
      switchAboutTab('trainer');
    });
  }

  // Handle hash changes (e.g. clicking #aboutTrainerSection link in footer)
  function checkAboutHash() {
    if (window.location.hash === '#aboutTrainerSection') {
      switchAboutTab('trainer');
    } else if (window.location.hash === '#aboutSection') {
      switchAboutTab('atelier');
    }
  }
  window.addEventListener('hashchange', checkAboutHash);
  checkAboutHash();

  document.querySelectorAll('a[href="#aboutTrainerSection"]').forEach(link => {
    link.addEventListener('click', () => {
      switchAboutTab('trainer');
    });
  });
  document.querySelectorAll('a[href="#aboutSection"]').forEach(link => {
    link.addEventListener('click', () => {
      switchAboutTab('atelier');
    });
  });

  // --- 6. Interactive Card 3D Magnetic Tilt & Spotlight (Apple / Stripe style) ---
  const allInteractiveCards = document.querySelectorAll('.course-card');
  allInteractiveCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Spotlight coordinates for radial gradient glow
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      // 3D Tilt calculation (subtle luxury angle, max 4.5 degrees)
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4.5;
      const rotateY = ((x - centerX) / centerX) * 4.5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-8px) scale(1.018)`;
    });

    card.addEventListener('mouseleave', () => {
      // Revert inline transform cleanly so CSS fanned-out state seamlessly resumes
      card.style.transform = '';
    });
  });

  // ==========================================================================
  // SECTION 3: LEARN WITH US (EDITORIAL BLOGS & MASTERCLASSES)
  // ==========================================================================
    const articlesData = {
    realLife: {
      kicker: 'S.E.A EDITORIAL • BLOG 2',
      title: 'Learning Beyond the Classroom: How Real-Life Experiences Make English Meaningful',
      meta: '7 Min Read • Sea Global Academy • Pallavaram',
      content: `
        <p class="reader-lead-intro">What if learning English didn't always mean sitting inside a classroom, reading textbooks or memorising vocabulary?</p>
        <p>What if children could explore their surroundings, observe nature, discover new things and learn English through the world around them?</p>
        <p>At <strong>Sea Global Academy</strong>, we believe that meaningful learning happens not only through lessons but also through real-life experiences. By connecting language learning with everyday activities and exploration, we aim to make English more engaging, practical and enjoyable for young learners.</p>

        <h4>Learning Is More Than Textbooks</h4>
        <p>Children naturally learn by observing, exploring, asking questions and interacting with their surroundings.</p>
        <p>Instead of limiting learning to books and worksheets, real-world experiences can help children understand how language is used in everyday situations.</p>
        <p>When children see something interesting, describe what they observe or share their experiences with others, they get opportunities to develop their vocabulary, speaking and communication skills. This makes learning more natural and memorable.</p>

        <div class="reader-article-img-wrap">
          <img src="blog-garden-bed.jpg" alt="The Farm Behind Sea Global Academy" class="reader-article-img">
          <span class="reader-img-caption">The farm located behind Sea Global Academy — an outdoor learning sanctuary connecting language with nature.</span>
        </div>

        <h4>A Unique Learning Experience: The Farm Behind Our Academy</h4>
        <p>One of the special features of <strong>Sea Global Academy</strong> is the farm located behind the academy.</p>
        <p>It offers an opportunity to connect learning with the natural environment. Children can experience a setting beyond the traditional classroom and discover how everyday surroundings can become part of their learning journey.</p>
        <p>A farm provides many opportunities to explore words and ideas related to:</p>
        <ul>
          <li>Plants, trees and flowers</li>
          <li>Fruits and vegetables</li>
          <li>Animals and nature</li>
          <li>Colours, shapes and sizes</li>
          <li>Weather and the environment</li>
          <li>Everyday activities and observations</li>
        </ul>
        <p>For example, when children observe a plant, they can learn how to describe its colour, size and appearance. When they explore their surroundings, they can discover new words and practise expressing what they see.</p>
        <p>In this way, the environment becomes an additional learning space.</p>

        <h4>Connecting English with Everyday Life</h4>
        <p>Learning a language becomes more meaningful when children understand how to use it outside their lessons.</p>
        <p>At <strong>Sea Global Academy</strong>, the idea of practical learning encourages children to connect English with real situations.</p>
        <p>Rather than simply memorising a word, learners can understand its meaning through observation and experience.</p>
        <p>For example:</p>
        <ul>
          <li><strong>Observing nature</strong> can introduce new vocabulary.</li>
          <li><strong>Exploring different objects</strong> can encourage descriptive language.</li>
          <li><strong>Asking questions</strong> can develop communication skills.</li>
          <li><strong>Sharing observations</strong> can improve sentence formation.</li>
          <li><strong>Talking about experiences</strong> can encourage confident expression.</li>
        </ul>
        <p>These simple connections help children see English as a language they can use in everyday life.</p>

        <h4>Encouraging Curiosity and Creativity</h4>
        <p>Every child is naturally curious. They enjoy discovering new things, asking questions and sharing their thoughts.</p>
        <p>A learning environment that encourages exploration can help children become more interested and involved in the learning process.</p>
        <p>Through real-world experiences, children can develop:</p>
        <ul>
          <li><strong>Observation:</strong> Learning to notice details in their surroundings.</li>
          <li><strong>Vocabulary:</strong> Discovering new words through practical experiences.</li>
          <li><strong>Communication:</strong> Expressing thoughts, ideas and observations.</li>
          <li><strong>Creativity:</strong> Developing imagination through exploration and storytelling.</li>
          <li><strong>Confidence:</strong> Becoming more comfortable sharing their ideas.</li>
        </ul>
        <p>These skills contribute to a child's overall learning and communication development.</p>

        <h4>Why Real-Life Learning Matters for Children</h4>
        <p>Children often remember experiences more easily when they can connect them with something they have personally seen or done.</p>
        <p>Real-life learning can help make lessons:</p>
        <ul>
          <li>More engaging and interactive.</li>
          <li>Easier to understand and remember.</li>
          <li>Connected to everyday situations.</li>
          <li>Encouraging for curious young minds.</li>
          <li>Supportive of communication and confidence.</li>
        </ul>
        <p>It also helps children understand that learning does not stop when a classroom lesson ends. There are opportunities to discover something new all around them.</p>

        <h4>A Learning Environment That Inspires Discovery</h4>
        <p>At <strong>Sea Global Academy</strong>, we believe that every learning experience can open the door to something new.</p>
        <p>By bringing together language learning, exploration and practical experiences, we aim to create an environment where children can enjoy discovering English in meaningful ways.</p>
        <p>Our approach focuses on encouraging learners to observe, think, communicate and express themselves with growing confidence.</p>
        <p>Because learning a language should not just be about knowing the right words. It should also be about knowing how to use them.</p>

        <div class="reader-takeaway-box">
          <strong>The S.E.A Learning Philosophy</strong>
          <span style="font-size: 1.18rem; font-weight: 700; color: #007d9c; display: block; margin: 0.35rem 0 0.5rem; letter-spacing: 0.02em;">Explore. Experience. Express.</span>
          <span>A flower in the garden, a tree in the farm or a simple conversation can become an opportunity to discover a new word, ask a question or express an idea. At Sea Global Academy, the world around us becomes part of the learning journey.</span>
        </div>

        <div class="reader-author-signoff">
          <strong>Sea Global Academy</strong>
          <span>Speak English. Build Confidence. Shape Your Future.</span>
        </div>
      `
    },
    blog: {
      kicker: 'S.E.A EDITORIAL • BLOG 2',
      title: 'Learning Beyond the Classroom: How Real-Life Experiences Make English Meaningful',
      meta: '7 Min Read • Sea Global Academy • Pallavaram',
      content: `
        <p class="reader-lead-intro">What if learning English didn't always mean sitting inside a classroom, reading textbooks or memorising vocabulary?</p>
        <p>What if children could explore their surroundings, observe nature, discover new things and learn English through the world around them?</p>
        <p>At <strong>Sea Global Academy</strong>, we believe that meaningful learning happens not only through lessons but also through real-life experiences. By connecting language learning with everyday activities and exploration, we aim to make English more engaging, practical and enjoyable for young learners.</p>

        <h4>Learning Is More Than Textbooks</h4>
        <p>Children naturally learn by observing, exploring, asking questions and interacting with their surroundings.</p>
        <p>Instead of limiting learning to books and worksheets, real-world experiences can help children understand how language is used in everyday situations.</p>
        <p>When children see something interesting, describe what they observe or share their experiences with others, they get opportunities to develop their vocabulary, speaking and communication skills. This makes learning more natural and memorable.</p>

        <div class="reader-article-img-wrap">
          <img src="blog-garden-bed.jpg" alt="The Farm Behind Sea Global Academy" class="reader-article-img">
          <span class="reader-img-caption">The farm located behind Sea Global Academy — an outdoor learning sanctuary connecting language with nature.</span>
        </div>

        <h4>A Unique Learning Experience: The Farm Behind Our Academy</h4>
        <p>One of the special features of <strong>Sea Global Academy</strong> is the farm located behind the academy.</p>
        <p>It offers an opportunity to connect learning with the natural environment. Children can experience a setting beyond the traditional classroom and discover how everyday surroundings can become part of their learning journey.</p>
        <p>A farm provides many opportunities to explore words and ideas related to:</p>
        <ul>
          <li>Plants, trees and flowers</li>
          <li>Fruits and vegetables</li>
          <li>Animals and nature</li>
          <li>Colours, shapes and sizes</li>
          <li>Weather and the environment</li>
          <li>Everyday activities and observations</li>
        </ul>
        <p>For example, when children observe a plant, they can learn how to describe its colour, size and appearance. When they explore their surroundings, they can discover new words and practise expressing what they see.</p>
        <p>In this way, the environment becomes an additional learning space.</p>

        <h4>Connecting English with Everyday Life</h4>
        <p>Learning a language becomes more meaningful when children understand how to use it outside their lessons.</p>
        <p>At <strong>Sea Global Academy</strong>, the idea of practical learning encourages children to connect English with real situations.</p>
        <p>Rather than simply memorising a word, learners can understand its meaning through observation and experience.</p>
        <p>For example:</p>
        <ul>
          <li><strong>Observing nature</strong> can introduce new vocabulary.</li>
          <li><strong>Exploring different objects</strong> can encourage descriptive language.</li>
          <li><strong>Asking questions</strong> can develop communication skills.</li>
          <li><strong>Sharing observations</strong> can improve sentence formation.</li>
          <li><strong>Talking about experiences</strong> can encourage confident expression.</li>
        </ul>
        <p>These simple connections help children see English as a language they can use in everyday life.</p>

        <h4>Encouraging Curiosity and Creativity</h4>
        <p>Every child is naturally curious. They enjoy discovering new things, asking questions and sharing their thoughts.</p>
        <p>A learning environment that encourages exploration can help children become more interested and involved in the learning process.</p>
        <p>Through real-world experiences, children can develop:</p>
        <ul>
          <li><strong>Observation:</strong> Learning to notice details in their surroundings.</li>
          <li><strong>Vocabulary:</strong> Discovering new words through practical experiences.</li>
          <li><strong>Communication:</strong> Expressing thoughts, ideas and observations.</li>
          <li><strong>Creativity:</strong> Developing imagination through exploration and storytelling.</li>
          <li><strong>Confidence:</strong> Becoming more comfortable sharing their ideas.</li>
        </ul>
        <p>These skills contribute to a child's overall learning and communication development.</p>

        <h4>Why Real-Life Learning Matters for Children</h4>
        <p>Children often remember experiences more easily when they can connect them with something they have personally seen or done.</p>
        <p>Real-life learning can help make lessons:</p>
        <ul>
          <li>More engaging and interactive.</li>
          <li>Easier to understand and remember.</li>
          <li>Connected to everyday situations.</li>
          <li>Encouraging for curious young minds.</li>
          <li>Supportive of communication and confidence.</li>
        </ul>
        <p>It also helps children understand that learning does not stop when a classroom lesson ends. There are opportunities to discover something new all around them.</p>

        <h4>A Learning Environment That Inspires Discovery</h4>
        <p>At <strong>Sea Global Academy</strong>, we believe that every learning experience can open the door to something new.</p>
        <p>By bringing together language learning, exploration and practical experiences, we aim to create an environment where children can enjoy discovering English in meaningful ways.</p>
        <p>Our approach focuses on encouraging learners to observe, think, communicate and express themselves with growing confidence.</p>
        <p>Because learning a language should not just be about knowing the right words. It should also be about knowing how to use them.</p>

        <div class="reader-takeaway-box">
          <strong>The S.E.A Learning Philosophy</strong>
          <span style="font-size: 1.18rem; font-weight: 700; color: #007d9c; display: block; margin: 0.35rem 0 0.5rem; letter-spacing: 0.02em;">Explore. Experience. Express.</span>
          <span>A flower in the garden, a tree in the farm or a simple conversation can become an opportunity to discover a new word, ask a question or express an idea. At Sea Global Academy, the world around us becomes part of the learning journey.</span>
        </div>

        <div class="reader-author-signoff">
          <strong>Sea Global Academy</strong>
          <span>Speak English. Build Confidence. Shape Your Future.</span>
        </div>
      `
    },
    curiosity: {
      kicker: 'S.E.A EDITORIAL • BLOG 2',
      title: 'Learning Beyond the Classroom: How Real-Life Experiences Make English Meaningful',
      meta: '7 Min Read • Sea Global Academy • Pallavaram',
      content: `
        <p class="reader-lead-intro">What if learning English didn't always mean sitting inside a classroom, reading textbooks or memorising vocabulary?</p>
        <p>What if children could explore their surroundings, observe nature, discover new things and learn English through the world around them?</p>
        <p>At <strong>Sea Global Academy</strong>, we believe that meaningful learning happens not only through lessons but also through real-life experiences. By connecting language learning with everyday activities and exploration, we aim to make English more engaging, practical and enjoyable for young learners.</p>

        <h4>Learning Is More Than Textbooks</h4>
        <p>Children naturally learn by observing, exploring, asking questions and interacting with their surroundings.</p>
        <p>Instead of limiting learning to books and worksheets, real-world experiences can help children understand how language is used in everyday situations.</p>
        <p>When children see something interesting, describe what they observe or share their experiences with others, they get opportunities to develop their vocabulary, speaking and communication skills. This makes learning more natural and memorable.</p>

        <div class="reader-article-img-wrap">
          <img src="blog-garden-bed.jpg" alt="The Farm Behind Sea Global Academy" class="reader-article-img">
          <span class="reader-img-caption">The farm located behind Sea Global Academy — an outdoor learning sanctuary connecting language with nature.</span>
        </div>

        <h4>A Unique Learning Experience: The Farm Behind Our Academy</h4>
        <p>One of the special features of <strong>Sea Global Academy</strong> is the farm located behind the academy.</p>
        <p>It offers an opportunity to connect learning with the natural environment. Children can experience a setting beyond the traditional classroom and discover how everyday surroundings can become part of their learning journey.</p>
        <p>A farm provides many opportunities to explore words and ideas related to:</p>
        <ul>
          <li>Plants, trees and flowers</li>
          <li>Fruits and vegetables</li>
          <li>Animals and nature</li>
          <li>Colours, shapes and sizes</li>
          <li>Weather and the environment</li>
          <li>Everyday activities and observations</li>
        </ul>
        <p>For example, when children observe a plant, they can learn how to describe its colour, size and appearance. When they explore their surroundings, they can discover new words and practise expressing what they see.</p>
        <p>In this way, the environment becomes an additional learning space.</p>

        <h4>Connecting English with Everyday Life</h4>
        <p>Learning a language becomes more meaningful when children understand how to use it outside their lessons.</p>
        <p>At <strong>Sea Global Academy</strong>, the idea of practical learning encourages children to connect English with real situations.</p>
        <p>Rather than simply memorising a word, learners can understand its meaning through observation and experience.</p>
        <p>For example:</p>
        <ul>
          <li><strong>Observing nature</strong> can introduce new vocabulary.</li>
          <li><strong>Exploring different objects</strong> can encourage descriptive language.</li>
          <li><strong>Asking questions</strong> can develop communication skills.</li>
          <li><strong>Sharing observations</strong> can improve sentence formation.</li>
          <li><strong>Talking about experiences</strong> can encourage confident expression.</li>
        </ul>
        <p>These simple connections help children see English as a language they can use in everyday life.</p>

        <h4>Encouraging Curiosity and Creativity</h4>
        <p>Every child is naturally curious. They enjoy discovering new things, asking questions and sharing their thoughts.</p>
        <p>A learning environment that encourages exploration can help children become more interested and involved in the learning process.</p>
        <p>Through real-world experiences, children can develop:</p>
        <ul>
          <li><strong>Observation:</strong> Learning to notice details in their surroundings.</li>
          <li><strong>Vocabulary:</strong> Discovering new words through practical experiences.</li>
          <li><strong>Communication:</strong> Expressing thoughts, ideas and observations.</li>
          <li><strong>Creativity:</strong> Developing imagination through exploration and storytelling.</li>
          <li><strong>Confidence:</strong> Becoming more comfortable sharing their ideas.</li>
        </ul>
        <p>These skills contribute to a child's overall learning and communication development.</p>

        <h4>Why Real-Life Learning Matters for Children</h4>
        <p>Children often remember experiences more easily when they can connect them with something they have personally seen or done.</p>
        <p>Real-life learning can help make lessons:</p>
        <ul>
          <li>More engaging and interactive.</li>
          <li>Easier to understand and remember.</li>
          <li>Connected to everyday situations.</li>
          <li>Encouraging for curious young minds.</li>
          <li>Supportive of communication and confidence.</li>
        </ul>
        <p>It also helps children understand that learning does not stop when a classroom lesson ends. There are opportunities to discover something new all around them.</p>

        <h4>A Learning Environment That Inspires Discovery</h4>
        <p>At <strong>Sea Global Academy</strong>, we believe that every learning experience can open the door to something new.</p>
        <p>By bringing together language learning, exploration and practical experiences, we aim to create an environment where children can enjoy discovering English in meaningful ways.</p>
        <p>Our approach focuses on encouraging learners to observe, think, communicate and express themselves with growing confidence.</p>
        <p>Because learning a language should not just be about knowing the right words. It should also be about knowing how to use them.</p>

        <div class="reader-takeaway-box">
          <strong>The S.E.A Learning Philosophy</strong>
          <span style="font-size: 1.18rem; font-weight: 700; color: #007d9c; display: block; margin: 0.35rem 0 0.5rem; letter-spacing: 0.02em;">Explore. Experience. Express.</span>
          <span>A flower in the garden, a tree in the farm or a simple conversation can become an opportunity to discover a new word, ask a question or express an idea. At Sea Global Academy, the world around us becomes part of the learning journey.</span>
        </div>

        <div class="reader-author-signoff">
          <strong>Sea Global Academy</strong>
          <span>Speak English. Build Confidence. Shape Your Future.</span>
        </div>
      `
    },
    courses: {
      kicker: 'S.E.A EDITORIAL • BLOG 2',
      title: 'Learning Beyond the Classroom: How Real-Life Experiences Make English Meaningful',
      meta: '7 Min Read • Sea Global Academy • Pallavaram',
      content: `
        <p class="reader-lead-intro">What if learning English didn't always mean sitting inside a classroom, reading textbooks or memorising vocabulary?</p>
        <p>What if children could explore their surroundings, observe nature, discover new things and learn English through the world around them?</p>
        <p>At <strong>Sea Global Academy</strong>, we believe that meaningful learning happens not only through lessons but also through real-life experiences. By connecting language learning with everyday activities and exploration, we aim to make English more engaging, practical and enjoyable for young learners.</p>

        <h4>Learning Is More Than Textbooks</h4>
        <p>Children naturally learn by observing, exploring, asking questions and interacting with their surroundings.</p>
        <p>Instead of limiting learning to books and worksheets, real-world experiences can help children understand how language is used in everyday situations.</p>
        <p>When children see something interesting, describe what they observe or share their experiences with others, they get opportunities to develop their vocabulary, speaking and communication skills. This makes learning more natural and memorable.</p>

        <div class="reader-article-img-wrap">
          <img src="blog-garden-bed.jpg" alt="The Farm Behind Sea Global Academy" class="reader-article-img">
          <span class="reader-img-caption">The farm located behind Sea Global Academy — an outdoor learning sanctuary connecting language with nature.</span>
        </div>

        <h4>A Unique Learning Experience: The Farm Behind Our Academy</h4>
        <p>One of the special features of <strong>Sea Global Academy</strong> is the farm located behind the academy.</p>
        <p>It offers an opportunity to connect learning with the natural environment. Children can experience a setting beyond the traditional classroom and discover how everyday surroundings can become part of their learning journey.</p>
        <p>A farm provides many opportunities to explore words and ideas related to:</p>
        <ul>
          <li>Plants, trees and flowers</li>
          <li>Fruits and vegetables</li>
          <li>Animals and nature</li>
          <li>Colours, shapes and sizes</li>
          <li>Weather and the environment</li>
          <li>Everyday activities and observations</li>
        </ul>
        <p>For example, when children observe a plant, they can learn how to describe its colour, size and appearance. When they explore their surroundings, they can discover new words and practise expressing what they see.</p>
        <p>In this way, the environment becomes an additional learning space.</p>

        <h4>Connecting English with Everyday Life</h4>
        <p>Learning a language becomes more meaningful when children understand how to use it outside their lessons.</p>
        <p>At <strong>Sea Global Academy</strong>, the idea of practical learning encourages children to connect English with real situations.</p>
        <p>Rather than simply memorising a word, learners can understand its meaning through observation and experience.</p>
        <p>For example:</p>
        <ul>
          <li><strong>Observing nature</strong> can introduce new vocabulary.</li>
          <li><strong>Exploring different objects</strong> can encourage descriptive language.</li>
          <li><strong>Asking questions</strong> can develop communication skills.</li>
          <li><strong>Sharing observations</strong> can improve sentence formation.</li>
          <li><strong>Talking about experiences</strong> can encourage confident expression.</li>
        </ul>
        <p>These simple connections help children see English as a language they can use in everyday life.</p>

        <h4>Encouraging Curiosity and Creativity</h4>
        <p>Every child is naturally curious. They enjoy discovering new things, asking questions and sharing their thoughts.</p>
        <p>A learning environment that encourages exploration can help children become more interested and involved in the learning process.</p>
        <p>Through real-world experiences, children can develop:</p>
        <ul>
          <li><strong>Observation:</strong> Learning to notice details in their surroundings.</li>
          <li><strong>Vocabulary:</strong> Discovering new words through practical experiences.</li>
          <li><strong>Communication:</strong> Expressing thoughts, ideas and observations.</li>
          <li><strong>Creativity:</strong> Developing imagination through exploration and storytelling.</li>
          <li><strong>Confidence:</strong> Becoming more comfortable sharing their ideas.</li>
        </ul>
        <p>These skills contribute to a child's overall learning and communication development.</p>

        <h4>Why Real-Life Learning Matters for Children</h4>
        <p>Children often remember experiences more easily when they can connect them with something they have personally seen or done.</p>
        <p>Real-life learning can help make lessons:</p>
        <ul>
          <li>More engaging and interactive.</li>
          <li>Easier to understand and remember.</li>
          <li>Connected to everyday situations.</li>
          <li>Encouraging for curious young minds.</li>
          <li>Supportive of communication and confidence.</li>
        </ul>
        <p>It also helps children understand that learning does not stop when a classroom lesson ends. There are opportunities to discover something new all around them.</p>

        <h4>A Learning Environment That Inspires Discovery</h4>
        <p>At <strong>Sea Global Academy</strong>, we believe that every learning experience can open the door to something new.</p>
        <p>By bringing together language learning, exploration and practical experiences, we aim to create an environment where children can enjoy discovering English in meaningful ways.</p>
        <p>Our approach focuses on encouraging learners to observe, think, communicate and express themselves with growing confidence.</p>
        <p>Because learning a language should not just be about knowing the right words. It should also be about knowing how to use them.</p>

        <div class="reader-takeaway-box">
          <strong>The S.E.A Learning Philosophy</strong>
          <span style="font-size: 1.18rem; font-weight: 700; color: #007d9c; display: block; margin: 0.35rem 0 0.5rem; letter-spacing: 0.02em;">Explore. Experience. Express.</span>
          <span>A flower in the garden, a tree in the farm or a simple conversation can become an opportunity to discover a new word, ask a question or express an idea. At Sea Global Academy, the world around us becomes part of the learning journey.</span>
        </div>

        <div class="reader-author-signoff">
          <strong>Sea Global Academy</strong>
          <span>Speak English. Build Confidence. Shape Your Future.</span>
        </div>
      `
    }
  };

  const readerDialog = document.getElementById('readerDialog');
  const closeReaderBtn = document.getElementById('closeReaderBtn');
  const readerKicker = document.getElementById('readerKicker');
  const readerTitle = document.getElementById('readerTitle');
  const readerMeta = document.getElementById('readerMeta');
  const readerContent = document.getElementById('readerContent');

  function openReader(articleKey) {
    const article = articlesData[articleKey] || articlesData.courses;
    if (readerKicker) readerKicker.textContent = article.kicker;
    if (readerTitle) readerTitle.textContent = article.title;
    if (readerMeta) readerMeta.textContent = article.meta;
    if (readerContent) readerContent.innerHTML = article.content;

    if (readerDialog) {
      document.body.style.overflow = 'hidden';
      if (typeof readerDialog.showModal === 'function') {
        readerDialog.showModal();
      } else {
        readerDialog.setAttribute('open', '');
      }
    }
  }

  function closeReader() {
    document.body.style.overflow = '';
    if (!readerDialog) return;
    if (typeof readerDialog.close === 'function') {
      readerDialog.close();
    } else {
      readerDialog.removeAttribute('open');
    }
  }

  if (closeReaderBtn) closeReaderBtn.addEventListener('click', closeReader);

  if (readerDialog) {
    readerDialog.addEventListener('cancel', () => {
      document.body.style.overflow = '';
    });
    readerDialog.addEventListener('click', (e) => {
      const rect = readerDialog.getBoundingClientRect();
      const inDialog =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (!inDialog) closeReader();
    });
  }

  // Bind article clicks to Open Reader
  document.querySelectorAll('.learn-card, .learn-card-link').forEach((elem) => {
    elem.addEventListener('click', (e) => {
      e.preventDefault();
      const articleKey = elem.getAttribute('data-article');
      if (articleKey) openReader(articleKey);
    });
  });

  // --- 8. 3D Cover Flow Showcase Carousel (7 Solid Cards, 1.5s Auto-move, No Hover Pause) ---
  const coverflowStage = document.getElementById('galleryCoverflowStage');
  const coverflowTrack = document.getElementById('galleryCoverflowTrack');
  const galleryPrevBtn = document.getElementById('galleryPrevBtn');
  const galleryNextBtn = document.getElementById('galleryNextBtn');

  if (coverflowTrack) {
    const cards = Array.from(coverflowTrack.querySelectorAll('.coverflow-card'));
    const total = cards.length;
    let currentIndex = 0;
    let autoTimer = null;
    let isPaused = false;
    let startX = 0;
    let isDragging = false;

    function updateCoverflowPositions() {
      const winW = window.innerWidth;

      let offset1 = 265;
      let offset2 = 485;
      let offset3 = 680;
      let offset4 = 880;
      let scaleCenter = 1.05;
      let scale1 = 0.88;
      let scale2 = 0.76;
      let scale3 = 0.65;
      let scale4 = 0.52;

      let rotY = 22; // 3D perspective angle tilt

      if (winW <= 420) {
        offset1 = 75;
        offset2 = 145;
        offset3 = 205;
        offset4 = 265;
        scaleCenter = 1.02;
        scale1 = 0.84;
        scale2 = 0.70;
        scale3 = 0.56;
        scale4 = 0.44;
        rotY = 16;
      } else if (winW <= 640) {
        offset1 = 95;
        offset2 = 180;
        offset3 = 255;
        offset4 = 330;
        scaleCenter = 1.02;
        scale1 = 0.85;
        scale2 = 0.72;
        scale3 = 0.58;
        scale4 = 0.46;
        rotY = 16;
      } else if (winW <= 992) {
        offset1 = 180;
        offset2 = 330;
        offset3 = 460;
        offset4 = 580;
        scaleCenter = 1.03;
        scale1 = 0.85;
        scale2 = 0.72;
        scale3 = 0.60;
        scale4 = 0.48;
        rotY = 18;
      } else if (winW <= 1200) {
        offset1 = 225;
        offset2 = 415;
        offset3 = 580;
        offset4 = 750;
        rotY = 20;
      }

      cards.forEach((card, i) => {
        let diff = i - currentIndex;
        while (diff > total / 2) diff -= total;
        while (diff < -total / 2) diff += total;

        card.classList.remove('is-active', 'is-adjacent', 'is-outer', 'is-edge', 'is-hidden');

        if (diff === 0) {
          // Center Active Card - 100% Crisp, Ultra-Vibrant & Bright (Zero dullness)
          card.classList.add('is-active');
          card.style.transform = `translate(-50%, -50%) translate3d(0, 0, 0) scale(${scaleCenter}) rotateY(0deg)`;
          card.style.zIndex = '10';
          card.style.opacity = '1';
          card.style.filter = 'brightness(1.08) contrast(1.05)';
          card.style.pointerEvents = 'auto';
        } else if (diff === 1) {
          // Tier 1 Right (Card #5)
          card.classList.add('is-adjacent');
          card.style.transform = `translate(calc(-50% + ${offset1}px), -50%) translate3d(0, 0, -35px) scale(${scale1}) rotateY(-${rotY}deg)`;
          card.style.zIndex = '8';
          card.style.opacity = '1';
          card.style.filter = 'brightness(0.96)';
          card.style.pointerEvents = 'auto';
        } else if (diff === -1) {
          // Tier 1 Left (Card #3)
          card.classList.add('is-adjacent');
          card.style.transform = `translate(calc(-50% - ${offset1}px), -50%) translate3d(0, 0, -35px) scale(${scale1}) rotateY(${rotY}deg)`;
          card.style.zIndex = '8';
          card.style.opacity = '1';
          card.style.filter = 'brightness(0.96)';
          card.style.pointerEvents = 'auto';
        } else if (diff === 2) {
          // Tier 2 Right (Card #6)
          card.classList.add('is-outer');
          card.style.transform = `translate(calc(-50% + ${offset2}px), -50%) translate3d(0, 0, -70px) scale(${scale2}) rotateY(-${rotY}deg)`;
          card.style.zIndex = '6';
          card.style.opacity = '1';
          card.style.filter = 'brightness(0.92)';
          card.style.pointerEvents = 'auto';
        } else if (diff === -2) {
          // Tier 2 Left (Card #2)
          card.classList.add('is-outer');
          card.style.transform = `translate(calc(-50% - ${offset2}px), -50%) translate3d(0, 0, -70px) scale(${scale2}) rotateY(${rotY}deg)`;
          card.style.zIndex = '6';
          card.style.opacity = '1';
          card.style.filter = 'brightness(0.92)';
          card.style.pointerEvents = 'auto';
        } else if (diff === 3) {
          // Tier 3 Right (Card #7) - VISIBLE
          card.classList.add('is-edge');
          card.style.transform = `translate(calc(-50% + ${offset3}px), -50%) translate3d(0, 0, -105px) scale(${scale3}) rotateY(-${rotY}deg)`;
          card.style.zIndex = '4';
          card.style.opacity = '1';
          card.style.filter = 'brightness(0.88)';
          card.style.pointerEvents = 'auto';
        } else if (diff === -3) {
          // Tier 3 Left (Card #1) - VISIBLE
          card.classList.add('is-edge');
          card.style.transform = `translate(calc(-50% - ${offset3}px), -50%) translate3d(0, 0, -105px) scale(${scale3}) rotateY(${rotY}deg)`;
          card.style.zIndex = '4';
          card.style.opacity = '1';
          card.style.filter = 'brightness(0.88)';
          card.style.pointerEvents = 'auto';
        } else {
          // Off-stage Hidden Cards
          card.classList.add('is-hidden');
          const xDir = diff > 0 ? offset4 : -offset4;
          const rotDir = diff > 0 ? -rotY : rotY;
          card.style.transform = `translate(calc(-50% + ${xDir}px), -50%) translate3d(0, 0, -140px) scale(${scale4}) rotateY(${rotDir}deg)`;
          card.style.zIndex = '1';
          card.style.opacity = '0';
          card.style.filter = 'brightness(0.6)';
          card.style.pointerEvents = 'none';
        }
      });
    }

    function goToIndex(newIdx) {
      currentIndex = (newIdx % total + total) % total;
      updateCoverflowPositions();
      resetAutoTimer();
    }

    function nextSlide() {
      goToIndex(currentIndex + 1);
    }

    function prevSlide() {
      goToIndex(currentIndex - 1);
    }

    function startAutoTimer() {
      if (autoTimer) clearInterval(autoTimer);
      autoTimer = setInterval(() => {
        // Continuous moving: does NOT pause on cursor hover!
        if (!isDragging) {
          nextSlide();
        }
      }, 1500); // 1.5s interval
    }

    function resetAutoTimer() {
      if (autoTimer) clearInterval(autoTimer);
      startAutoTimer();
    }

    // Initialize initial positions
    updateCoverflowPositions();

    // Auto-advance only when visible in viewport (saves 100% background CPU)
    if ('IntersectionObserver' in window && coverflowStage) {
      const coverflowViewObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startAutoTimer();
          } else {
            if (autoTimer) {
              clearInterval(autoTimer);
              autoTimer = null;
            }
          }
        });
      }, { threshold: 0.05 });
      coverflowViewObserver.observe(coverflowStage);
    } else {
      startAutoTimer();
    }

    window.addEventListener('resize', updateCoverflowPositions);

    // Continuous scrolling without hover pause
    if (coverflowStage) {

      // Keyboard navigation
      coverflowStage.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          nextSlide();
        } else if (e.key === 'ArrowLeft') {
          prevSlide();
        }
      });

      // Mouse drag gestures
      coverflowStage.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        coverflowStage.classList.add('is-dragging');
      });

      window.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        coverflowStage.classList.remove('is-dragging');
        const diffX = e.clientX - startX;
        if (diffX > 45) {
          prevSlide();
        } else if (diffX < -45) {
          nextSlide();
        }
      });

      // Touch swipe gestures for mobile
      coverflowStage.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length > 0) {
          startX = e.touches[0].clientX;
        }
      }, { passive: true });

      coverflowStage.addEventListener('touchend', (e) => {
        if (!startX || !e.changedTouches || e.changedTouches.length === 0) return;
        const diffX = e.changedTouches[0].clientX - startX;
        if (diffX > 40) {
          prevSlide();
        } else if (diffX < -40) {
          nextSlide();
        }
        startX = 0;
      }, { passive: true });
    }

    // Button controls
    if (galleryPrevBtn) {
      galleryPrevBtn.addEventListener('click', () => {
        prevSlide();
      });
    }

    if (galleryNextBtn) {
      galleryNextBtn.addEventListener('click', () => {
        nextSlide();
      });
    }

    // Card click: If active, open lightbox; if side card, bring to center
    const oceanImageModal = document.getElementById('oceanImageModal');
    const oceanLightboxImg = document.getElementById('oceanLightboxImg');
    const modalImageTitle = document.getElementById('modalImageTitle');
    const modalImageDesc = document.getElementById('modalImageDesc');
    const closeImageModalBtn = document.getElementById('closeImageModalBtn');

    function openImageModal(card) {
      if (!oceanImageModal || !card) return;
      const img = card.querySelector('.coverflow-card-img') || card.querySelector('.gallery-reel-img');
      const h4 = card.querySelector('h4');
      const p = card.querySelector('p');

      if (oceanLightboxImg && img) {
        oceanLightboxImg.src = card.getAttribute('data-img-src') || img.src;
        oceanLightboxImg.alt = img.alt || 'Studio Gallery View';
      }
      if (modalImageTitle && h4) {
        modalImageTitle.textContent = card.getAttribute('data-img-title') || h4.textContent;
      }
      if (modalImageDesc && p) {
        modalImageDesc.textContent = card.getAttribute('data-img-desc') || p.textContent;
      }

      if (typeof oceanImageModal.showModal === 'function') {
        oceanImageModal.showModal();
      } else {
        oceanImageModal.setAttribute('open', '');
      }
    }

    if (closeImageModalBtn && oceanImageModal) {
      closeImageModalBtn.addEventListener('click', () => {
        if (typeof oceanImageModal.close === 'function') {
          oceanImageModal.close();
        } else {
          oceanImageModal.removeAttribute('open');
        }
      });

      oceanImageModal.addEventListener('click', (e) => {
        if (e.target === oceanImageModal) {
          if (typeof oceanImageModal.close === 'function') {
            oceanImageModal.close();
          } else {
            oceanImageModal.removeAttribute('open');
          }
        }
      });
    }

    cards.forEach((card, index) => {
      card.addEventListener('click', () => {
        let diff = index - currentIndex;
        while (diff > total / 2) diff -= total;
        while (diff < -total / 2) diff += total;

        if (diff === 0) {
          openImageModal(card);
        } else {
          goToIndex(index);
        }
      });
    });
  }

  // ==========================================================================
  // --- 9. Dribbble-Style Layered Floating Testimonials Showcase ---
  // ==========================================================================
  const dribbbleCards = document.querySelectorAll('.dribbble-review-card');
  dribbbleCards.forEach((card) => {
    // Subtle interactive 3D perspective tilt on mousemove
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotX = ((y - centerY) / centerY) * -5;
      const rotY = ((x - centerX) / centerX) * 5;
      card.style.transform = `perspective(800px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-8px) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ==========================================================================
  // F. SEA 1-MINUTE ENGLISH LEVEL TEST (HUD COCKPIT CONTROLLER)
  // ==========================================================================
  const hudCockpitDrawer = document.getElementById('hudCockpitDrawer');
  const levelTestHeroBtn = document.getElementById('levelTestHeroBtn');
  const hudDismissBtn = document.getElementById('hudDismissBtn');
  const hudStageQuiz = document.getElementById('hudStageQuiz');
  const hudStageResult = document.getElementById('hudStageResult');
  
  // Timer & Clock elements
  const hudClockCluster = document.getElementById('hudClockCluster');
  const clockDigitsDisplay = document.getElementById('clockDigitsDisplay');
  const clockProgressCircle = document.getElementById('clockProgressCircle');
  const hudSetText = document.getElementById('hudSetText');
  
  // Quiz controls
  const qCurrentNum = document.getElementById('qCurrentNum');
  const quizTrackFill = document.getElementById('quizTrackFill');
  const quizPhaseTag = document.getElementById('quizPhaseTag');
  const quizQuestionText = document.getElementById('quizQuestionText');
  const quizOptionsGrid = document.getElementById('quizOptionsGrid');
  const quizPrevBtn = document.getElementById('quizPrevBtn');
  const quizNextBtn = document.getElementById('quizNextBtn');
  
  // Results elements
  const resultTierTitle = document.getElementById('resultTierTitle');
  const resultMantraTitle = document.getElementById('resultMantraTitle');
  const resultMantraDesc = document.getElementById('resultMantraDesc');
  const resultRetakeBtn = document.getElementById('resultRetakeBtn');
  const resultCohortBtn = document.getElementById('resultCohortBtn');

  const levelTestQuestions = [
    // Set 1: Fast Basics (1 pt each)
    {
      set: 1,
      setName: "Set 1: Fast Basics",
      phase: "Fast Basics (1 pt)",
      pts: 1,
      q: "Hi! ______ name is Arjun.",
      options: ["He", "My", "Me", "I"],
      ansIndex: 1 // B
    },
    {
      set: 1,
      setName: "Set 1: Fast Basics",
      phase: "Fast Basics (1 pt)",
      pts: 1,
      q: "We ______ two dogs and a cat.",
      options: ["has", "having", "have", "is"],
      ansIndex: 2 // C
    },
    {
      set: 1,
      setName: "Set 1: Fast Basics",
      phase: "Fast Basics (1 pt)",
      pts: 1,
      q: '"______ is your English class?" "At 5:00 PM."',
      options: ["Where", "What", "Who", "When"],
      ansIndex: 3 // D
    },
    {
      set: 1,
      setName: "Set 1: Fast Basics",
      phase: "Fast Basics (1 pt)",
      pts: 1,
      q: "She ______ coffee every morning.",
      options: ["drink", "drinks", "drinking", "drunk"],
      ansIndex: 1 // B
    },
    {
      set: 1,
      setName: "Set 1: Fast Basics",
      phase: "Fast Basics (1 pt)",
      pts: 1,
      q: "There ______ many people in the park today.",
      options: ["is", "was", "are", "be"],
      ansIndex: 2 // C
    },

    // Set 2: Everyday Flow (2 pts each)
    {
      set: 2,
      setName: "Set 2: Everyday Flow",
      phase: "Everyday Flow (2 pts)",
      pts: 2,
      q: "Last week, we ______ to the beach.",
      options: ["go", "goes", "went", "going"],
      ansIndex: 2 // C
    },
    {
      set: 2,
      setName: "Set 2: Everyday Flow",
      phase: "Everyday Flow (2 pts)",
      pts: 2,
      q: "This movie is ______ than the book.",
      options: ["exciting", "more exciting", "most exciting", "much exciting"],
      ansIndex: 1 // B
    },
    {
      set: 2,
      setName: "Set 2: Everyday Flow",
      phase: "Everyday Flow (2 pts)",
      pts: 2,
      q: "Please call me when you ______ home.",
      options: ["reach", "will reach", "reached", "reaching"],
      ansIndex: 0 // A
    },
    {
      set: 2,
      setName: "Set 2: Everyday Flow",
      phase: "Everyday Flow (2 pts)",
      pts: 2,
      q: "They have lived here ______ 2022.",
      options: ["for", "since", "in", "at"],
      ansIndex: 1 // B
    },
    {
      set: 2,
      setName: "Set 2: Everyday Flow",
      phase: "Everyday Flow (2 pts)",
      pts: 2,
      q: "I ______ dinner right now, so can I call you back?",
      options: ["cook", "cooked", "am cooking", "have cooked"],
      ansIndex: 2 // C
    },

    // Set 3: Sharp & Natural (3 pts each)
    {
      set: 3,
      setName: "Set 3: Sharp & Natural",
      phase: "Sharp & Natural (3 pts)",
      pts: 3,
      q: "He didn't come to the meeting, ______ surprised everyone.",
      options: ["what", "which", "who", "that"],
      ansIndex: 1 // B
    },
    {
      set: 3,
      setName: "Set 3: Sharp & Natural",
      phase: "Sharp & Natural (3 pts)",
      pts: 3,
      q: "If I ______ more time yesterday, I would have finished the report.",
      options: ["have", "had", "would have", "was having"],
      ansIndex: 1 // B
    },
    {
      set: 3,
      setName: "Set 3: Sharp & Natural",
      phase: "Sharp & Natural (3 pts)",
      pts: 3,
      q: "Hardly ______ the room when the phone rang.",
      options: ["she entered", "did she enter", "had she entered", "she had entered"],
      ansIndex: 2 // C
    },
    {
      set: 3,
      setName: "Set 3: Sharp & Natural",
      phase: "Sharp & Natural (3 pts)",
      pts: 3,
      q: 'Someone who is "diplomatic" usually ______.',
      options: [
        "travels abroad every month",
        "handles sensitive situations with tact and calm",
        "speaks only formal written English",
        "avoids talking to people altogether"
      ],
      ansIndex: 1 // B
    },
    {
      set: 3,
      setName: "Set 3: Sharp & Natural",
      phase: "Sharp & Natural (3 pts)",
      pts: 3,
      q: "It is high time we ______ a clear plan for next month.",
      options: ["make", "made", "making", "will make"],
      ansIndex: 1 // B
    }
  ];

  const levelTiers = {
    basics: {
      code: "A1-A2",
      badgeText: "Basics Focus (A1–A2)",
      mantra: "Build core words, simple lines, day-one confidence with SEA.",
      desc: "A solid baseline to eliminate hesitation. In our intimate studio cohort, you will command fundamental speech patterns, daily conversation structures, and authentic spoken confidence from day one.",
      symbol: "🌱",
      ladderId: "resStepA",
      headerPillId: "ladderPillA"
    },
    fluency: {
      code: "B1",
      badgeText: "Fluency Focus (B1)",
      mantra: "Build smooth flow, tense ease, natural sparks with SEA.",
      desc: "You have strong foundation lines and are ready for effortless momentum. Our signature microphone drills help you master automatic tenses, reduce translation lag, and speak with spontaneous ease.",
      symbol: "🌊",
      ladderId: "resStepB1",
      headerPillId: "ladderPillB1"
    },
    vocabulary: {
      code: "B2",
      badgeText: "Vocabulary Focus (B2)",
      mantra: "Build bold words, snappy idioms, standout style with SEA.",
      desc: "Your speech is clear and fluid; now it's time to refine your vocal color and executive diction. Master high-impact idioms, persuasive rhetoric, and distinct boardroom presence.",
      symbol: "✨",
      ladderId: "resStepB2",
      headerPillId: "ladderPillB2"
    },
    mastery: {
      code: "C1-C2",
      badgeText: "Mastery Focus (C1–C2)",
      mantra: "Build crisp nuance, rich tone, effortless command with SEA.",
      desc: "Exceptional command of language. We refine subtle phonetic inflection, debate nuance, diplomatic composure, and high-stakes presentation leadership.",
      symbol: "👑",
      ladderId: "resStepC",
      headerPillId: "ladderPillC"
    }
  };

  // Form stage elements
  const hudStageForm = document.getElementById('hudStageForm');
  const levelTestLeadForm = document.getElementById('levelTestLeadForm');
  const levelTestName = document.getElementById('levelTestName');
  const levelTestPhone = document.getElementById('levelTestPhone');
  const levelTestFormError = document.getElementById('levelTestFormError');
  const levelTestFormBackBtn = document.getElementById('levelTestFormBackBtn');
  const levelTestSubmitBtn = document.getElementById('levelTestSubmitBtn');
  const congratsUserName = document.getElementById('congratsUserName');

  let currentQIdx = 0;
  let userAnswers = new Array(levelTestQuestions.length).fill(null);
  let timerInterval = null;
  let timeRemaining = 60; // 60 seconds
  const totalDuration = 60;
  const circumference = 2 * Math.PI * 16; // r=16 -> ~100.53

  function formatTime(secs) {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  }

  function startQuestionTimer() {
    stopTimer();
    timeRemaining = 60;
    updateClockVisual();
    timerInterval = setInterval(() => {
      timeRemaining--;
      updateClockVisual();
      if (timeRemaining <= 0) {
        stopTimer();
        // 60 seconds finished on this question -> auto-advance
        if (currentQIdx < levelTestQuestions.length - 1) {
          renderQuestion(currentQIdx + 1);
        } else {
          showLeadForm();
        }
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function updateClockVisual() {
    if (clockDigitsDisplay) {
      clockDigitsDisplay.textContent = formatTime(Math.max(0, timeRemaining));
    }
    if (clockProgressCircle) {
      const fraction = (totalDuration - timeRemaining) / totalDuration;
      const offset = circumference * fraction;
      clockProgressCircle.style.strokeDashoffset = offset;
    }
    if (hudClockCluster) {
      if (timeRemaining <= 12) {
        hudClockCluster.classList.add('time-warning');
      } else {
        hudClockCluster.classList.remove('time-warning');
      }
    }
  }

  function renderQuestion(idx) {
    if (idx < 0 || idx >= levelTestQuestions.length) return;
    currentQIdx = idx;
    const item = levelTestQuestions[idx];

    // Reset and start 60s clock for this question
    startQuestionTimer();

    // Counter & progress line
    if (qCurrentNum) qCurrentNum.textContent = idx + 1;
    if (quizTrackFill) {
      const pct = ((idx + 1) / levelTestQuestions.length) * 100;
      quizTrackFill.style.width = `${pct}%`;
    }
    if (quizPhaseTag) quizPhaseTag.textContent = item.phase;
    if (hudSetText) hudSetText.textContent = item.setName;

    // Highlight CEFR ladder pill in header bar
    document.querySelectorAll('.ladder-pill').forEach(pill => pill.classList.remove('active-ladder'));
    if (item.set === 1) {
      document.getElementById('ladderPillA')?.classList.add('active-ladder');
    } else if (item.set === 2) {
      document.getElementById('ladderPillB1')?.classList.add('active-ladder');
    } else {
      document.getElementById('ladderPillB2')?.classList.add('active-ladder');
    }

    // Question text
    if (quizQuestionText) quizQuestionText.textContent = item.q;

    // Options grid
    if (quizOptionsGrid) {
      quizOptionsGrid.innerHTML = '';
      const letters = ['A', 'B', 'C', 'D'];
      item.options.forEach((optText, optIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option-btn';
        if (userAnswers[idx] === optIdx) {
          btn.classList.add('is-selected');
        }

        btn.innerHTML = `
          <span class="quiz-option-badge">${letters[optIdx]}</span>
          <span class="quiz-option-label">${optText}</span>
        `;

        btn.addEventListener('click', () => {
          selectOption(idx, optIdx);
        });

        quizOptionsGrid.appendChild(btn);
      });
    }

    // Navigation buttons state
    if (quizPrevBtn) quizPrevBtn.disabled = idx === 0;
    if (quizNextBtn) {
      if (idx === levelTestQuestions.length - 1) {
        quizNextBtn.innerHTML = `<span>Submit Details</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>`;
      } else {
        quizNextBtn.innerHTML = `<span>Next</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>`;
      }
    }
  }

  function selectOption(qIdx, optIdx) {
    userAnswers[qIdx] = optIdx;

    // Highlight selected button
    if (quizOptionsGrid) {
      const allBtns = quizOptionsGrid.querySelectorAll('.quiz-option-btn');
      allBtns.forEach((b, i) => {
        b.classList.toggle('is-selected', i === optIdx);
      });
    }

    // Auto-advance after 180ms
    setTimeout(() => {
      if (qIdx < levelTestQuestions.length - 1) {
        renderQuestion(qIdx + 1);
      } else {
        showLeadForm();
      }
    }, 180);
  }

  // Show Lead Form after completing all 15 questions
  function showLeadForm() {
    stopTimer();
    if (hudStageQuiz) hudStageQuiz.style.display = 'none';
    if (hudStageForm) hudStageForm.style.display = 'block';
    if (hudStageResult) hudStageResult.style.display = 'none';

    if (hudSetText) hudSetText.textContent = 'Final Step • Submission';

    if (levelTestFormError) {
      levelTestFormError.style.display = 'none';
      levelTestFormError.textContent = '';
    }

    if (levelTestName) {
      setTimeout(() => levelTestName.focus(), 150);
    }
  }

  // Handle Form Submission with Validation
  function handleLeadFormSubmit() {
    const rawName = levelTestName ? levelTestName.value.trim() : '';
    const rawPhone = levelTestPhone ? levelTestPhone.value.trim() : '';

    if (!rawName || rawName.length < 2) {
      if (levelTestFormError) {
        levelTestFormError.textContent = 'Please enter your name (at least 2 letters).';
        levelTestFormError.style.display = 'block';
      }
      if (levelTestName) levelTestName.focus();
      return;
    }

    // Validate phone number: minimum 7 digits
    const digitsOnly = rawPhone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      if (levelTestFormError) {
        levelTestFormError.textContent = 'Please enter a valid phone number (at least 7 to 10 digits).';
        levelTestFormError.style.display = 'block';
      }
      if (levelTestPhone) levelTestPhone.focus();
      return;
    }

    if (levelTestFormError) {
      levelTestFormError.style.display = 'none';
    }

    // Capitalize user name
    const formattedName = rawName.split(' ')
      .filter(Boolean)
      .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ');

    if (congratsUserName) {
      congratsUserName.textContent = formattedName;
    }

    calculateAndShowResult(formattedName, rawPhone);
  }

  // Developer Note: INTERNAL SCORING ONLY
  // Never display points, marks, or negative language!
  function calculateAndShowResult(userName, userPhone) {
    stopTimer();

    let internalScore = 0;
    userAnswers.forEach((ans, idx) => {
      if (ans !== null && ans === levelTestQuestions[idx].ansIndex) {
        internalScore += levelTestQuestions[idx].pts;
      }
    });

    let assignedTierKey = 'basics';
    if (internalScore >= 25) {
      assignedTierKey = 'mastery';
    } else if (internalScore >= 17) {
      assignedTierKey = 'vocabulary';
    } else if (internalScore >= 9) {
      assignedTierKey = 'fluency';
    } else {
      assignedTierKey = 'basics';
    }

    const tier = levelTiers[assignedTierKey];

    // Populate result elements
    if (resultTierTitle) resultTierTitle.textContent = tier.badgeText;
    if (resultMantraTitle) resultMantraTitle.textContent = tier.mantra;
    if (resultMantraDesc) resultMantraDesc.textContent = tier.desc;

    // Highlight the ladder in result card
    document.querySelectorAll('.res-ladder-step').forEach(step => step.classList.remove('tier-earned'));
    const earnedStepEl = document.getElementById(tier.ladderId);
    if (earnedStepEl) earnedStepEl.classList.add('tier-earned');

    // Switch stage views
    if (hudStageQuiz) hudStageQuiz.style.display = 'none';
    if (hudStageForm) hudStageForm.style.display = 'none';
    if (hudStageResult) hudStageResult.style.display = 'block';

    // Update set badge
    const displayName = userName || 'Student';
    if (hudSetText) hudSetText.textContent = `Completed • ${displayName}`;
  }

  function openLevelTestHUD() {
    if (!hudCockpitDrawer) return;
    hudCockpitDrawer.classList.add('hud-open');
    hudCockpitDrawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('hud-active');

    // Reset to Q1
    currentQIdx = 0;
    userAnswers = new Array(levelTestQuestions.length).fill(null);
    if (hudStageQuiz) hudStageQuiz.style.display = 'block';
    if (hudStageForm) hudStageForm.style.display = 'none';
    if (hudStageResult) hudStageResult.style.display = 'none';

    if (levelTestName) levelTestName.value = '';
    if (levelTestPhone) levelTestPhone.value = '';
    if (levelTestFormError) {
      levelTestFormError.style.display = 'none';
      levelTestFormError.textContent = '';
    }

    renderQuestion(0);
  }

  function closeLevelTestHUD() {
    if (!hudCockpitDrawer) return;
    hudCockpitDrawer.classList.remove('hud-open');
    hudCockpitDrawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('hud-active');
    stopTimer();
  }

  // Event Listeners
  if (levelTestHeroBtn) {
    levelTestHeroBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openLevelTestHUD();
    });
  }

  if (hudDismissBtn) {
    hudDismissBtn.addEventListener('click', () => {
      closeLevelTestHUD();
    });
  }

  if (quizPrevBtn) {
    quizPrevBtn.addEventListener('click', () => {
      if (currentQIdx > 0) renderQuestion(currentQIdx - 1);
    });
  }

  if (quizNextBtn) {
    quizNextBtn.addEventListener('click', () => {
      if (currentQIdx < levelTestQuestions.length - 1) {
        renderQuestion(currentQIdx + 1);
      } else {
        showLeadForm();
      }
    });
  }

  if (levelTestFormBackBtn) {
    levelTestFormBackBtn.addEventListener('click', () => {
      if (hudStageForm) hudStageForm.style.display = 'none';
      if (hudStageQuiz) hudStageQuiz.style.display = 'block';
      renderQuestion(levelTestQuestions.length - 1);
    });
  }

  if (levelTestLeadForm) {
    levelTestLeadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleLeadFormSubmit();
    });
  }

  if (levelTestSubmitBtn) {
    levelTestSubmitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      handleLeadFormSubmit();
    });
  }

  if (resultRetakeBtn) {
    resultRetakeBtn.addEventListener('click', () => {
      openLevelTestHUD();
    });
  }

  if (resultCohortBtn) {
    resultCohortBtn.addEventListener('click', () => {
      closeLevelTestHUD();
    });
  }

  // Close on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hudCockpitDrawer && hudCockpitDrawer.classList.contains('hud-open')) {
      closeLevelTestHUD();
    }
  });

  /* ==========================================================================
     SPLASH SCREEN ENGINE — Zero-Lag RAM Blob + GPU/CPU Contention Isolation
     Strategy:
     1. Video pre-fetched into RAM (Blob URL) at byte 1 of <head> -> zero mid-stream network buffer
     2. Background 60fps 3D Alphabet canvas & CSS animations paused until splash closes
     3. Zero-B-frame (-bf 0) faststart MP4 with cache-busted ?v=3
     4. Synchronous unmute inside user tap gesture -> avoids mid-stream AudioRenderer re-init
     5. Watchdog failsafe closes cleanly on finish or 4s stall
     ========================================================================== */
  initVideoSplashScreen();

  function initVideoSplashScreen() {
    const splashScreen = document.getElementById('seaSplashScreen');
    const entryGate   = document.getElementById('splashEntryGate');
    const enterBtn    = document.getElementById('splashEnterBtn');
    const video       = document.getElementById('splashVideoPlayer');
    const soundPrompt = document.getElementById('splashSoundPrompt');
    const muteBtn     = document.getElementById('splashMuteBtn');
    const skipBtn     = document.getElementById('splashSkipBtn');

    if (!splashScreen || !video) {
      document.body.classList.remove('sea-splash-active');
      if (typeof window.__seaResumeHeroCanvas === 'function') window.__seaResumeHeroCanvas();
      return;
    }

    let dismissed     = false;
    let entered       = !entryGate;
    let blobApplied   = false;
    let fallbackApplied = false;
    let watchdogTimer = null;
    let maxSafetyTimer = null;
    let lastTime      = -1;
    let freezeCount   = 0;

    function attachDirectFallback() {
      if (fallbackApplied || blobApplied || dismissed) return;
      fallbackApplied = true;
      try {
        video.src = window.__seaSplashVideoSrc || 'splash-intro.mp4?v=3';
        video.load();
      } catch (_) {}
    }

    function attachRamBlob(blobUrl) {
      if (!blobUrl) {
        attachDirectFallback();
        return;
      }
      if (blobApplied || dismissed) return;
      blobApplied = true;
      try {
        video.src = blobUrl;
        video.load();
      } catch (_) {}
    }

    // Apply RAM Blob immediately if <head> fetch already completed
    if (window.__seaSplashBlobUrl) {
      attachRamBlob(window.__seaSplashBlobUrl);
    } else if (window.__seaSplashBlobFailed) {
      attachDirectFallback();
    } else if (window.__seaSplashBlobPromise && typeof window.__seaSplashBlobPromise.then === 'function') {
      window.__seaSplashBlobPromise.then((blobUrl) => {
        attachRamBlob(blobUrl);
      });
    } else {
      attachDirectFallback();
    }

    // ── Mute state sync ──────────────────────────────────────────────────────
    function syncMuteUI(isMuted) {
      if (!muteBtn) return;
      muteBtn.classList.toggle('is-muted', isMuted);
      muteBtn.setAttribute('aria-pressed', String(isMuted));
    }

    function showSoundPrompt() {
      splashScreen.classList.add('splash-needs-unmute');
      if (soundPrompt) soundPrompt.hidden = false;
    }

    function hideSoundPrompt() {
      splashScreen.classList.remove('splash-needs-unmute');
      if (soundPrompt) soundPrompt.hidden = true;
    }

    // ── Watchdog: close splash when done or stuck ────────────────────────────
    function stopWatchdog() {
      clearInterval(watchdogTimer);  watchdogTimer  = null;
      clearTimeout(maxSafetyTimer);  maxSafetyTimer = null;
    }

    function startWatchdog() {
      stopWatchdog();
      maxSafetyTimer = setTimeout(closeSplash, 12000);
      lastTime    = video.currentTime;
      freezeCount = 0;

      watchdogTimer = setInterval(() => {
        if (dismissed) { stopWatchdog(); return; }

        const cur = video.currentTime;
        const dur = video.duration || 10.03;

        if (cur >= dur - 0.4 || cur >= 9.6) { closeSplash(); return; }

        if (Math.abs(cur - lastTime) < 0.05) {
          freezeCount++;
          if (freezeCount >= 20) { closeSplash(); return; }
        } else {
          freezeCount = 0;
          lastTime = cur;
        }
      }, 200);
    }

    // ── Close / fade out ─────────────────────────────────────────────────────
    function closeSplash() {
      if (dismissed) return;
      dismissed = true;
      stopWatchdog();
      document.removeEventListener('keydown', onKeyDown);
      try { video.pause(); } catch (_) {}

      document.body.classList.remove('sea-splash-active');
      if (typeof window.__seaResumeHeroCanvas === 'function') {
        window.__seaResumeHeroCanvas();
      }

      window.scrollTo(0, 0);
      splashScreen.classList.add('splash-fading');
      setTimeout(() => {
        splashScreen.classList.add('splash-hidden');
        window.scrollTo(0, 0);
        if (window.__seaSplashBlobUrl) {
          try { URL.revokeObjectURL(window.__seaSplashBlobUrl); } catch (_) {}
          window.__seaSplashBlobUrl = null;
        }
      }, 500);
    }

    // ── Play helper (synchronous unmute when triggered by user gesture) ──────
    function playVideo(allowAudioSync) {
      if (dismissed) return;

      if (allowAudioSync) {
        video.muted  = false;
        video.volume = 1;
        syncMuteUI(false);
        hideSoundPrompt();
      } else {
        video.muted  = true;
        video.volume = 1;
        syncMuteUI(true);
      }

      const p = video.play();
      if (!p || typeof p.then !== 'function') { startWatchdog(); return; }

      p.then(() => {
        startWatchdog();
        if (video.muted) {
          syncMuteUI(true);
          showSoundPrompt();
        }
      }).catch(() => {
        // Fallback to muted if browser still blocked unmuted playback
        video.muted = true;
        syncMuteUI(true);
        showSoundPrompt();
        const pm = video.play();
        if (pm && typeof pm.then === 'function') {
          pm.then(() => startWatchdog()).catch(() => closeSplash());
        } else {
          closeSplash();
        }
      });
    }

    // ── Entry gate: user taps "Tap to Enter" ─────────────────────────────────
    function enterWithSound() {
      if (dismissed || entered) return;
      entered = true;
      splashScreen.classList.remove('splash-gate-active');

      if (entryGate) {
        entryGate.classList.add('gate-exiting');
        setTimeout(() => { entryGate.hidden = true; }, 300);
      }

      // If blob isn't attached yet (ultra-fast click on slow network), attach stream fallback synchronously
      if (!blobApplied && !video.currentSrc && !video.getAttribute('src')) {
        attachDirectFallback();
      }

      // Only seek if video somehow moved > 0.1s; avoid flushing RAM buffer at 0
      if (video.currentTime > 0.1) {
        try { video.currentTime = 0; } catch (_) {}
      }

      // Synchronous unmute + play inside trusted click handler
      playVideo(true);
    }

    // ── Keyboard ─────────────────────────────────────────────────────────────
    function onKeyDown(e) {
      if (e.key === 'Escape') { closeSplash(); return; }
      if (!entered && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        enterWithSound();
      }
    }
    document.addEventListener('keydown', onKeyDown);

    // ── Button / click listeners ──────────────────────────────────────────────
    if (entryGate) {
      entryGate.addEventListener('click', (e) => {
        if (!e.target.closest('#splashSkipBtn')) enterWithSound();
      });
    }
    if (enterBtn) {
      enterBtn.addEventListener('click', (e) => { e.stopPropagation(); enterWithSound(); });
    }
    if (skipBtn) {
      skipBtn.addEventListener('click', (e) => { e.stopPropagation(); closeSplash(); });
    }
    if (muteBtn) {
      muteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!entered) return;
        if (video.muted) {
          video.muted = false;
          syncMuteUI(false);
          hideSoundPrompt();
        } else {
          video.muted = true;
          syncMuteUI(true);
        }
      });
    }

    splashScreen.addEventListener('click', (e) => {
      if (!entered) return;
      if (e.target.closest('#splashSkipBtn, #splashMuteBtn, #splashEntryGate')) return;
      if (video.muted || video.paused) {
        video.muted = false;
        video.volume = 1;
        syncMuteUI(false);
        hideSoundPrompt();
        if (video.paused) video.play().catch(() => {});
      }
    });

    // ── Safety listeners ──────────────────────────────────────────────────────
    video.addEventListener('timeupdate', () => {
      if (dismissed) return;
      const dur = video.duration || 10.03;
      if (video.currentTime >= dur - 0.4 || video.currentTime >= 9.6) closeSplash();
    });
    video.addEventListener('ended',  closeSplash);
    video.addEventListener('error',  closeSplash);
    const sourceEl = video.querySelector('source');
    if (sourceEl) sourceEl.addEventListener('error', closeSplash);

    // If no entry gate exists, start once ready
    if (!entryGate) {
      if (video.readyState >= 3 || blobApplied) {
        playVideo(false);
      } else {
        video.addEventListener('canplay', () => {
          if (!dismissed) playVideo(false);
        }, { once: true });
      }
    }
  }
});
