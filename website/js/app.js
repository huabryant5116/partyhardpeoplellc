/**
 * Party Hard People LLC — Core Application Logic
 * Interactive Party Builder, Cart/Deposit Estimation, Storage & UI
 */

// Default pricing catalogue (cents) for real-time quotation ESTIMATES.
// Final pricing is always a custom quote reviewed by the owner. Most parties: $400–$800.
// Equipment we own and rent: tables, chairs, and a PA sound system (nothing else).
// TODO(owner): confirm table/chair/PA rental rates.
const CATALOG = {
  entertainment: {
    'dj-party': { name: 'Live Singing & Dance Party Host (2 hrs, PA + mics included)', basePriceCents: 40000 },
    'party-games': { name: 'Party Games & Dance Contests (included)', basePriceCents: 0 },
    'karaoke-jam': { name: 'Sing-Along & Karaoke on Our PA Mics (included)', basePriceCents: 0 },
    'party-mc': { name: 'Party Planning Help (full planning priced in your custom quote)', basePriceCents: 0 }
  },
  rentals: {
    // maxQty = what Bryant actually owns (business/BUSINESS_PROFILE.md)
    'tables': { name: '6ft Folding Tables', unitPriceCents: 1200, maxQty: 10 },
    'chairs': { name: 'Folding Chairs', unitPriceCents: 300, maxQty: 100 },
    'sound-system': { name: 'PA Sound System & Mic (rental only, no host)', unitPriceCents: 15000, maxQty: 1 }
  }
};

const DEFAULT_DEPOSIT_PCT = 25; // PRD specified 25% deposit

// State container
let partyState = {
  step: 1,
  eventVibe: 'kids',
  eventType: 'birthday',
  eventDate: '',
  startTime: '13:00',
  endTime: '16:00',
  address: '',
  venueType: 'outdoor',
  childrenCount: 15,
  ageRanges: ['4-7'],
  estimatedGuests: 25,
  entertainment: ['dj-party', 'party-games'],
  rentals: {
    'tables': 4,
    'chairs': 16,
    'sound-system': 0
  },
  theme: '',
  budget: 'standard',
  notes: '',
  contactName: '',
  contactEmail: '',
  contactPhone: '',
  contactMethod: 'email',
  referral: 'google'
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  loadSavedState();
  initFaqAccordion();
  initCookieConsent();
  initPartyBuilder();
  checkUrlVibeParams();
  updateSummarySidebar();
  initCelebrationQuoteCarousel();
});

// Vibe & Event Experience Master Catalog
const PARTY_EXPERIENCES = {
  // Kids & Youth
  'birthday': { vibe: 'kids', label: '🎈 Kids Birthday Party (Ages 1–12)', page: 'experience-kids.html', desc: 'Live singing and dancing, freeze dance, musical statues, and party games led by a high-energy host, with music on our own PA system.' },
  'school': { vibe: 'kids', label: '🎈 School Event or Daycare Field Day', page: 'experience-kids.html', desc: 'Group games and dance breaks for big groups of kids, plus tables, chairs, and PA sound for announcements.' },
  'toddler': { vibe: 'kids', label: '🎈 Toddler & Little Ones Celebration', page: 'experience-kids.html', desc: 'Gentle sing-along songs, movement games, and a calm pace made for ages 1–4.' },
  'preteen': { vibe: 'kids', label: '🎈 Pre-Teen Dance Party', page: 'experience-kids.html', desc: 'Dance battles, sing-along karaoke on our PA mics, and radio-clean hits for ages 9–12.' },

  // Adult Social & Milestones
  'milestone': { vibe: 'adult', label: '🍸 Milestone Birthday (21st, 30th, 40th, 50th)', page: 'experience-adults.html', desc: 'A live host to sing, get the dance floor going, and run toasts, with music on our PA system.' },
  'karaoke-lounge': { vibe: 'adult', label: '🍸 Backyard Karaoke & Sing-Along Night', page: 'experience-adults.html', desc: 'Our PA system and microphones with a host who sings with your guests and keeps the night moving.' },
  'cocktail': { vibe: 'adult', label: '🍸 Backyard Get-Together & Patio Sound', page: 'experience-adults.html', desc: 'PA sound for music and toasts, plus tables and chairs for your guests.' },
  'nightclub': { vibe: 'adult', label: '🍸 Dance Party at Home', page: 'experience-adults.html', desc: 'A live singing and dancing host with clean, upbeat music on our PA system.' },

  // Corporate & Brand Events
  'corporate-picnic': { vibe: 'corporate', label: '🏢 Company Picnic (Family Day)', page: 'experience-corporate.html', desc: 'A games and dance host for employees\' kids, PA sound for announcements, and tables and chairs.' },
  'corporate-keynote': { vibe: 'corporate', label: '🏢 Outdoor Announcements & PA Sound', page: 'experience-corporate.html', desc: 'Our PA system and microphone for speeches, raffles, and announcements, with a host or MC if you want one.' },
  'holiday-gala': { vibe: 'corporate', label: '🏢 Corporate Holiday Party', page: 'experience-corporate.html', desc: 'A live host and MC to sing, lead games, and run the program, with music on our PA system.' },
  'team-building': { vibe: 'corporate', label: '🏢 Team Appreciation & Field Games', page: 'experience-corporate.html', desc: 'Organized team games and friendly competitions run by a high-energy host.' },

  // Community & Festivals
  'community': { vibe: 'community', label: '🎪 Community / HOA Block Party', page: 'experience-community.html', desc: 'A live games and dance host, PA sound, and tables and chairs for your neighbors.' },
  'school-festival': { vibe: 'community', label: '🎪 School PTA Carnival & Fundraiser', page: 'experience-community.html', desc: 'A live games host and MC, PA sound for announcements, and volunteer-friendly coordination.' },
  'church-festival': { vibe: 'community', label: '🎪 Church & Family Festival', page: 'experience-community.html', desc: 'Family-friendly music and sing-alongs, lawn games, PA sound, and seating.' },
  'family-reunion': { vibe: 'community', label: '🎪 Family Reunion & Gathering', page: 'experience-community.html', desc: 'A multi-generational music and games host, plus tables and chairs for everyone.' }
};

// Dropdown handler for Party Builder
function handlePartyExperienceDropdown(eventType) {
  partyState.eventType = eventType;
  const exp = PARTY_EXPERIENCES[eventType] || { vibe: 'kids', label: 'Custom Celebration', page: 'experience-kids.html', desc: '' };
  partyState.eventVibe = exp.vibe;
  
  const badgeLabel = document.getElementById('vibe-badge-label');
  if (badgeLabel) {
    badgeLabel.textContent = exp.label;
    if (exp.vibe === 'adult') {
      badgeLabel.className = 'badge';
      badgeLabel.style.background = '#FCE4EA';
      badgeLabel.style.color = '#BE3455';
    } else if (exp.vibe === 'corporate') {
      badgeLabel.className = 'badge';
      badgeLabel.style.background = '#DDF4F6';
      badgeLabel.style.color = '#0A6B74';
    } else if (exp.vibe === 'community') {
      badgeLabel.className = 'badge';
      badgeLabel.style.background = '#EAF7DA';
      badgeLabel.style.color = '#3F7D20';
    } else {
      badgeLabel.className = 'badge badge-coral';
      badgeLabel.style.background = '';
      badgeLabel.style.color = '';
    }
  }
  saveState();
}

// Dropdown handler for Landing Page
function handleLandingDropdownChange(val) {
  const exp = PARTY_EXPERIENCES[val];
  if (!exp) return;

  const descElem = document.getElementById('landing-dropdown-desc');
  if (descElem) descElem.textContent = exp.desc;

  const btnDetails = document.getElementById('landing-dropdown-btn-details');
  if (btnDetails) btnDetails.href = exp.page;

  const btnQuote = document.getElementById('landing-dropdown-btn-quote');
  if (btnQuote) {
    btnQuote.onclick = () => {
      const typeSelect = document.getElementById('pb-event-type');
      if (typeSelect) {
        typeSelect.value = val;
        handlePartyExperienceDropdown(val);
      }
      const builderSection = document.getElementById('party-builder');
      if (builderSection) builderSection.scrollIntoView({ behavior: 'smooth' });
    };
  }
}

// Hero Quick Selector Data & Switcher
const HERO_VIBE_PREVIEWS = {
  kids: {
    title: '🎈 Kids & Youth Birthday Packages (Ages 1–12)',
    desc: 'A high-energy host who sings and dances with the kids, freeze dance and party games, music on our own PA system, plus tables and chairs. Most parties $400–$800.',
    quoteType: 'birthday',
    quoteBtnText: 'Build Kids Quote →',
    quoteColor: '#B45309',
    pageUrl: 'experience-kids.html'
  },
  adult: {
    title: '🍸 Adult Milestones & Sing-Along Nights',
    desc: 'Milestone birthdays and backyard nights with a live singing host, sing-along karaoke on our PA mics, and tables and chairs. We keep the volume neighbor-friendly.',
    quoteType: 'milestone',
    quoteBtnText: 'Build Adult Social Quote →',
    quoteColor: '#BE3455',
    pageUrl: 'experience-adults.html'
  },
  corporate: {
    title: '🏢 Company Picnics & Holiday Parties',
    desc: 'Family days, employee appreciation, and holiday parties: a live host and MC, kids\' games, PA sound for announcements, plus tables and chairs. W-9 available on request.',
    quoteType: 'corporate-picnic',
    quoteBtnText: 'Build Corporate Quote →',
    quoteColor: '#0A6B74',
    pageUrl: 'experience-corporate.html'
  },
  community: {
    title: '🎪 Community Festivals & School Carnivals',
    desc: 'School PTA carnivals, church family days, and neighborhood HOA block parties: a live games host, PA sound, tables and chairs, and volunteer-friendly coordination.',
    quoteType: 'community',
    quoteBtnText: 'Build Festival Quote →',
    quoteColor: '#3F7D20',
    pageUrl: 'experience-community.html'
  }
};

function switchLandingHeroVibe(vibeKey) {
  const data = HERO_VIBE_PREVIEWS[vibeKey] || HERO_VIBE_PREVIEWS.kids;
  ['kids', 'adult', 'corporate', 'community'].forEach(v => {
    const tab = document.getElementById(`vibe-tab-${v}`);
    if (tab) {
      if (v === vibeKey) {
        tab.style.border = `2px solid ${data.quoteColor}`;
        tab.style.background = v === 'kids' ? '#FFF5E6' : v === 'adult' ? '#FCE4EA' : v === 'corporate' ? '#DDF4F6' : '#EAF7DA';
      } else {
        tab.style.border = '1px solid var(--border-subtle)';
        tab.style.background = '#FFFFFF';
      }
    }
  });

  const titleEl = document.getElementById('vibe-preview-title');
  const descEl = document.getElementById('vibe-preview-desc');
  const quoteBtn = document.getElementById('vibe-preview-btn-quote');
  const pageBtn = document.getElementById('vibe-preview-btn-page');

  if (titleEl) titleEl.textContent = data.title;
  if (descEl) descEl.textContent = data.desc;
  if (pageBtn) pageBtn.href = data.pageUrl;
  if (quoteBtn) {
    quoteBtn.textContent = data.quoteBtnText;
    quoteBtn.style.background = data.quoteColor;
    quoteBtn.style.borderColor = data.quoteColor;
    quoteBtn.onclick = (e) => {
      e.preventDefault();
      const typeSelect = document.getElementById('pb-event-type');
      if (typeSelect) {
        typeSelect.value = data.quoteType;
        handlePartyExperienceDropdown(data.quoteType);
      }
      const builderSection = document.getElementById('party-builder');
      if (builderSection) builderSection.scrollIntoView({ behavior: 'smooth' });
    };
  }
}

// URL query parameter loader
function checkUrlVibeParams() {
  const urlParams = new URLSearchParams(window.location.search);
  const vibe = urlParams.get('vibe');
  const typeSelect = document.getElementById('pb-event-type');

  if (vibe) {
    // Map vibe to default type
    const vibeDefaults = {
      'kids': 'birthday',
      'adult': 'milestone',
      'corporate': 'corporate-picnic',
      'community': 'community'
    };
    const defaultType = vibeDefaults[vibe] || 'birthday';
    if (typeSelect) {
      typeSelect.value = defaultType;
      handlePartyExperienceDropdown(defaultType);
    }
    const landingSelect = document.getElementById('landing-party-experience-dropdown');
    if (landingSelect) {
      landingSelect.value = defaultType;
      handleLandingDropdownChange(defaultType);
    }
    switchLandingHeroVibe(vibe);
  }
}

// Load state from sessionStorage if available
function loadSavedState() {
  const saved = sessionStorage.getItem('php_party_state');
  if (saved) {
    try {
      partyState = { ...partyState, ...JSON.parse(saved) };
    } catch (e) {
      console.warn('Could not parse saved party state', e);
    }
  }
}

function saveState() {
  sessionStorage.setItem('php_party_state', JSON.stringify(partyState));
  updateSummarySidebar();
}

// Cookie consent
function initCookieConsent() {
  const consent = localStorage.getItem('cookie-consent');
  const bar = document.getElementById('cookie-bar');
  if (!bar) return;
  
  if (!consent) {
    setTimeout(() => {
      bar.classList.add('active');
    }, 600);
  }
  
  const acceptBtn = document.getElementById('cookie-accept');
  const declineBtn = document.getElementById('cookie-decline');
  
  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      localStorage.setItem('cookie-consent', 'accepted');
      bar.classList.remove('active');
    });
  }
  
  if (declineBtn) {
    declineBtn.addEventListener('click', () => {
      localStorage.setItem('cookie-consent', 'declined');
      bar.classList.remove('active');
    });
  }
}

// FAQ Accordion
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        items.forEach(i => i.classList.remove('open'));
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    }
  });
}

// Party Builder Logic
function initPartyBuilder() {
  const builder = document.getElementById('party-builder-form');
  if (!builder) return;

  // Bind step navigation
  document.querySelectorAll('[data-goto-step]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetStep = parseInt(e.currentTarget.getAttribute('data-goto-step'), 10);
      if (validateCurrentStep(partyState.step, targetStep)) {
        goToStep(targetStep);
      }
    });
  });

  // Bind step header nodes
  document.querySelectorAll('.step-node').forEach(node => {
    node.addEventListener('click', (e) => {
      const targetStep = parseInt(e.currentTarget.getAttribute('data-step-index'), 10);
      if (targetStep < partyState.step || validateCurrentStep(partyState.step, targetStep)) {
        goToStep(targetStep);
      }
    });
  });

  // Bind input listeners
  const bindInput = (id, key) => {
    const el = document.getElementById(id);
    if (el) {
      if (partyState[key]) el.value = partyState[key];
      el.addEventListener('input', (e) => {
        partyState[key] = e.target.value;
        const group = el.closest('.form-group');
        if (group) group.classList.remove('has-error');
        saveState();
      });
    }
  };

  bindInput('pb-event-type', 'eventType');
  bindInput('pb-event-date', 'eventDate');
  bindInput('pb-start-time', 'startTime');
  bindInput('pb-end-time', 'endTime');
  bindInput('pb-address', 'address');
  bindInput('pb-venue-type', 'venueType');
  bindInput('pb-children-count', 'childrenCount');
  bindInput('pb-guests-count', 'estimatedGuests');
  bindInput('pb-theme', 'theme');
  bindInput('pb-budget', 'budget');
  bindInput('pb-notes', 'notes');
  bindInput('pb-contact-name', 'contactName');
  bindInput('pb-contact-email', 'contactEmail');
  bindInput('pb-contact-phone', 'contactPhone');
  bindInput('pb-contact-method', 'contactMethod');
  bindInput('pb-referral', 'referral');

  // Option toggles for age groups
  document.querySelectorAll('.age-group-toggle').forEach(card => {
    const age = card.getAttribute('data-age-group');
    if (partyState.ageRanges.includes(age)) card.classList.add('selected');
    card.addEventListener('click', () => {
      card.classList.toggle('selected');
      if (card.classList.contains('selected')) {
        if (!partyState.ageRanges.includes(age)) partyState.ageRanges.push(age);
      } else {
        partyState.ageRanges = partyState.ageRanges.filter(a => a !== age);
      }
      saveState();
    });
  });

  // Option toggles for entertainment shows
  document.querySelectorAll('.show-toggle').forEach(card => {
    const key = card.getAttribute('data-show-key');
    if (partyState.entertainment.includes(key)) card.classList.add('selected');
    card.addEventListener('click', () => {
      card.classList.toggle('selected');
      if (card.classList.contains('selected')) {
        if (!partyState.entertainment.includes(key)) partyState.entertainment.push(key);
      } else {
        partyState.entertainment = partyState.entertainment.filter(s => s !== key);
      }
      saveState();
    });
  });

  // Quantity steppers for rentals
  document.querySelectorAll('.rental-stepper').forEach(stepper => {
    const rentalKey = stepper.getAttribute('data-rental-key');
    const valDisplay = stepper.querySelector('.qty-value');
    const btnDec = stepper.querySelector('.qty-dec');
    const btnInc = stepper.querySelector('.qty-inc');

    if (partyState.rentals[rentalKey] !== undefined) {
      valDisplay.textContent = partyState.rentals[rentalKey];
    }

    btnDec.addEventListener('click', () => {
      let cur = parseInt(valDisplay.textContent, 10) || 0;
      if (cur > 0) {
        cur -= 1;
        valDisplay.textContent = cur;
        partyState.rentals[rentalKey] = cur;
        saveState();
      }
    });

    btnInc.addEventListener('click', () => {
      let cur = parseInt(valDisplay.textContent, 10) || 0;
      const max = CATALOG.rentals[rentalKey] && CATALOG.rentals[rentalKey].maxQty;
      if (max && cur >= max) {
        btnInc.title = `We have ${max} available`;
        return;
      }
      cur += 1;
      valDisplay.textContent = cur;
      partyState.rentals[rentalKey] = cur;
      saveState();
    });
  });

  // Submission button
  const submitBtn = document.getElementById('pb-submit-quote');
  if (submitBtn) {
    submitBtn.addEventListener('click', handleQuoteSubmission);
  }
}

// Step navigation
function goToStep(step) {
  partyState.step = step;
  
  // Hide all step contents
  document.querySelectorAll('.builder-step-content').forEach(s => s.style.display = 'none');
  
  // Show target step
  const target = document.getElementById(`step-content-${step}`);
  if (target) target.style.display = 'block';

  // Update header step nodes
  document.querySelectorAll('.step-node').forEach(node => {
    const idx = parseInt(node.getAttribute('data-step-index'), 10);
    node.classList.remove('active', 'completed');
    if (idx === step) {
      node.classList.add('active');
    } else if (idx < step) {
      node.classList.add('completed');
    }
  });

  saveState();
}

// Form validation
function validateCurrentStep(currentStep, targetStep) {
  if (targetStep < currentStep) return true; // Always allow going back

  if (currentStep === 1) {
    const dateInput = document.getElementById('pb-event-date');
    const addressInput = document.getElementById('pb-address');

    let valid = true;
    if (!dateInput.value) {
      showFieldError(dateInput, 'Please choose an event date');
      valid = false;
    }
    if (!addressInput.value.trim()) {
      showFieldError(addressInput, 'Please enter your event city or address in SoCal');
      valid = false;
    }
    return valid;
  }

  if (currentStep === 2) {
    if (partyState.ageRanges.length === 0) {
      alert('Please select at least one age group attending.');
      return false;
    }
  }

  return true;
}

function showFieldError(input, msg) {
  const group = input.closest('.form-group');
  if (group) {
    group.classList.add('has-error');
    let errEl = group.querySelector('.form-error-msg');
    if (!errEl) {
      errEl = document.createElement('div');
      errEl.className = 'form-error-msg';
      group.appendChild(errEl);
    }
    errEl.textContent = msg;
  }
  input.focus();
}

// Calculate financial figures accurately in integer minor units (cents)
function calculateEstimate() {
  let subtotalCents = 0;

  // Entertainment total
  partyState.entertainment.forEach(k => {
    if (CATALOG.entertainment[k]) {
      subtotalCents += CATALOG.entertainment[k].basePriceCents;
    }
  });

  // Rental total
  Object.keys(partyState.rentals).forEach(k => {
    const count = partyState.rentals[k] || 0;
    if (count > 0 && CATALOG.rentals[k]) {
      subtotalCents += count * CATALOG.rentals[k].unitPriceCents;
    }
  });

  // Default deposit: 25% of subtotal using integer math
  const depositCents = Math.round(subtotalCents * (DEFAULT_DEPOSIT_PCT / 100));
  const balanceCents = subtotalCents - depositCents;

  return {
    subtotalCents,
    depositCents,
    balanceCents,
    subtotalFormatted: (subtotalCents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' }),
    depositFormatted: (depositCents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' }),
    balanceFormatted: (balanceCents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
  };
}

function updateSummarySidebar() {
  const est = calculateEstimate();
  
  const subtotalEl = document.getElementById('summary-subtotal');
  const depositEl = document.getElementById('summary-deposit');
  const balanceEl = document.getElementById('summary-balance');
  const dateEl = document.getElementById('summary-date');
  const guestsEl = document.getElementById('summary-guests');
  
  if (subtotalEl) subtotalEl.textContent = est.subtotalFormatted;
  if (depositEl) depositEl.textContent = est.depositFormatted;
  if (balanceEl) balanceEl.textContent = est.balanceFormatted;
  if (dateEl) dateEl.textContent = partyState.eventDate || 'Pending';
  if (guestsEl) guestsEl.textContent = `${partyState.childrenCount} kids / ${partyState.estimatedGuests} guests`;
}

// Local file / localhost previews have no Netlify Forms endpoint.
function isLocalPreview() {
  const host = window.location.hostname;
  return window.location.protocol === 'file:' || host === 'localhost' || host === '127.0.0.1';
}

// Flattens the Party Builder state into the fields of the hidden
// "party-inquiry" form in index.html (names must match).
function buildNetlifyInquiryFields(refCode, estimate, attribution) {
  const s = partyState;
  const rentals = Object.entries(s.rentals || {})
    .filter(([, qty]) => Number(qty) > 0)
    .map(([key, qty]) => `${key}: ${qty}`)
    .join(', ');
  return {
    'form-name': 'party-inquiry',
    'bot-field': '',
    refCode,
    contactName: s.contactName || '',
    contactEmail: s.contactEmail || '',
    contactPhone: s.contactPhone || '',
    contactMethod: s.contactMethod || '',
    eventType: s.eventType || '',
    eventDate: s.eventDate || '',
    startTime: s.startTime || '',
    endTime: s.endTime || '',
    address: s.address || '',
    venueType: s.venueType || '',
    childrenCount: String(s.childrenCount ?? ''),
    ageRanges: (s.ageRanges || []).join(', '),
    estimatedGuests: String(s.estimatedGuests ?? ''),
    entertainment: (s.entertainment || []).join(', '),
    rentals: rentals || 'none',
    theme: s.theme || '',
    budget: s.budget || '',
    notes: s.notes || '',
    referral: s.referral || '',
    estimateTotal: (estimate && estimate.subtotalFormatted) || '',
    estimateDeposit: (estimate && estimate.depositFormatted) || '',
    attribution: [attribution.source, attribution.medium, attribution.campaign, attribution.referrer]
      .filter(Boolean).join(' | ')
  };
}

// Returns true only when Netlify accepted the submission.
async function submitInquiryToNetlifyForms(refCode, estimate, attribution) {
  if (isLocalPreview()) return false;
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(buildNetlifyInquiryFields(refCode, estimate, attribution)).toString(),
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    return response.ok;
  } catch (err) {
    console.warn('Netlify Forms submission failed.', err.message);
    return false;
  }
}

// Submission handler with Serverless API dispatch & local recovery
async function handleQuoteSubmission(e) {
  if (e) e.preventDefault();

  const name = document.getElementById('pb-contact-name');
  const email = document.getElementById('pb-contact-email');
  const phone = document.getElementById('pb-contact-phone');

  let valid = true;
  if (!name || !name.value.trim()) {
    showFieldError(name, 'Please enter your full name');
    valid = false;
  }
  if (!email || !email.value.trim() || !email.value.includes('@')) {
    showFieldError(email, 'Please enter a valid email address');
    valid = false;
  }
  if (!phone || !phone.value.trim()) {
    showFieldError(phone, 'Please enter your phone number');
    valid = false;
  }

  if (!valid) return;

  const submitBtn = document.getElementById('pb-submit-quote');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = '✨ Submitting Your Custom Quote Request...';
  }

  // Generate Reference ID: PHP-2026-XXXX
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const refCode = `PHP-2026-${randomSuffix}`;
  const now = new Date();
  const expiryDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // 7-day expiration per PRD

  const estimate = calculateEstimate();

  // Capture attribution
  const urlParams = new URLSearchParams(window.location.search);
  const attribution = {
    source: urlParams.get('utm_source') || 'direct',
    medium: urlParams.get('utm_medium') || 'web',
    campaign: urlParams.get('utm_campaign') || '',
    referrer: document.referrer || '',
    selfReported: partyState.referral || 'other'
  };

  const inquiryRecord = {
    id: 'inq_' + Date.now(),
    refCode,
    submittedAt: now.toISOString(),
    expiresAt: expiryDate.toISOString(),
    status: 'pending_review',
    estimate,
    attribution,
    details: { ...partyState }
  };

  // Primary delivery: Netlify Forms. Stores the inquiry in the Netlify dashboard
  // and emails the owner (notification set in Netlify > Forms > party-inquiry).
  const delivered = await submitInquiryToNetlifyForms(refCode, estimate, attribution);
  if (!delivered && !isLocalPreview()) {
    // Never show a "thank you" page for an inquiry that didn't reach us.
    const contactPanel = document.getElementById('step-content-5');
    let errorBox = document.getElementById('pb-submit-error');
    if (!errorBox && contactPanel) {
      errorBox = document.createElement('div');
      errorBox.id = 'pb-submit-error';
      errorBox.setAttribute('role', 'alert');
      errorBox.style.cssText = 'margin-top:16px;padding:14px 16px;border-radius:12px;background:#FEF2F2;color:#991B1B;font-weight:600;line-height:1.5;';
      contactPanel.appendChild(errorBox);
    }
    if (errorBox) {
      errorBox.innerHTML = 'Sorry, your request didn\'t go through. Please try again, or reach us directly: call or text <a href="tel:+17146095261">714-609-5261</a> or email <a href="mailto:bookings@partyhardpeoplellc.com">bookings@partyhardpeoplellc.com</a>.';
    }
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Try Sending Again';
    }
    return;
  }

  // Secondary: serverless function (sends Resend emails once RESEND_API_KEY is set)
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    const apiResponse = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inquiryRecord),
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (apiResponse.ok) {
      const data = await apiResponse.json();
      if (data && data.refCode) {
        inquiryRecord.refCode = data.refCode;
      }
    }
  } catch (err) {
    console.info('Serverless API dispatch offline or fallback; saving to local cache.', err.message);
  }

  // Store into localStorage as infallible local backup
  const existingInquiries = JSON.parse(localStorage.getItem('php_inquiries') || '[]');
  existingInquiries.unshift(inquiryRecord);
  localStorage.setItem('php_inquiries', JSON.stringify(existingInquiries));

  // Clear session draft state
  sessionStorage.removeItem('php_party_state');

  // Audit log integration
  if (typeof WorkforceManager !== 'undefined' && WorkforceManager.recordAudit) {
    WorkforceManager.recordAudit(
      'NEW_QUOTE_INQUIRY_RECEIVED',
      `Inquiry ${inquiryRecord.refCode} received from ${partyState.contactName} (${partyState.eventDate || 'Date Pending'}, est. ${estimate.subtotalFormatted}).`,
      'Public Customer Funnel'
    );
  }

  // Seamless redirect to thank-you.html
  window.location.href = `thank-you.html?ref=${inquiryRecord.refCode}&name=${encodeURIComponent(partyState.contactName)}&total=${encodeURIComponent(estimate.subtotalFormatted)}&deposit=${encodeURIComponent(estimate.depositFormatted)}`;
}

// ==========================================================================
// Celebration Quote Carousel Controller (Warm Neutral Editorial Aesthetic)
// ==========================================================================
function initCelebrationQuoteCarousel() {
  const card = document.getElementById('celebration-quote-card');
  if (!card) return;

  const slides = card.querySelectorAll('.quote-slide');
  const dotsContainer = document.getElementById('quote-dots-container');
  const prevBtn = document.getElementById('quote-prev-btn');
  const nextBtn = document.getElementById('quote-next-btn');
  const pauseIndicator = document.getElementById('quote-pause-indicator');
  const progressBar = document.getElementById('quote-progress-bar');

  if (!slides.length || !dotsContainer) return;

  let currentIndex = 0;
  let timer = null;
  let progressInterval = null;
  let progressElapsed = 0;
  let isPaused = false;
  const intervalTime = 10000; // 10 seconds per rotation
  const progressStep = 50;

  // Build dot indicators dynamically
  dotsContainer.innerHTML = '';
  slides.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'quote-dot' + (idx === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to quote ${idx + 1} of ${slides.length}`);
    dot.addEventListener('click', (e) => {
      e.preventDefault();
      goToSlide(idx);
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.quote-dot');

  function updateSlideDisplay(prevIndex) {
    slides.forEach((slide, idx) => {
      if (idx === currentIndex) {
        slide.style.display = 'flex';
        slide.setAttribute('aria-hidden', 'false');
        // Force reflow for smooth animation
        void slide.offsetWidth;
        slide.classList.add('active');
        slide.style.opacity = '1';
        slide.style.transform = 'translateY(0) scale(1)';
      } else {
        slide.classList.remove('active');
        slide.setAttribute('aria-hidden', 'true');
        slide.style.opacity = '0';
        slide.style.transform = 'translateY(12px) scale(0.98)';
        // Only hide display once transition finishes
        setTimeout(() => {
          if (!slide.classList.contains('active')) {
            slide.style.display = 'none';
          }
        }, 650);
      }
    });

    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.add('active');
        dot.setAttribute('aria-selected', 'true');
      } else {
        dot.classList.remove('active');
        dot.setAttribute('aria-selected', 'false');
      }
    });

    resetProgress();
  }

  function goToSlide(index) {
    const prev = currentIndex;
    currentIndex = (index + slides.length) % slides.length;
    updateSlideDisplay(prev);
    resetTimer();
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  function resetProgress() {
    progressElapsed = 0;
    if (progressBar) progressBar.style.width = '0%';
  }

  function startTimer() {
    stopTimer();
    resetProgress();

    // Progress bar runner
    progressInterval = setInterval(() => {
      if (!isPaused) {
        progressElapsed += progressStep;
        const pct = Math.min(100, (progressElapsed / intervalTime) * 100);
        if (progressBar) progressBar.style.width = pct.toFixed(1) + '%';
        if (progressElapsed >= intervalTime) {
          nextSlide();
        }
      }
    }, progressStep);
  }

  function stopTimer() {
    if (progressInterval) {
      clearInterval(progressInterval);
      progressInterval = null;
    }
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function resetTimer() {
    startTimer();
  }

  function pause() {
    isPaused = true;
    if (pauseIndicator) pauseIndicator.textContent = 'Paused';
  }

  function resume() {
    isPaused = false;
    if (pauseIndicator) pauseIndicator.textContent = 'Rotating (10s)';
  }

  // Prev / Next button listeners
  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      nextSlide();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      prevSlide();
    });
  }

  // Hover pauses auto-rotation
  card.addEventListener('mouseenter', pause);
  card.addEventListener('mouseleave', resume);

  // Touch pauses auto-rotation
  card.addEventListener('touchstart', pause, { passive: true });
  card.addEventListener('touchend', () => {
    setTimeout(resume, 2500);
  }, { passive: true });

  // Keyboard navigation when focused inside card
  card.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    }
  });

  // Start active presentation
  updateSlideDisplay(0);
  startTimer();
}


