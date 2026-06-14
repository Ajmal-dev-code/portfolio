/**
 * GEMA Student Portfolio Portal - Core Javascript
 * Manages dual-mode rendering, data persistence, and interactive animations
 */

let studentData = {};
const STORAGE_KEY = 'gema_student_portfolio_data';

// ==========================================================================
// 1. Core Initialization & State Management
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initApp();
  setupEventListeners();
  setupScrollAnimations();
});

function initApp() {
  // Load data from LocalStorage or fall back to defaultData
  const savedData = localStorage.getItem(STORAGE_KEY);
  if (savedData) {
    try {
      studentData = JSON.parse(savedData);
    } catch (e) {
      console.error('Error parsing stored student data, loading default', e);
      studentData = { ...defaultStudentData };
    }
  } else {
    studentData = { ...defaultStudentData };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(studentData));
  }

  // Load and apply theme selection
  const savedTheme = localStorage.getItem('gema_theme') || 'light';
  applyTheme(savedTheme);

  // Render the portfolio viewer page
  renderPortfolio();

  // Populate Admin Manager forms with the active data
  populateAdminForms();
}

function saveActiveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(studentData));
  renderPortfolio();
  showToast('Data Stored!', 'All changes have been successfully saved to GEMA Storage.');
}

// ==========================================================================
// 2. Portfolio View Render Functions
// ==========================================================================

function renderPortfolio() {
  renderProfile();
  renderStats();
  renderSkills();
  renderAcademics();
  renderClubs();
  renderAchievements();
  renderProjects('all');
  renderGallery();
  renderBlogs();
  renderTestimonials();
  renderContactInfo();
}

// Profile info (Hero & About Card)
function renderProfile() {
  const p = studentData.profile;
  
  // Hero
  document.getElementById('hero-name').innerHTML = `Hi, I am <span>${p.fullName}</span>`;
  document.getElementById('hero-subtitle').innerText = `${p.grade} | ${p.school}`;
  document.getElementById('hero-intro').innerText = p.introduction;
  
  const heroPhoto = document.getElementById('hero-photo');
  heroPhoto.src = p.photo || 'assets/student-photo.png';
  heroPhoto.alt = `${p.fullName}'s Portrait`;
  
  // About Card
  const profileList = document.getElementById('profile-details-list');
  profileList.innerHTML = `
    <div class="detail-item">
      <span class="label">Full Name</span>
      <span class="val">${p.fullName}</span>
    </div>
    <div class="detail-item">
      <span class="label">Date of Birth</span>
      <span class="val">${formatDate(p.dob)}</span>
    </div>
    <div class="detail-item">
      <span class="label">Grade / Class</span>
      <span class="val">${p.grade}</span>
    </div>
    <div class="detail-item">
      <span class="label">School</span>
      <span class="val">${p.school}</span>
    </div>
    <div class="detail-item">
      <span class="label">City / Country</span>
      <span class="val">${p.cityCountry}</span>
    </div>
    <div class="detail-item">
      <span class="label">Career Goal</span>
      <span class="val">${p.careerGoal}</span>
    </div>
  `;

  // Hobbies & Interests
  const badgesBox = document.getElementById('interests-badges');
  badgesBox.innerHTML = '';
  
  const allBadges = [...(studentData.interests || []), ...(studentData.hobbies || [])];
  // Remove duplicates
  const uniqueBadges = [...new Set(allBadges)];
  
  uniqueBadges.forEach(badge => {
    const el = document.createElement('span');
    el.className = 'interest-badge';
    el.innerText = badge;
    badgesBox.appendChild(el);
  });

  // Footer school tag
  document.getElementById('footer-school-tag').innerText = p.school;
}

// Statistics Counters
function renderStats() {
  const s = studentData.stats || {};
  const sPercent = document.getElementById('stat-percentage');
  const sClubs = document.getElementById('stat-clubs');
  const sProjects = document.getElementById('stat-projects');
  const sAwards = document.getElementById('stat-awards');

  sPercent.setAttribute('data-target', s.academicPercentage || 92);
  sClubs.setAttribute('data-target', s.clubsCount || 5);
  sProjects.setAttribute('data-target', s.projectsCount || 3);
  sAwards.setAttribute('data-target', s.awardsCount || 5);

  // Trigger immediate simple update (fallback if scroll trigger doesn't fire)
  sPercent.innerText = `${s.academicPercentage || 92}%`;
  sClubs.innerText = s.clubsCount || 5;
  sProjects.innerText = s.projectsCount || 3;
  sAwards.innerText = s.awardsCount || 5;
}

// Skills gauges & lists
function renderSkills() {
  const s = studentData.skills || {};
  
  // 1. Academic Skills (Circular Gauges)
  const academicBox = document.getElementById('academic-skills');
  academicBox.innerHTML = '';
  (s.academic || []).forEach(skill => {
    const item = document.createElement('div');
    item.className = 'skills-gauge-item';
    item.innerHTML = `
      <div class="gauge-circle" style="--progress: ${skill.level}%;" data-level="${skill.level}">
        ${skill.level}%
      </div>
      <span>${skill.name}</span>
    `;
    academicBox.appendChild(item);
  });

  // 2. Technical Skills (Linear Progress Bars)
  const technicalBox = document.getElementById('technical-skills');
  technicalBox.innerHTML = '';
  (s.technical || []).forEach(skill => {
    const item = document.createElement('div');
    item.className = 'skill-linear-item';
    item.innerHTML = `
      <div class="skill-info-row">
        <span>${skill.name}</span>
        <span>${skill.level}%</span>
      </div>
      <div class="skill-bar-outer">
        <div class="skill-bar-inner" data-level="${skill.level}%"></div>
      </div>
    `;
    technicalBox.appendChild(item);
  });

  // Trigger technical progress bar animations after rendering
  setTimeout(() => {
    const bars = technicalBox.querySelectorAll('.skill-bar-inner');
    bars.forEach(bar => {
      bar.style.width = bar.getAttribute('data-level');
    });
  }, 100);

  // 3. Soft Skills (Badges)
  const softBox = document.getElementById('soft-skills');
  softBox.innerHTML = '';
  (s.soft || []).forEach(skill => {
    const badge = document.createElement('span');
    badge.className = 'soft-skill-badge';
    badge.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${skill.name}`;
    softBox.appendChild(badge);
  });
}

// Academic scorecard & progress ring
function renderAcademics() {
  const acad = studentData.academics || {};
  const subjects = acad.subjects || [];
  
  // Render scorecard table
  const tableBody = document.getElementById('academics-table-body');
  tableBody.innerHTML = '';
  
  subjects.forEach(sub => {
    const tr = document.createElement('tr');
    
    // Choose grade class for badge color styling
    let gradeClass = 'grade-bplus';
    if (sub.grade === 'A+' || sub.grade === 'O') gradeClass = 'grade-aplus';
    else if (sub.grade.startsWith('A')) gradeClass = 'grade-a';

    tr.innerHTML = `
      <td>${sub.name}</td>
      <td><span class="grade-badge ${gradeClass}">${sub.grade}</span></td>
      <td><span class="status-badge status-pass">Pass</span></td>
    `;
    tableBody.appendChild(tr);
  });

  // Update SVG Gauge Percentage Ring
  const pct = acad.overallPercentage || 92;
  document.getElementById('gauge-percentage-num').innerText = `${pct}%`;
  
  const ring = document.getElementById('academicProgressRing');
  const radius = ring.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;
  
  ring.style.strokeDasharray = `${circumference} ${circumference}`;
  
  // Animate progress offset
  const offset = circumference - (pct / 100) * circumference;
  setTimeout(() => {
    ring.style.strokeDashoffset = offset;
  }, 100);
}

// GEMMA Clubs tabs rendering
function renderClubs() {
  const clubs = studentData.clubs || [];
  const tabMenu = document.getElementById('clubs-tabs-menu');
  tabMenu.innerHTML = '';

  if (clubs.length === 0) return;

  // Render tab buttons
  clubs.forEach((club, index) => {
    const btn = document.createElement('button');
    btn.className = `club-tab-btn ${index === 0 ? 'active' : ''}`;
    btn.innerText = club.name;
    btn.setAttribute('data-club-id', club.id);
    btn.addEventListener('click', (e) => {
      // Toggle buttons
      tabMenu.querySelectorAll('.club-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      // Show content
      renderClubPane(club.id);
    });
    tabMenu.appendChild(btn);
  });

  // Load first club initially
  renderClubPane(clubs[0].id);
}

function renderClubPane(clubId) {
  const clubs = studentData.clubs || [];
  const club = clubs.find(c => c.id === clubId);
  const pane = document.getElementById('club-content-pane');
  
  if (!club) return;

  // Reset animation
  pane.classList.remove('club-content-pane');
  void pane.offsetWidth; // trigger reflow
  pane.classList.add('club-content-pane');

  const achievementsListHTML = (club.achievements || []).map(ach => `
    <li>
      <i class="fa-solid fa-circle-check"></i>
      <span>${ach}</span>
    </li>
  `).join('');

  pane.innerHTML = `
    <div class="club-layout-grid">
      <div class="club-layout-left">
        <h3>${club.name}</h3>
        <span class="club-duration-tag">
          <i class="fa-solid fa-clock"></i> Duration: ${club.duration}
        </span>
        <p>${club.description}</p>
      </div>
      <div class="club-layout-right">
        <h4><i class="fa-solid fa-trophy text-teal"></i> Accomplishments</h4>
        <ul class="club-accomplishments-list">
          ${achievementsListHTML}
        </ul>
      </div>
    </div>
  `;
}

// Achievements Timeline
function renderAchievements() {
  const timeline = document.getElementById('achievements-timeline');
  timeline.innerHTML = '';
  
  const achs = studentData.achievements || [];
  
  achs.forEach((ach, index) => {
    const item = document.createElement('div');
    const sideClass = index % 2 === 0 ? 'timeline-item-left' : 'timeline-item-right';
    item.className = `timeline-item ${sideClass}`;
    
    // Choose medal style based on results
    let typeClass = 'result-other';
    let medalIcon = '<i class="fa-solid fa-star"></i>';
    if (ach.result.toLowerCase().includes('gold')) {
      typeClass = 'result-gold';
      medalIcon = '<i class="fa-solid fa-medal"></i>';
    } else if (ach.result.toLowerCase().includes('silver')) {
      typeClass = 'result-silver';
      medalIcon = '<i class="fa-solid fa-medal"></i>';
    } else if (ach.result.toLowerCase().includes('bronze')) {
      typeClass = 'result-bronze';
      medalIcon = '<i class="fa-solid fa-medal"></i>';
    }

    item.innerHTML = `
      <div class="timeline-marker"></div>
      <div class="timeline-card">
        <span class="timeline-year-badge">${ach.year}</span>
        <h3>${ach.competition}</h3>
        <span class="timeline-result-badge ${typeClass}">
          ${medalIcon} ${ach.result}
        </span>
      </div>
    `;
    timeline.appendChild(item);
  });
}

// Projects Showcase with Filter tabs
function renderProjects(filter = 'all') {
  const container = document.getElementById('projects-grid-container');
  container.innerHTML = '';
  
  const projs = studentData.projects || [];
  
  const filteredProjs = filter === 'all' 
    ? projs 
    : projs.filter(p => p.category.toLowerCase() === filter.toLowerCase());

  filteredProjs.forEach(p => {
    const card = document.createElement('div');
    card.className = 'project-card fade-in-up';
    
    const bulletItemsHTML = (p.details || []).map(det => `
      <li>${det}</li>
    `).join('');

    const tagsHTML = (p.tags || []).map(tag => `
      <span class="project-tag">${tag}</span>
    `).join('');

    card.innerHTML = `
      <div class="project-img-wrapper">
        <img src="${p.image || 'assets/irrigation-project.png'}" alt="${p.title}">
        <span class="project-category-overlay">${p.category}</span>
      </div>
      <div class="project-info">
        <div class="project-tags">
          ${tagsHTML}
        </div>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <ul class="project-bullets-small">
          ${bulletItemsHTML}
        </ul>
        <div class="project-cta-row">
          <a href="#" class="project-card-link" onclick="mockProjectDemo(event, '${p.title}')">
            <span>Launch Project</span>
            <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

// Certificates Gallery
function renderGallery() {
  const container = document.getElementById('gallery-grid-container');
  container.innerHTML = '';
  
  const certs = studentData.certificates || [];
  
  certs.forEach((c, index) => {
    const card = document.createElement('div');
    card.className = 'gallery-card fade-in-up';
    card.addEventListener('click', () => openLightbox(index));
    
    let mediaHTML = '';
    if (c.type === 'Medal') {
      mediaHTML = `<img src="${c.image}" alt="${c.title}">`;
    } else {
      // Find matching year
      let certYear = '2026';
      const matchAch = (studentData.achievements || []).find(a => c.title.toLowerCase().includes(a.competition.toLowerCase()) || a.competition.toLowerCase().includes(c.title.toLowerCase().split(' - ')[0].toLowerCase()));
      if (matchAch) certYear = matchAch.year;

      let certText = '';
      if (c.type === 'Certificate') {
        const titleParts = c.title.split(' - ');
        certText = `For outstanding achievements in <strong>${titleParts[0]}</strong>, earning <strong>${titleParts[1] || 'Award of Excellence'}</strong> at the ${studentData.profile.grade} tier in ${certYear}.`;
      } else if (c.type === 'Award') {
        const titleParts = c.title.split(' - ');
        certText = `Recognized as a <strong>${titleParts[1] || 'Finalist'}</strong> in the <strong>${titleParts[0]}</strong> during ${studentData.profile.grade} studies in the year ${certYear}.`;
      } else {
        const titleParts = c.title.split(' - ');
        certText = `For active engagement and contributions to the GEMA student community in the <strong>${titleParts[0]}</strong> during ${certYear}.`;
      }

      mediaHTML = `
        <div class="certificate-paper mini">
          <div class="cert-border-outer">
            <div class="cert-border-inner">
              <div class="cert-gema-logo">GEMA CLUB</div>
              <div class="cert-header">Certificate</div>
              <div class="cert-recipient-name">${studentData.profile.fullName}</div>
              <div class="cert-subheader2">${studentData.profile.grade} &bull; ${studentData.profile.school}</div>
              <div class="cert-details">${certText}</div>
              <div class="cert-footer">
                <div class="cert-signature">
                  <div class="sig-name">Evelyn Vance</div>
                  <div class="sig-line"></div>
                  <span>Mentor</span>
                </div>
                <div class="cert-date-seal">
                  <div class="seal-container"><i class="fa-solid fa-award"></i></div>
                  <span>${certYear}</span>
                </div>
                <div class="cert-signature">
                  <div class="sig-name">GEMA Edu</div>
                  <div class="sig-line"></div>
                  <span>Director</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }
    
    card.innerHTML = `
      <div class="gallery-img-box">
        ${mediaHTML}
        <div class="gallery-overlay">
          <div class="gallery-zoom-icon"><i class="fa-solid fa-magnifying-glass-plus"></i></div>
        </div>
      </div>
      <div class="gallery-info">
        <div class="gallery-tag-row">
          <span class="gallery-tag">${c.type}</span>
          <i class="fa-solid fa-certificate text-indigo"></i>
        </div>
        <h4>${c.title}</h4>
      </div>
    `;
    container.appendChild(card);
  });
}

// Blogs List
function renderBlogs() {
  const container = document.getElementById('blog-grid-container');
  container.innerHTML = '';
  
  const blogs = studentData.blogs || [];
  
  blogs.forEach(b => {
    const card = document.createElement('div');
    card.className = 'blog-post-card fade-in-up';
    card.innerHTML = `
      <div class="blog-meta-row">
        <span><i class="fa-regular fa-calendar"></i> ${b.date}</span>
        <span>&bull;</span>
        <span><i class="fa-regular fa-clock"></i> ${b.readTime}</span>
      </div>
      <h3>${b.title}</h3>
      <p>${b.excerpt}</p>
      <div class="blog-card-footer">
        <button class="read-blog-btn" onclick="openBlogDrawer('${b.id}')">
          <span>Read Full Article</span>
          <i class="fa-solid fa-arrow-right-long"></i>
        </button>
      </div>
    `;
    container.appendChild(card);
  });
}

// Testimonials Carousel
let activeTestimonialIndex = 0;
let testimonialInterval;

function renderTestimonials() {
  const slider = document.getElementById('testimonials-slider');
  const dotsBox = document.getElementById('testimonialDots');
  slider.innerHTML = '';
  dotsBox.innerHTML = '';
  
  const tests = studentData.testimonials || [];
  
  if (tests.length === 0) return;

  tests.forEach((t, index) => {
    // Slide
    const slide = document.createElement('div');
    slide.className = `testimonial-slide ${index === 0 ? 'active' : ''}`;
    slide.innerHTML = `
      <div class="quote-icon"><i class="fa-solid fa-quote-left"></i></div>
      <p class="testimonial-text">"${t.text}"</p>
      <div class="testimonial-author">
        <h4>${t.author}</h4>
        <p>${t.relation}</p>
      </div>
    `;
    slider.appendChild(slide);

    // Dot
    const dot = document.createElement('div');
    dot.className = `dot ${index === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => {
      goToTestimonial(index);
      resetTestimonialTimer();
    });
    dotsBox.appendChild(dot);
  });

  activeTestimonialIndex = 0;
  startTestimonialTimer();
}

function goToTestimonial(index) {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.dot');
  
  if (slides.length === 0) return;

  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  
  // Bounds check
  if (index >= slides.length) activeTestimonialIndex = 0;
  else if (index < 0) activeTestimonialIndex = slides.length - 1;
  else activeTestimonialIndex = index;

  slides[activeTestimonialIndex].classList.add('active');
  dots[activeTestimonialIndex].classList.add('active');
}

function startTestimonialTimer() {
  clearInterval(testimonialInterval);
  testimonialInterval = setInterval(() => {
    goToTestimonial(activeTestimonialIndex + 1);
  }, 6000);
}

function resetTestimonialTimer() {
  startTestimonialTimer();
}

// Contact Info Box
function renderContactInfo() {
  const p = studentData.profile;
  document.getElementById('contact-email').innerText = p.email || 'aarav.sharma@example.com';
  document.getElementById('contact-email').href = `mailto:${p.email || 'aarav.sharma@example.com'}`;
  document.getElementById('contact-location').innerText = p.cityCountry;
  document.getElementById('contact-school').innerText = p.school;
}

// ==========================================================================
// 3. Setup Events (Drawer, Theme, Lightbox, Form Validation)
// ==========================================================================

function setupEventListeners() {
  // Theme Toggle Button
  const themeBtn = document.getElementById('themeToggleBtn');
  themeBtn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    document.body.classList.toggle('light-mode', !isDark);
    
    // Save selection
    localStorage.setItem('gema_theme', isDark ? 'dark' : 'light');
    
    // Update button icon
    themeBtn.innerHTML = isDark 
      ? '<i class="fa-solid fa-sun text-orange"></i>' 
      : '<i class="fa-solid fa-moon"></i>';
      
    showToast('Theme Changed', `Switched to ${isDark ? 'Dark' : 'Light'} Mode.`);
  });

  // Portal Manager Drawer Toggle
  const adminToggleBtn = document.getElementById('adminToggleBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const adminDrawer = document.getElementById('adminDrawer');

  adminToggleBtn.addEventListener('click', () => {
    adminDrawer.classList.toggle('open');
  });

  closeDrawerBtn.addEventListener('click', () => {
    adminDrawer.classList.remove('open');
  });

  // Close drawer if clicking outside on desktop
  document.addEventListener('mousedown', (e) => {
    if (adminDrawer.classList.contains('open') && 
        !adminDrawer.contains(e.target) && 
        !adminToggleBtn.contains(e.target)) {
      adminDrawer.classList.remove('open');
    }
  });

  // Mobile Hamburger menu toggle
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Close mobile nav when clicking links
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburgerBtn.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });

  // Testimonials Slider controls
  document.getElementById('testimonialPrev').addEventListener('click', () => {
    goToTestimonial(activeTestimonialIndex - 1);
    resetTestimonialTimer();
  });
  document.getElementById('testimonialNext').addEventListener('click', () => {
    goToTestimonial(activeTestimonialIndex + 1);
    resetTestimonialTimer();
  });

  // Project Filter clicks
  const filterContainer = document.getElementById('project-filters-container');
  filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      filterContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.getAttribute('data-filter'));
    });
  });

  // Lightbox Close
  document.getElementById('lightboxCloseBtn').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrevBtn').addEventListener('click', () => navigateLightbox(-1));
  document.getElementById('lightboxNextBtn').addEventListener('click', () => navigateLightbox(1));
  
  // Close lightbox clicking backdrop
  document.getElementById('lightboxModal').addEventListener('click', (e) => {
    if (e.target.id === 'lightboxModal') closeLightbox();
  });

  // Keyboard navigation for lightbox
  document.addEventListener('keydown', (e) => {
    const lb = document.getElementById('lightboxModal');
    if (lb.classList.contains('open')) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowRight') navigateLightbox(1);
      else if (e.key === 'ArrowLeft') navigateLightbox(-1);
    }
  });

  // Contact Form Submission & Validation
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateContactForm()) {
      // Success
      showToast('Message Sent!', 'Thank you! Your message has been submitted to the GEMA Database.');
      contactForm.reset();
      contactForm.querySelectorAll('.form-group').forEach(fg => fg.classList.remove('has-error'));
    }
  });

  // Blog read close button
  document.getElementById('blogDrawerCloseBtn').addEventListener('click', closeBlogDrawer);
  document.getElementById('blogDrawerOverlay').addEventListener('click', closeBlogDrawer);

  // Admin Drawer tabs menu
  const drawerTabsMenu = document.getElementById('drawerTabsMenu');
  const drawerPanels = document.querySelectorAll('.drawer-panel');
  drawerTabsMenu.querySelectorAll('.drawer-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      drawerTabsMenu.querySelectorAll('.drawer-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const panelId = btn.getAttribute('data-panel');
      drawerPanels.forEach(p => {
        p.classList.remove('active');
        if (p.id === panelId) p.classList.add('active');
      });
    });
  });

  // Admin Forms Submissions
  setupAdminFormHandlers();
}

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark-mode', isDark);
  document.body.classList.toggle('light-mode', !isDark);
  
  const themeBtn = document.getElementById('themeToggleBtn');
  themeBtn.innerHTML = isDark 
    ? '<i class="fa-solid fa-sun text-orange"></i>' 
    : '<i class="fa-solid fa-moon"></i>';
}

// ==========================================================================
// 4. Interactive Lightbox, Blog Drawer, Toast & Mock launch
// ==========================================================================

let activeLightboxIndex = 0;

function openLightbox(index) {
  const lb = document.getElementById('lightboxModal');
  const img = document.getElementById('lightboxImage');
  const paper = document.getElementById('certificatePaper');
  const title = document.getElementById('lightboxTitle');
  const tag = document.getElementById('lightboxTag');
  const certs = studentData.certificates || [];
  
  if (certs.length === 0) return;

  activeLightboxIndex = index;
  const cert = certs[index];
  
  tag.innerText = cert.type;
  title.innerText = cert.title;
  
  if (cert.type === 'Medal') {
    // Show static image, hide HTML certificate paper
    img.style.display = 'block';
    if (paper) paper.style.display = 'none';
    img.src = cert.image;
    img.alt = cert.title;
  } else {
    // Show HTML certificate paper, hide static image
    img.style.display = 'none';
    if (paper) {
      paper.style.display = 'flex';
      
      // Dynamic details filling
      document.getElementById('certRecipient').innerText = studentData.profile.fullName;
      
      // Extract year from achievements or default to 2026
      let certYear = '2026';
      // Find matching competition year
      const matchAch = (studentData.achievements || []).find(a => cert.title.toLowerCase().includes(a.competition.toLowerCase()) || a.competition.toLowerCase().includes(cert.title.toLowerCase().split(' - ')[0].toLowerCase()));
      if (matchAch) certYear = matchAch.year;

      let certText = '';
      if (cert.type === 'Certificate') {
        const titleParts = cert.title.split(' - ');
        certText = `For outstanding achievements and demonstrating exemplary academic excellence in the field of study, particularly in the <strong>${titleParts[0]}</strong>, earning the <strong>${titleParts[1] || 'Award of Excellence'}</strong> at the ${studentData.profile.grade} tier in the year ${certYear}.`;
      } else if (cert.type === 'Award') {
        const titleParts = cert.title.split(' - ');
        certText = `Presented in recognition of outstanding scientific curiosity, innovation, and leadership. Recognized as a <strong>${titleParts[1] || 'Finalist'}</strong> in the <strong>${titleParts[0]}</strong> during ${studentData.profile.grade} studies in the year ${certYear}.`;
      } else {
        const titleParts = cert.title.split(' - ');
        certText = `For active engagement, participation, and valuable contributions to the GEMA student community during the <strong>${titleParts[0]}</strong>, reflecting teamwork and creative thinking in the year ${certYear}.`;
      }

      document.getElementById('certDetails').innerHTML = certText;
      document.getElementById('certGrade').innerText = studentData.profile.grade;
      document.getElementById('certSchoolName').innerText = studentData.profile.school;
      document.getElementById('certDate').innerText = `Year ${certYear}`;
    }
  }
  
  lb.classList.add('open');
  lb.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; // stop scroll
}

function printActiveCertificate() {
  const paperElement = document.getElementById('certificatePaper');
  if (!paperElement) return;
  
  const certs = studentData.certificates || [];
  const cert = certs[activeLightboxIndex];
  
  const printWindow = window.open('', '_blank');
  printWindow.document.write(`
    <html>
      <head>
        <title>Print Certificate - ${studentData.profile.fullName}</title>
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Great+Vibes&family=Inter:wght@400;500;600&family=Outfit:wght@500;600;700&display=swap" rel="stylesheet">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
        <style>
          body {
            margin: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100vh;
            background-color: #ffffff;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .certificate-paper {
            width: 900px;
            height: 640px;
            background-color: #fdfbf7;
            background-image: radial-gradient(circle, rgba(255,255,255,0.7) 0%, rgba(253,251,247,0.4) 100%);
            border: 1px solid #e5d8b7;
            padding: 3rem;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            box-sizing: border-box;
            color: #2c2512;
            font-family: 'Inter', sans-serif;
            position: relative;
          }
          .cert-border-outer {
            border: 4px double #bba054;
            height: 100%;
            width: 100%;
            padding: 3px;
            display: flex;
            flex-direction: column;
          }
          .cert-border-inner {
            border: 1px solid rgba(187, 160, 84, 0.5);
            height: 100%;
            width: 100%;
            padding: 1.8rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            text-align: center;
            position: relative;
            background-color: rgba(255, 255, 255, 0.2);
          }
          .cert-gema-logo {
            font-family: 'Outfit', sans-serif;
            font-weight: 800;
            font-size: 1.35rem;
            color: #bba054;
            letter-spacing: 0.15em;
            line-height: 1;
          }
          .cert-header {
            font-family: 'Cinzel', serif;
            font-size: 2.1rem;
            font-weight: 700;
            color: #2c2512;
            letter-spacing: 0.04em;
          }
          .cert-subheader {
            font-size: 0.85rem;
            text-transform: uppercase;
            letter-spacing: 0.15em;
            color: #6b5d38;
            font-weight: 600;
          }
          .cert-recipient-name {
            font-family: 'Great Vibes', cursive;
            font-size: 3.8rem;
            color: #1e1b10;
            line-height: 1.1;
          }
          .cert-subheader2 {
            font-size: 0.9rem;
            font-weight: 600;
            color: #6b5d38;
          }
          .cert-details {
            font-size: 0.95rem;
            line-height: 1.6;
            max-width: 85%;
            color: #4a4023;
          }
          .cert-footer {
            width: 100%;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
          }
          .cert-signature {
            width: 160px;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .sig-name {
            font-family: 'Great Vibes', cursive;
            font-size: 1.6rem;
            color: #4a4023;
            height: 30px;
            line-height: 1;
          }
          .sig-line {
            width: 100%;
            border-top: 1px solid #bba054;
          }
          .cert-signature span {
            font-size: 0.7rem;
            text-transform: uppercase;
            color: #6b5d38;
            letter-spacing: 0.05em;
            margin-top: 0.25rem;
            font-weight: 600;
          }
          .cert-date-seal {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.2rem;
          }
          .seal-container {
            width: 55px;
            height: 55px;
            background-color: #bba054;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #ffffff;
            font-size: 1.4rem;
            box-shadow: 0 4px 10px rgba(187, 160, 84, 0.3);
            position: relative;
          }
          .seal-container::before {
            content: '';
            position: absolute;
            width: 49px;
            height: 49px;
            border: 1px dashed rgba(255,255,255,0.5);
            border-radius: 50%;
          }
          .cert-date-seal span {
            font-size: 0.75rem;
            font-weight: 700;
            color: #6b5d38;
          }
          @media print {
            body {
              background-color: #ffffff;
            }
            .certificate-paper {
              box-shadow: none;
              border: none;
            }
          }
        </style>
      </head>
      <body>
        <div class="certificate-paper">
          <div class="cert-border-outer">
            <div class="cert-border-inner">
              ${document.getElementById('certificatePaper').querySelector('.cert-border-inner').innerHTML}
            </div>
          </div>
        </div>
        <script>
          window.onload = function() {
            window.print();
            setTimeout(function() { window.close(); }, 500);
          }
        <\/script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

function closeLightbox() {
  const lb = document.getElementById('lightboxModal');
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function navigateLightbox(direction) {
  const certs = studentData.certificates || [];
  if (certs.length === 0) return;

  let newIndex = activeLightboxIndex + direction;
  if (newIndex >= certs.length) newIndex = 0;
  if (newIndex < 0) newIndex = certs.length - 1;

  openLightbox(newIndex);
}

function openBlogDrawer(blogId) {
  const drawer = document.getElementById('blogDrawer');
  const blogs = studentData.blogs || [];
  const blog = blogs.find(b => b.id === blogId);
  const p = studentData.profile;

  if (!blog) return;

  document.getElementById('drawer-blog-date').innerText = blog.date;
  document.getElementById('drawer-blog-readtime').innerText = blog.readTime;
  document.getElementById('drawer-blog-title').innerText = blog.title;
  
  const authorImg = document.getElementById('drawer-blog-author-photo');
  authorImg.src = p.photo || 'assets/student-photo.png';
  authorImg.alt = p.fullName;
  
  document.getElementById('drawer-blog-author-name').innerText = p.fullName;
  document.getElementById('drawer-blog-content').innerHTML = `<p>${blog.content.split('\n\n').join('</p><p>')}</p>`;

  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeBlogDrawer() {
  const drawer = document.getElementById('blogDrawer');
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function showToast(title, msg) {
  const toast = document.getElementById('toastNotification');
  document.getElementById('toastTitle').innerText = title;
  document.getElementById('toastMessage').innerText = msg;
  
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4500);
}

function mockProjectDemo(e, title) {
  e.preventDefault();
  showToast('Launching Demo...', `Preparing workspace simulation for: "${title}".`);
}

// Contact Form validation
function validateContactForm() {
  let isValid = true;
  const name = document.getElementById('form-name');
  const email = document.getElementById('form-email');
  const subject = document.getElementById('form-subject');
  const msg = document.getElementById('form-message');

  const setError = (element, show) => {
    const grp = element.closest('.form-group');
    if (show) {
      grp.classList.add('has-error');
      isValid = false;
    } else {
      grp.classList.remove('has-error');
    }
  };

  setError(name, name.value.trim() === '');
  setError(subject, subject.value.trim() === '');
  setError(msg, msg.value.trim() === '');
  
  // Email format verification
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  setError(email, !emailRegex.test(email.value.trim()));

  return isValid;
}

// Helper formatting functions
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

// ==========================================================================
// 5. Scroll Animations (Counters, Header indicator, Nav Highlights)
// ==========================================================================

function setupScrollAnimations() {
  // Header blur changes and Scroll Progress Bar
  const header = document.querySelector('.app-header');
  const scrollProg = document.getElementById('scrollProgress');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Header shadow addition
    if (scrollPos > 30) {
      header.style.boxShadow = 'var(--shadow-md)';
    } else {
      header.style.boxShadow = 'none';
    }

    // Progress bar width
    if (docHeight > 0) {
      const scrolled = (scrollPos / docHeight) * 100;
      scrollProg.style.width = `${scrolled}%`;
    }
    
    // Highlight Active Nav link based on scrolling section position
    highlightActiveNav();
  });

  // IntersectionObserver for elements fade-in-up
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const animationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show-timeline-item'); // for timeline
        entry.target.classList.add('show-fade-in'); // generic fallback
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Bind to timeline cards
  document.querySelectorAll('.timeline-item').forEach(item => {
    animationObserver.observe(item);
  });

  // Statistics counter animations
  const statsSection = document.getElementById('stats-container');
  let countersAnimated = false;

  const statsObserver = new IntersectionObserver((entries, observer) => {
    const [entry] = entries;
    if (entry.isIntersecting && !countersAnimated) {
      animateStats();
      countersAnimated = true;
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.3 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }
}

function animateStats() {
  const nums = document.querySelectorAll('.stat-num');
  nums.forEach(num => {
    const target = +num.getAttribute('data-target');
    const isPercentage = num.id === 'stat-percentage';
    let count = 0;
    const duration = 1500; // 1.5s
    const steps = 60;
    const increment = target / steps;
    const intervalTime = duration / steps;
    
    const counter = setInterval(() => {
      count += increment;
      if (count >= target) {
        num.innerText = isPercentage ? `${target}%` : target;
        clearInterval(counter);
      } else {
        num.innerText = isPercentage ? `${Math.floor(count)}%` : Math.floor(count);
      }
    }, intervalTime);
  });
}

function highlightActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollPos = window.scrollY + 120; // offset for sticky header

  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');
    
    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

// ==========================================================================
// 6. Portal Manager (Admin Form Handlers & Dynamic row additions)
// ==========================================================================

function populateAdminForms() {
  const p = studentData.profile;
  const adminProfForm = document.getElementById('adminProfileForm');

  // Panel 1: Profile info fields
  adminProfForm.querySelector('[name="fullName"]').value = p.fullName;
  adminProfForm.querySelector('[name="grade"]').value = p.grade;
  adminProfForm.querySelector('[name="school"]').value = p.school;
  adminProfForm.querySelector('[name="cityCountry"]').value = p.cityCountry;
  adminProfForm.querySelector('[name="dob"]').value = p.dob;
  adminProfForm.querySelector('[name="careerGoal"]').value = p.careerGoal;
  adminProfForm.querySelector('[name="introduction"]').value = p.introduction;
  adminProfForm.querySelector('[name="aboutMe"]').value = p.aboutMe;
  adminProfForm.querySelector('[name="hobbies"]').value = (studentData.hobbies || []).join(', ');
  adminProfForm.querySelector('[name="interests"]').value = (studentData.interests || []).join(', ');

  // Panel 2: Academics Dynamic builder
  buildAdminAcademicsList();

  // Panel 3: Clubs list
  buildAdminClubsList();

  // Panel 4: Projects list
  buildAdminProjectsList();

  // Panel 5: Achievements timeline list
  buildAdminAchievementsList();

  // Panel 6: Blogs and Testimonials list
  buildAdminBlogsList();
}

// DYNAMIC BUILDERS FOR DOCK LISTS
function buildAdminAcademicsList() {
  const list = document.getElementById('admin-subjects-list');
  list.innerHTML = '';
  
  const subjects = studentData.academics.subjects || [];
  subjects.forEach((sub, idx) => {
    const card = document.createElement('div');
    card.className = 'admin-list-card';
    card.innerHTML = `
      <button type="button" class="remove-item-btn" onclick="removeSubjectRow(${idx})"><i class="fa-solid fa-trash-can"></i></button>
      <div class="form-grid-2">
        <div class="form-group-admin">
          <label>Subject Name</label>
          <input type="text" value="${sub.name}" data-idx="${idx}" class="subject-name-input" required>
        </div>
        <div class="form-group-admin">
          <label>Grade achieved</label>
          <select data-idx="${idx}" class="subject-grade-select">
            <option value="A+" ${sub.grade === 'A+' ? 'selected' : ''}>A+</option>
            <option value="A" ${sub.grade === 'A' ? 'selected' : ''}>A</option>
            <option value="B+" ${sub.grade === 'B+' ? 'selected' : ''}>B+</option>
            <option value="B" ${sub.grade === 'B' ? 'selected' : ''}>B</option>
            <option value="C" ${sub.grade === 'C' ? 'selected' : ''}>C</option>
            <option value="D" ${sub.grade === 'D' ? 'selected' : ''}>D</option>
          </select>
        </div>
      </div>
    `;
    list.appendChild(card);
  });
}

function removeSubjectRow(idx) {
  studentData.academics.subjects.splice(idx, 1);
  buildAdminAcademicsList();
}

function buildAdminClubsList() {
  const list = document.getElementById('admin-clubs-list');
  list.innerHTML = '';
  const clubs = studentData.clubs || [];
  
  clubs.forEach((club, idx) => {
    const card = document.createElement('div');
    card.className = 'admin-list-card';
    card.innerHTML = `
      <div class="form-grid-2">
        <div class="form-group-admin">
          <label>Club Name</label>
          <input type="text" value="${club.name}" id="club-name-${idx}" readonly>
        </div>
        <div class="form-group-admin">
          <label>Duration</label>
          <input type="text" value="${club.duration}" id="club-duration-${idx}">
        </div>
      </div>
      <div class="form-group-admin">
        <label>Description</label>
        <textarea id="club-desc-${idx}" rows="2">${club.description}</textarea>
      </div>
      <div class="form-group-admin">
        <label>Accomplishments (Comma Separated)</label>
        <input type="text" value="${(club.achievements || []).join(', ')}" id="club-achievements-${idx}">
      </div>
    `;
    list.appendChild(card);
  });
}

function buildAdminProjectsList() {
  const list = document.getElementById('admin-projects-list');
  list.innerHTML = '';
  
  const projs = studentData.projects || [];
  projs.forEach((p, idx) => {
    const card = document.createElement('div');
    card.className = 'admin-list-card';
    card.innerHTML = `
      <button type="button" class="remove-item-btn" onclick="removeProjectRow(${idx})"><i class="fa-solid fa-trash-can"></i></button>
      <div class="form-grid-2">
        <div class="form-group-admin">
          <label>Project Title</label>
          <input type="text" value="${p.title}" data-idx="${idx}" class="proj-title-input" required>
        </div>
        <div class="form-group-admin">
          <label>Category</label>
          <select data-idx="${idx}" class="proj-category-select">
            <option value="Science" ${p.category === 'Science' ? 'selected' : ''}>Science</option>
            <option value="Games" ${p.category === 'Games' ? 'selected' : ''}>Games</option>
            <option value="Web" ${p.category === 'Web' ? 'selected' : ''}>Web</option>
          </select>
        </div>
      </div>
      <div class="form-group-admin">
        <label>Short Description</label>
        <input type="text" value="${p.description}" data-idx="${idx}" class="proj-desc-input" required>
      </div>
      <div class="form-group-admin">
        <label>Bullet Points (Comma Separated)</label>
        <textarea data-idx="${idx}" class="proj-bullets-input" rows="2">${(p.details || []).join(', ')}</textarea>
      </div>
    `;
    list.appendChild(card);
  });
}

function removeProjectRow(idx) {
  studentData.projects.splice(idx, 1);
  buildAdminProjectsList();
}

function buildAdminAchievementsList() {
  const list = document.getElementById('admin-achievements-list');
  list.innerHTML = '';
  
  const achs = studentData.achievements || [];
  achs.forEach((ach, idx) => {
    const card = document.createElement('div');
    card.className = 'admin-list-card';
    card.innerHTML = `
      <button type="button" class="remove-item-btn" onclick="removeAchievementRow(${idx})"><i class="fa-solid fa-trash-can"></i></button>
      <div class="form-group-admin">
        <label>Competition Name</label>
        <input type="text" value="${ach.competition}" data-idx="${idx}" class="ach-comp-input" required>
      </div>
      <div class="form-grid-2">
        <div class="form-group-admin">
          <label>Result / Place</label>
          <input type="text" value="${ach.result}" data-idx="${idx}" class="ach-result-input" placeholder="Gold Medal / Participation" required>
        </div>
        <div class="form-group-admin">
          <label>Year Achieved</label>
          <input type="text" value="${ach.year}" data-idx="${idx}" class="ach-year-input" placeholder="2025" required>
        </div>
      </div>
    `;
    list.appendChild(card);
  });
}

function removeAchievementRow(idx) {
  studentData.achievements.splice(idx, 1);
  buildAdminAchievementsList();
}

function buildAdminBlogsList() {
  // Blogs
  const bList = document.getElementById('admin-blogs-list');
  bList.innerHTML = '';
  const blogs = studentData.blogs || [];
  blogs.forEach((b, idx) => {
    const card = document.createElement('div');
    card.className = 'admin-list-card';
    card.innerHTML = `
      <div class="form-group-admin">
        <label>Blog Title</label>
        <input type="text" value="${b.title}" id="blog-title-${idx}" required>
      </div>
      <div class="form-group-admin">
        <label>Excerpt Summary</label>
        <input type="text" value="${b.excerpt}" id="blog-excerpt-${idx}" required>
      </div>
      <div class="form-group-admin">
        <label>Article Body</label>
        <textarea id="blog-content-${idx}" rows="4" required>${b.content}</textarea>
      </div>
    `;
    bList.appendChild(card);
  });

  // Testimonials
  const tList = document.getElementById('admin-testimonials-list');
  tList.innerHTML = '';
  const tests = studentData.testimonials || [];
  tests.forEach((t, idx) => {
    const card = document.createElement('div');
    card.className = 'admin-list-card';
    card.innerHTML = `
      <div class="form-grid-2">
        <div class="form-group-admin">
          <label>Feedback Author</label>
          <input type="text" value="${t.author}" id="test-author-${idx}" required>
        </div>
        <div class="form-group-admin">
          <label>Relation / Role</label>
          <input type="text" value="${t.relation}" id="test-relation-${idx}" required>
        </div>
      </div>
      <div class="form-group-admin">
        <label>Feedback Text</label>
        <textarea id="test-text-${idx}" rows="3" required>${t.text}</textarea>
      </div>
    `;
    tList.appendChild(card);
  });
}


// SAVE ACTIONS & FORM SUBMIT HANDLERS
function setupAdminFormHandlers() {
  // Panel 1: Profile Submit
  document.getElementById('adminProfileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    
    studentData.profile.fullName = fd.get('fullName');
    studentData.profile.grade = fd.get('grade');
    studentData.profile.school = fd.get('school');
    studentData.profile.cityCountry = fd.get('cityCountry');
    studentData.profile.dob = fd.get('dob');
    studentData.profile.careerGoal = fd.get('careerGoal');
    studentData.profile.introduction = fd.get('introduction');
    studentData.profile.aboutMe = fd.get('aboutMe');
    
    // Comma splits
    studentData.hobbies = fd.get('hobbies').split(',').map(s => s.trim()).filter(s => s !== '');
    studentData.interests = fd.get('interests').split(',').map(s => s.trim()).filter(s => s !== '');
    
    saveActiveData();
  });

  // Add row clicks
  document.getElementById('addSubjectBtn').addEventListener('click', () => {
    studentData.academics.subjects.push({ name: 'New Subject', grade: 'A' });
    buildAdminAcademicsList();
  });

  document.getElementById('addProjectBtn').addEventListener('click', () => {
    studentData.projects.push({
      title: 'New Project',
      category: 'Science',
      image: 'assets/irrigation-project.png',
      tags: ['Innovation'],
      description: 'Brief description of the project achievements.',
      details: ['Accomplished point A.', 'Accomplished point B.']
    });
    buildAdminProjectsList();
  });

  document.getElementById('addAchievementBtn').addEventListener('click', () => {
    studentData.achievements.push({
      competition: 'New Olympiad Competition',
      result: 'Gold Medal',
      year: '2026',
      type: 'gold'
    });
    buildAdminAchievementsList();
  });

  // Panel 2: Academics Save
  document.getElementById('adminAcademicsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const subNames = e.target.querySelectorAll('.subject-name-input');
    const subGrades = e.target.querySelectorAll('.subject-grade-select');
    
    const newSubjects = [];
    let gradeSum = 0;
    
    // Scale standard GPA to percentage roughly for dynamic demonstration
    const gradeWeight = { 'A+': 98, 'A': 92, 'B+': 85, 'B': 78, 'C': 70, 'D': 60 };

    subNames.forEach((input, i) => {
      const name = input.value.trim();
      const grade = subGrades[i].value;
      newSubjects.push({ name, grade });
      gradeSum += (gradeWeight[grade] || 90);
    });

    studentData.academics.subjects = newSubjects;
    
    // Recalculate average percentage
    if (newSubjects.length > 0) {
      studentData.academics.overallPercentage = Math.round(gradeSum / newSubjects.length);
      studentData.stats.academicPercentage = studentData.academics.overallPercentage;
    }

    saveActiveData();
  });

  // Panel 3: Clubs Save
  document.getElementById('adminClubsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    studentData.clubs.forEach((club, idx) => {
      club.duration = document.getElementById(`club-duration-${idx}`).value.trim();
      club.description = document.getElementById(`club-desc-${idx}`).value.trim();
      
      const achsText = document.getElementById(`club-achievements-${idx}`).value;
      club.achievements = achsText.split(',').map(s => s.trim()).filter(s => s !== '');
    });
    
    // Update stats club count
    studentData.stats.clubsCount = studentData.clubs.length;

    saveActiveData();
  });

  // Panel 4: Projects Save
  document.getElementById('adminProjectsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const cards = e.target.querySelectorAll('.admin-list-card');
    
    const newProjects = [];
    cards.forEach((card, idx) => {
      const title = card.querySelector('.proj-title-input').value.trim();
      const category = card.querySelector('.proj-category-select').value;
      const description = card.querySelector('.proj-desc-input').value.trim();
      const bulletsText = card.querySelector('.proj-bullets-input').value;
      
      const details = bulletsText.split(',').map(s => s.trim()).filter(s => s !== '');
      
      // Auto tag based on category
      const tags = [category];
      if (category === 'Science') tags.push('Arduino');
      else if (category === 'Games') tags.push('Scratch');
      else if (category === 'Web') tags.push('HTML/CSS');

      // Use corresponding default assets
      let image = 'assets/irrigation-project.png';
      if (category === 'Games') image = 'assets/scratch-game.png';
      else if (category === 'Web') image = 'assets/climate-website.png';

      newProjects.push({
        id: `project-${idx}`,
        title,
        category,
        image,
        tags,
        description,
        details
      });
    });

    studentData.projects = newProjects;
    studentData.stats.projectsCount = newProjects.length;

    saveActiveData();
  });

  // Panel 5: Achievements Save
  document.getElementById('adminAchievementsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const cards = e.target.querySelectorAll('.admin-list-card');
    
    const newAchs = [];
    cards.forEach(card => {
      const competition = card.querySelector('.ach-comp-input').value.trim();
      const result = card.querySelector('.ach-result-input').value.trim();
      const year = card.querySelector('.ach-year-input').value.trim();
      
      newAchs.push({
        competition,
        result,
        year,
        type: result.toLowerCase().includes('gold') ? 'gold' : 'silver'
      });
    });

    studentData.achievements = newAchs;
    studentData.stats.awardsCount = newAchs.length;

    saveActiveData();
  });

  // Panel 6: Blogs & Testimonials Save
  document.getElementById('adminBlogsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Save Blogs
    studentData.blogs.forEach((b, idx) => {
      b.title = document.getElementById(`blog-title-${idx}`).value.trim();
      b.excerpt = document.getElementById(`blog-excerpt-${idx}`).value.trim();
      b.content = document.getElementById(`blog-content-${idx}`).value.trim();
    });

    // Save Testimonials
    studentData.testimonials.forEach((t, idx) => {
      t.author = document.getElementById(`test-author-${idx}`).value.trim();
      t.relation = document.getElementById(`test-relation-${idx}`).value.trim();
      t.text = document.getElementById(`test-text-${idx}`).value.trim();
    });

    saveActiveData();
  });

  // DATABASE TOOLS BUTTONS
  
  // 1. Export JSON File
  document.getElementById('exportDataBtn').addEventListener('click', () => {
    const filename = `${studentData.profile.fullName.replace(/\s+/g, '_')}_profile.json`;
    const jsonStr = JSON.stringify(studentData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showToast('Export Successful', `Downloaded ${filename} successfully.`);
  });

  // 2. Import JSON File
  document.getElementById('importFile').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const imported = JSON.parse(evt.target.result);
        
        // Simple verification check
        if (imported.profile && imported.profile.fullName && imported.academics) {
          studentData = imported;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(studentData));
          
          // Refresh page details
          renderPortfolio();
          populateAdminForms();
          
          showToast('Import Successful', `Loaded portfolio for ${studentData.profile.fullName}.`);
        } else {
          showToast('Import Failed', 'Invalid GEMA profile format structure.');
        }
      } catch (err) {
        console.error(err);
        showToast('Parse Error', 'Could not read JSON file structure correctly.');
      }
    };
    reader.readAsText(file);
    
    // Clear input
    e.target.value = '';
  });

  // 3. Reset Demo Data
  document.getElementById('resetDemoBtn').addEventListener('click', () => {
    if (confirm('Are you sure you want to restore the portal demonstration data (Aarav Sharma)?')) {
      localStorage.removeItem(STORAGE_KEY);
      initApp();
      showToast('Reset Complete', 'GEMA Demo template data has been restored.');
    }
  });
}
