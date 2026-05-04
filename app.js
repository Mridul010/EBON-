// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(err => console.log('SW Reg Failed:', err));
  });
}

// ======================== I18N DICTIONARY ========================
const translations = {
  en: {
    step1of2: "Step 1 of 2",
    howToRead: "How to read your meter",
    meterInstruction: "Your meter shows a sequence of numbers. Ignore any numbers in red or after the decimal point.",
    readBlackDigits: "Read these black digits",
    exampleLabel: "Example:",
    decimalNote: "Decimal values are automatically ignored.",
    gotIt: "Got it, Continue",

    step2of2: "Step 2 of 2",
    oneTimeSetup: "One-time Setup",
    enterPreviousDesc: "Enter the reading from your last electricity bill to start.",
    previousReading: "Previous Reading",
    findOnBill: "You can find this on your last KSEB bill.",
    continue: "Continue",

    appNameShort: "EBON",
    enterCurrent: "Enter Current Reading",
    decimalRemoved: "Decimal automated removed",
    readingError: "Reading must be higher than previous",
    calculate: "Calculate Bill",

    unitsUsed: "Units Used",
    units: "units",
    thisPeriod: "Since last reading",
    estimatedBill: "Estimated Bill",
    viewBreakdown: "View calculation breakdown",
    breakdownNote: "Calculation based on standard KSEB domestic monthly slabs.",
    
    slabStatus: "Slab Status",
    slabWarning: "Slab Warning!",
    smartInsight: "Smart Insight",
    prediction: "Monthly Prediction",
    usageHistory: "Usage History",
    noHistory: "No history yet. Enter readings to see trends.",
    enterNewReading: "Enter New Reading",

    editPrevious: "Edit Previous Reading",
    resetData: "Reset All Data",
    ratesUpdated: "Rates last updated: April 2026 (Approx. KSEB Domestic)",
    disclaimer: "Unofficial Estimation Tool. Not affiliated with KSEB.",

    editPreviousTitle: "Edit Previous Reading",
    editPreviousDesc: "Update the baseline reading for calculations.",
    save: "Save",
    cancel: "Cancel",

    resetConfirmTitle: "Reset Application?",
    resetConfirmDesc: "This will delete all history, previous readings, and language preferences. This cannot be undone.",
    resetConfirm: "Yes, Reset All",

    navCalculator: "Calculator",
    navDashboard: "Dashboard",
    navHistory: "History",
    navTutorial: "Tutorial",
    noResultsTitle: "No results yet",
    noResultsDesc: "Calculate your bill first from the Calculator tab",
    goToCalculator: "Go to Calculator",
    avgCostPerUnit: "Avg. cost per unit",

    tutTitle1: "How to Read Your Meter",
    tutStep1: "Find your electricity meter — usually near the main switch / fuse box.",
    tutStep2: "Look at the digital display. It shows a number like <strong>12345.6</strong>",
    tutStep3: "Note only the <strong>whole numbers before the dot</strong>. Ignore the decimal digit.",
    tutMeterLabel: "YOUR METER",
    tutStep4: "Enter <strong>12345</strong> in the Calculator tab. The app handles the rest!",
    tutTitle2: "About KSEB Billing",
    tutInfo1: "KSEB (Kerala State Electricity Board) uses a <strong>slab-based tariff</strong> system. The more units you use, the higher the rate per unit becomes.",
    tutInfo2: "This app calculates your <strong>estimated bill</strong> based on the latest KSEB domestic tariff rates for Kerala state.",
    tutInfo3: "<strong>Tip:</strong> Keeping usage under 100 units/month gives you the cheapest rates!"
  },
  ml: {
    step1of2: "ഘട്ടം 1 / 2",
    howToRead: "മീറ്റർ റീഡിങ് എടുക്കുന്ന വിധം",
    meterInstruction: "മീറ്ററിലെ റീഡിങ്ങിൽ ചുവന്ന അക്കങ്ങളോ പോയിന്റിന് ശേഷമുള്ള അക്കങ്ങളോ എടുക്കേണ്ടതില്ല.",
    readBlackDigits: "കറുത്ത അക്കങ്ങൾ മാത്രം നൽകുക",
    exampleLabel: "ഉദാഹരണം:",
    decimalNote: "ദശാംശ സംഖ്യകൾ സ്വയമേവ ഒഴിവാക്കപ്പെടും.",
    gotIt: "മനസ്സിലായി, തുടരുക",

    step2of2: "ഘട്ടം 2 / 2",
    oneTimeSetup: "ആദ്യ ക്രമീകരണം",
    enterPreviousDesc: "തുടങ്ങുന്നതിനായി നിങ്ങളുടെ കഴിഞ്ഞ മാസത്തെ കറണ്ട് ബില്ലിലെ റീഡിങ് നൽകുക.",
    previousReading: "കഴിഞ്ഞ റീഡിങ്",
    findOnBill: "ഇത് നിങ്ങളുടെ പഴയ KSEB ബില്ലിൽ കാണാം.",
    continue: "തുടരുക",

    appNameShort: "ബിൽ അഡ്വൈസർ",
    enterCurrent: "പുതിയ റീഡിങ് നൽകുക",
    decimalRemoved: "ദശാംശം ഒഴിവാക്കി",
    readingError: "കഴിഞ്ഞ റീഡിങ്ങിനേക്കാൾ കൂടുതൽ ആയിരിക്കണം",
    calculate: "ബിൽ കണക്കാക്കുക",

    unitsUsed: "ഉപയോഗിച്ച യൂണിറ്റുകൾ",
    units: "യൂണിറ്റ്",
    thisPeriod: "കഴിഞ്ഞ റീഡിങ്ങിന് ശേഷം",
    estimatedBill: "കണക്കാക്കുന്ന ബിൽ",
    viewBreakdown: "കണക്കുകൂട്ടൽ വിശദമായി കാണുക",
    breakdownNote: "KSEB ഗാർഹിക പ്രതിമാസ സ്ലാബുകൾ പ്രകാരം കണക്കാക്കിയത്.",

    slabStatus: "സ്ലാബ് വിവരങ്ങൾ",
    slabWarning: "മുന്നറിയിപ്പ്!",
    smartInsight: "നിർദ്ദേശം",
    prediction: "പ്രതിമാസ പ്രവചനം",
    usageHistory: "മുൻകാല വിവരങ്ങൾ",
    noHistory: "വിവരങ്ങൾ ലഭ്യമല്ല. പുതിയ റീഡിങ് നൽകുക.",
    enterNewReading: "പുതിയ റീഡിങ് നൽകുക",

    editPrevious: "കഴിഞ്ഞ റീഡിങ് തിരുത്തുക",
    resetData: "എല്ലാം മായ്ക്കുക",
    ratesUpdated: "നിരക്കുകൾ പുതുക്കിയത്: ഏപ്രിൽ 2026",
    disclaimer: "ഇത് KSEB-യുടെ ഔദ്യോഗിക ആപ്പ് അല്ല.",

    editPreviousTitle: "കഴിഞ്ഞ റീഡിങ് തിരുത്തുക",
    editPreviousDesc: "കണക്കുകൂട്ടലുകൾക്ക് ആധാരമായ റീഡിങ് മാറ്റാം.",
    save: "സേവ് ചെയ്യുക",
    cancel: "ക്യാൻസൽ",

    resetConfirmTitle: "എല്ലാം മായ്ക്കണോ?",
    resetConfirmDesc: "ചരിത്രം, മുൻകാല റീഡിങ്ങുകൾ, ഭാഷാ ക്രമീകരണം എന്നിവയെല്ലാം മാഞ്ഞുപോകും. തുടരണോ?",
    resetConfirm: "അതെ, മായ്ക്കുക",

    navCalculator: "കാൽക്കുലേറ്റർ",
    navDashboard: "ഡാഷ്ബോർഡ്",
    navHistory: "ചരിത്രം",
    navTutorial: "ട്യൂട്ടോറിയൽ",
    noResultsTitle: "ഫലങ്ങൾ ഇതുവരെ ഇല്ല",
    noResultsDesc: "കാൽക്കുലേറ്റർ ടാബിൽ നിന്ന് ആദ്യം ബിൽ കണക്കാക്കുക",
    goToCalculator: "കാൽക്കുലേറ്ടറിലേക്ക്",
    avgCostPerUnit: "ശരാശരി യൂണിറ്റ് ചെലവ്",

    tutTitle1: "മീറ്റർ റീഡിങ് എടുക്കുന്ന വിധം",
    tutStep1: "പ്രധാന സ്വിച്ച് ബോർഡിന് സമീപമുള്ള വൈദ്യുത മീറ്റർ കണ്ടെത്തുക.",
    tutStep2: "ഡിജിറ്റൽ ഡിസ്പ്ലേ നോക്കുക. അവിടെ <strong>12345.6</strong> പോലെ കാണാം.",
    tutStep3: "അതിലെ <strong>ബിന്ദുവിന് (പോയിന്റ്) മുൻപുള്ള സംഖ്യ മാത്രം</strong> എടുക്കുക.",
    tutMeterLabel: "നിങ്ങളുടെ മീറ്റർ",
    tutStep4: "കാൽക്കുലേറ്റർ ടാബിൽ <strong>12345</strong> എന്ന് നൽകുക.",
    tutTitle2: "KSEB ബില്ലിനെക്കുറിച്ച്",
    tutInfo1: "KSEB <strong>സ്ലാബ് അടിസ്ഥാനത്തിലുള്ള താരിഫ്</strong> ആണ് ഉപയോഗിക്കുന്നത്. ഉപയോഗം കൂടുന്തോറും യൂണിറ്റ് നിരക്ക് വർദ്ധിക്കും.",
    tutInfo2: "ഈ ആപ്പ് കേരളത്തിലെ ഗാർഹിക കെഎസ്ഇബി താരിഫ് പ്രകാരമാണ് <strong>ബിൽ കണക്കാക്കുന്നത്</strong>.",
    tutInfo3: "<strong>ശ്രദ്ധിക്കുക:</strong> ഉപയോഗം 100 യൂണിറ്റിൽ താഴെ നിർത്തുന്നത് വഴി വലിയ തുക ലാഭിക്കാം!"
  }
};

// ======================== TARIFF SLABS (Monthly) ========================
// Based on approximate KSEB domestic rates
const SLABS = [
  { limit: 50, rate: 3.15, fc: 35 },
  { limit: 100, rate: 3.95, fc: 45 },
  { limit: 150, rate: 5.00, fc: 55 },
  { limit: 200, rate: 7.10, fc: 70 },
  { limit: 250, rate: 8.20, fc: 80 },
  { limit: 300, rate: 6.40, fc: 100 }, // Telescopic shift happens here usually, simplified for prototype
  { limit: 350, rate: 7.60, fc: 110 },
  { limit: 400, rate: 5.80, fc: 120 },
  { limit: 500, rate: 6.90, fc: 130 },
  { limit: 99999, rate: 7.90, fc: 150 }
];

// ======================== STATE ========================
let state = {
  lang: localStorage.getItem('lang') || null,
  hasOnboarded: localStorage.getItem('hasOnboarded') === 'true',
  previousReading: parseInt(localStorage.getItem('previousReading')) || null,
  history: JSON.parse(localStorage.getItem('history') || '[]'),
  currentScreen: '',
  lastCalcUnits: null,
  lastCalcResult: null,
  activeTab: 'calculator'
};

// ======================== APP INIT ========================
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage();
  route();
  setupInputListeners();
});

// ======================== ROUTING ========================
function route() {
  if (!state.lang) {
    showScreen('screen-language');
  } else if (!state.hasOnboarded) {
    showScreen('screen-onboarding');
  } else if (state.previousReading === null || isNaN(state.previousReading)) {
    showScreen('screen-setup');
  } else {
    showScreen('screen-dashboard');
    updateHistoryUI();
  }
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  state.currentScreen = id;
}

// ======================== I18N SYSTEM ========================
function selectLanguage(code) {
  state.lang = code;
  localStorage.setItem('lang', code);
  applyLanguage();
  route();
}

function toggleLanguage() {
  state.lang = state.lang === 'en' ? 'ml' : 'en';
  localStorage.setItem('lang', state.lang);
  applyLanguage();
  // Re-render dynamic text that isn't handled by data-i18n
  if (state.lastCalcUnits !== null && state.lastCalcResult !== null) {
    updateSlabUI(state.lastCalcUnits);
    generateInsights(state.lastCalcUnits, state.lastCalcResult);
    renderBreakdown(state.lastCalcResult, state.lastCalcUnits);
  }
  updateHistoryUI();
}

function applyLanguage() {
  if (!state.lang) return;
  
  const dict = translations[state.lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.innerHTML = dict[key];
  });
  
  const toggleBtn = document.getElementById('lang-toggle-text');
  if(toggleBtn) toggleBtn.textContent = state.lang === 'en' ? 'മല' : 'EN';
}

// ======================== ACTIONS ========================
function completeOnboarding() {
  state.hasOnboarded = true;
  localStorage.setItem('hasOnboarded', 'true');
  route();
}

function completeSetup() {
  const input = document.getElementById('input-previous').value;
  let val = Math.floor(parseFloat(input));
  
  if (isNaN(val) || val < 0) {
    // simple shake effect
    const wrap = document.querySelector('#screen-setup .input-group');
    wrap.style.transform = 'translateX(10px)';
    setTimeout(() => wrap.style.transform = 'translateX(-10px)', 100);
    setTimeout(() => wrap.style.transform = 'translateX(0)', 200);
    return;
  }
  
  state.previousReading = val;
  localStorage.setItem('previousReading', val);
  route();
}

function newReading() {
  document.getElementById('input-current').value = '';
  switchTab('calculator');
  document.getElementById('input-current').focus();
}

// ======================== TAB NAVIGATION ========================
function switchTab(tabName) {
  // Hide all tab contents
  document.querySelectorAll('.tab-content').forEach(t => t.style.display = 'none');
  // Show selected tab
  const target = document.getElementById('tab-' + tabName);
  if (target) target.style.display = 'block';
  // Update nav active state
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
  });
  state.activeTab = tabName;
  // Scroll to top
  if (target) target.scrollTop = 0;
}

// ======================== INPUT HANDLING ========================
function setupInputListeners() {
  const curInput = document.getElementById('input-current');
  const errorBox = document.getElementById('reading-error');
  const feedbackBox = document.getElementById('decimal-feedback');
  
  // Format inputs strictly to numeric with optional single decimal
  const filterInput = (e) => {
    e.target.value = e.target.value.replace(/[^0-9.]/g, '').replace(/(\..*?)\..*/g, '$1');
  };

  document.getElementById('input-previous').addEventListener('input', filterInput);
  document.getElementById('input-edit-previous').addEventListener('input', filterInput);
  
  curInput.addEventListener('input', (e) => {
    filterInput(e);
    errorBox.classList.remove('show');
    
    // Check for decimal
    if (e.target.value.includes('.')) {
      feedbackBox.classList.add('show');
    } else {
      feedbackBox.classList.remove('show');
    }
  });

  // Calculate on Enter key
  curInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') calculate();
  });
}

// ======================== CALCULATION ENGINE ========================
function calculate() {
  const rawInput = document.getElementById('input-current').value;
  if (!rawInput) return;
  
  const currentVal = Math.floor(parseFloat(rawInput));
  const errorBox = document.getElementById('reading-error');
  
  if (currentVal < state.previousReading) {
    errorBox.classList.add('show');
    return;
  }

  const units = currentVal - state.previousReading;
  
  // Save to history
  saveToHistory(currentVal, units);
  
  // Compute Bill
  const calculation = computeBill(units);
  
  // Update UI Elements
  document.getElementById('units-value').textContent = units;
  document.getElementById('bill-value').textContent = '₹' + Math.round(calculation.total);
  
  // Update Breakdown
  renderBreakdown(calculation, units);
  
  // Update Slab Status
  updateSlabUI(units);
  
  // Generate Insights
  generateInsights(units, calculation);

  // Store for language re-render
  state.lastCalcUnits = units;
  state.lastCalcResult = calculation;

  // Show results, hide empty state
  document.getElementById('results').style.display = 'flex';
  const emptyMsg = document.getElementById('no-results-msg');
  if (emptyMsg) emptyMsg.style.display = 'none';
  
  // Switch to dashboard tab
  switchTab('dashboard');
  
  // Trigger cascade animation
  setTimeout(() => {
    document.querySelectorAll('.animate-card').forEach(el => el.classList.add('show'));
  }, 50);

  // Update previous reading for next time
  state.previousReading = currentVal;
  localStorage.setItem('previousReading', currentVal);
}

function computeBill(units) {
  let total = 0;
  let breakdown = [];
  let remaining = units;
  let previousLimit = 0;
  let fixedCharge = 35; // Default minimum

  for (let slab of SLABS) {
    let range = slab.limit - previousLimit;
    if (remaining > 0) {
      let unitsInSlab = Math.min(remaining, range);
      let cost = unitsInSlab * slab.rate;
      total += cost;
      remaining -= unitsInSlab;
      breakdown.push({ units: unitsInSlab, rate: slab.rate, cost: cost });
      fixedCharge = slab.fc; // Take highest applicable fixed charge
    }
    previousLimit = slab.limit;
  }
  
  let energyCharge = total;
  let duty = energyCharge * 0.1; // 10% duty (approx)
  let grandTotal = energyCharge + fixedCharge + duty;

  return { total: grandTotal, energy: energyCharge, fixed: fixedCharge, duty: duty, breakdown: breakdown };
}

function renderBreakdown(calc, units) {
  const container = document.getElementById('breakdown-content');
  const isMl = state.lang === 'ml';
  let html = '';
  
  // ── Energy charges (slab-by-slab) ──
  html += `<div class="receipt-section">`;
  html += `<div class="receipt-section-title">${isMl ? 'ഊർജ്ജ ചാർജ്' : 'Energy Charges'}</div>`;
  
  let prevLimit = 0;
  calc.breakdown.forEach((b, i) => {
    const slabStart = prevLimit + 1;
    const slabEnd = prevLimit + b.units;
    html += `
      <div class="receipt-item">
        <div class="receipt-item-left">
          <span class="receipt-item-name">${b.units} ${isMl ? 'യൂണിറ്റ്' : 'units'}</span>
          <span class="receipt-item-detail">@ ₹${b.rate.toFixed(2)}/${isMl ? 'യൂണിറ്റ്' : 'unit'}</span>
        </div>
        <span class="receipt-item-dots"></span>
        <span class="receipt-item-price">₹${b.cost.toFixed(2)}</span>
      </div>`;
    prevLimit += b.units;
  });
  
  html += `
    <div class="receipt-subtotal">
      <span>${isMl ? 'ഊർജ്ജ ചാർജ്' : 'Energy subtotal'}</span>
      <span>₹${calc.energy.toFixed(2)}</span>
    </div>`;
  html += `</div>`;
  
  // ── Fees & Taxes ──
  html += `<div class="receipt-section">`;
  html += `<div class="receipt-section-title">${isMl ? 'ഫീസ് & നികുതി' : 'Fees & Taxes'}</div>`;
  
  html += `
    <div class="receipt-item">
      <div class="receipt-item-left">
        <span class="receipt-item-name">${isMl ? 'ഫിക്സഡ് ചാർജ്' : 'Fixed charge'}</span>
        <span class="receipt-item-detail">${isMl ? 'പ്രതിമാസ' : 'Monthly'}</span>
      </div>
      <span class="receipt-item-dots"></span>
      <span class="receipt-item-price">₹${calc.fixed.toFixed(2)}</span>
    </div>`;
  
  html += `
    <div class="receipt-item">
      <div class="receipt-item-left">
        <span class="receipt-item-name">${isMl ? 'വൈദ്യുതി ഡ്യൂട്ടി' : 'Electricity duty'}</span>
        <span class="receipt-item-detail">10%</span>
      </div>
      <span class="receipt-item-dots"></span>
      <span class="receipt-item-price">₹${calc.duty.toFixed(2)}</span>
    </div>`;
  html += `</div>`;
  
  // ── Grand Total ──
  html += `
    <div class="receipt-total">
      <span class="receipt-total-label">${isMl ? 'ആകെ ബിൽ' : 'Total Bill'}</span>
      <span class="receipt-total-amount">₹${Math.round(calc.total)}</span>
    </div>`;
  
  // ── Per-unit cost summary ──
  if (units > 0) {
    const perUnit = (calc.total / units).toFixed(2);
    html += `
      <div class="receipt-per-unit">
        <span>💡 ${isMl ? 'ശരാശരി ₹' + perUnit + '/യൂണിറ്റ്' : 'Your effective rate: ₹' + perUnit + '/unit'}</span>
      </div>`;
  }
  
  container.innerHTML = html;
  
  // Update per-unit display on bill card
  if (units > 0) {
    const perUnit = (calc.total / units).toFixed(2);
    document.getElementById('unit-price-value').textContent = '₹' + perUnit;
  }
}

function toggleBreakdown() {
  const panel = document.getElementById('breakdown-panel');
  const btn = document.getElementById('btn-breakdown');
  
  if (panel.style.display === 'block') {
    panel.style.display = 'none';
    btn.classList.remove('open');
  } else {
    panel.style.display = 'block';
    btn.classList.add('open');
  }
}

function updateSlabUI(units) {
  let currentSlab, nextSlab;
  
  for(let i=0; i<SLABS.length; i++) {
    if(units <= SLABS[i].limit) {
      currentSlab = i > 0 ? SLABS[i-1].limit : 0;
      nextSlab = SLABS[i].limit;
      break;
    }
  }

  const range = nextSlab - currentSlab;
  const progress = units - currentSlab;
  const percentage = Math.min(100, Math.max(0, (progress / range) * 100));
  
  const fill = document.getElementById('slab-fill');
  fill.style.width = percentage + '%';
  fill.className = 'slab-bar-fill'; // reset
  
  if (percentage > 85) fill.classList.add('danger');
  else if (percentage > 70) fill.classList.add('warning');

  document.getElementById('slab-text').innerHTML = `<span>${units} u</span><span>${nextSlab} u</span>`;

  // Warning System
  const warningCard = document.getElementById('warning-card');
  const remainingInSlab = nextSlab - units;
  
  if (remainingInSlab > 0 && remainingInSlab <= 10) {
    warningCard.style.display = 'block';
    const isMl = state.lang === 'ml';
    document.getElementById('warning-text').textContent = isMl 
      ? `അടുത്ത സ്ലാബിലേക്ക് ${remainingInSlab} യൂണിറ്റ് മാത്രം!` 
      : `Only ${remainingInSlab} units left to next slab!`;
    document.getElementById('warning-action').textContent = isMl
      ? `ഉപയോഗം കുറച്ചാൽ വലിയ തുക ലാഭിക്കാം.`
      : `Reduce usage now to save money.`;
  } else {
    warningCard.style.display = 'none';
  }
}

function generateInsights(units, calc) {
  const textEl = document.getElementById('insight-text');
  const isMl = state.lang === 'ml';
  
  // Decide what insight to show
  if (units > 250) {
    textEl.textContent = isMl 
      ? "ഉപയോഗം വളരെ കൂടുതലാണ്. എസി, ഫ്രിഡ്ജ് എന്നിവ ശ്രദ്ധിക്കുക." 
      : "Usage is very high. Monitor heavy appliances like AC/Geyser.";
  } else if (units < 100) {
    textEl.textContent = isMl 
      ? "മികച്ച ഉപയോഗം! ഇതിങ്ങനെ തുടരുക." 
      : "Excellent usage! You are in the highly subsidized slab.";
  } else {
    textEl.textContent = isMl 
      ? "സാധാരണ നിലയിലുള്ള ഉപയോഗം. 50 യൂണിറ്റ് കുറച്ചാൽ അത്യാവശ്യം ലാഭിക്കാം." 
      : "Normal usage. Saving 50 units could significantly drop your bill.";
  }

  // Prediction - simply assumes this represents part of a month and projects slightly
  // For prototype, we'll just say "If similar usage next month"
  document.getElementById('prediction-text').textContent = isMl
    ? `ഇതേ ഉപയോഗം തുടർന്നാൽ അടുത്ത ബില്ലും ഏകദേശം ₹${Math.round(calc.total)} ആയിരിക്കും.`
    : `If same usage continues, expect around ₹${Math.round(calc.total)} next time.`;
}

// ======================== HISTORY ========================
function saveToHistory(reading, units) {
  const date = new Date().toLocaleDateString(state.lang === 'ml' ? 'ml-IN' : 'en-IN', {month:'short', day:'numeric'});
  
  const entry = { id: Date.now(), date, reading, units };
  state.history.unshift(entry);
  if (state.history.length > 5) state.history.pop();
  
  localStorage.setItem('history', JSON.stringify(state.history));
  updateHistoryUI();
}

function updateHistoryUI() {
  const list = document.getElementById('history-list');
  if (state.history.length === 0) return;
  
  let html = '';
  for(let i=0; i<state.history.length; i++) {
    const item = state.history[i];
    
    // Dynamically format the date based on current language using the stored ID timestamp
    const displayDate = new Date(item.id).toLocaleDateString(state.lang === 'ml' ? 'ml-IN' : 'en-IN', {month:'short', day:'numeric'});

    let trendHtml = '<span class="hist-trend trend-flat">→</span>';
    
    if (i < state.history.length - 1) {
      const prev = state.history[i+1];
      if (item.units > prev.units) trendHtml = '<span class="hist-trend trend-up">↑</span>';
      else if (item.units < prev.units) trendHtml = '<span class="hist-trend trend-down">↓</span>';
    }
    
    html += `
      <div class="history-item">
        <span class="hist-date">${displayDate}</span>
        <span class="hist-units">${item.units} <span style="font-weight:normal; font-size:0.8em">u</span></span>
        ${trendHtml}
      </div>
    `;
  }
  list.innerHTML = html;
}

// ======================== MODALS & SETTINGS ========================
function closeModal(e) {
  if (e) e.stopPropagation();
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('show'));
}

function editPreviousReading() {
  document.getElementById('input-edit-previous').value = state.previousReading || '';
  document.getElementById('modal-edit').classList.add('show');
}

function savePreviousReading() {
  const val = Math.floor(parseFloat(document.getElementById('input-edit-previous').value));
  if (!isNaN(val) && val >= 0) {
    state.previousReading = val;
    localStorage.setItem('previousReading', val);
    closeModal();
    newReading(); // Reset UI
  }
}

function resetApp() {
  document.getElementById('modal-reset').classList.add('show');
}

function confirmReset() {
  localStorage.clear();
  state = { lang: null, hasOnboarded: false, previousReading: null, history: [], currentScreen: '' };
  closeModal();
  document.getElementById('results').style.display = 'none';
  document.querySelector('.dash-input-section').style.display = 'block';
  newReading();
  route();
}

// ======================== PWA INSTALLATION ========================
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  // Prevent the mini-infobar from appearing on mobile
  e.preventDefault();
  // Stash the event so it can be triggered later.
  deferredPrompt = e;
  // Update UI notify the user they can install the PWA
  const installBtn = document.getElementById('btn-install');
  if (installBtn) {
    installBtn.style.display = 'flex';
  }
});

function installPWA() {
  if (!deferredPrompt) {
    return;
  }
  // Show the install prompt
  deferredPrompt.prompt();
  // Wait for the user to respond to the prompt
  deferredPrompt.userChoice.then((choiceResult) => {
    if (choiceResult.outcome === 'accepted') {
      console.log('User accepted the install prompt');
    } else {
      console.log('User dismissed the install prompt');
    }
    deferredPrompt = null;
    // Hide the install button
    const installBtn = document.getElementById('btn-install');
    if (installBtn) {
      installBtn.style.display = 'none';
    }
  });
}
