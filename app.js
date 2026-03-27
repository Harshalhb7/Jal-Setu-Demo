/* ============================================
   JalSetu — Main Application Controller
   SPA Router & Screen Management
   ============================================ */

// ── App State ──
window.appState = {
  language: 'en',
  crop: null,
  soilResult: null,
  weatherData: null,
  decision: null,
  currentScreen: 'splash',
  imageDataUrl: null,
};

const screens = ['splash', 'language', 'crop', 'upload', 'results'];

// ── Screen Navigation ──
function navigateTo(screenName) {
  const current = document.querySelector('.screen.active');
  const target = document.getElementById(`${screenName}-screen`);

  if (!target) return;

  if (current) {
    current.classList.remove('active');
  }

  // Small delay for transition effect
  setTimeout(() => {
    target.classList.add('active');
    window.appState.currentScreen = screenName;
    updateProgressStepper();

    // Trigger screen-specific setup
    if (screenName === 'language') setupLanguageScreen();
    if (screenName === 'crop') setupCropScreen();
    if (screenName === 'upload') setupUploadScreen();
    if (screenName === 'results') setupResultsScreen();
  }, 50);
}

function goBack() {
  const currentIdx = screens.indexOf(window.appState.currentScreen);
  if (currentIdx > 0) {
    navigateTo(screens[currentIdx - 1]);
  }
}

// ── Progress Stepper ──
function updateProgressStepper() {
  const stepperScreens = ['language', 'crop', 'upload', 'results'];
  const currentIdx = stepperScreens.indexOf(window.appState.currentScreen);

  document.querySelectorAll('.progress-stepper').forEach(stepper => {
    const steps = stepper.querySelectorAll('.progress-step');
    steps.forEach((step, i) => {
      step.classList.remove('active', 'completed');
      if (i === currentIdx) step.classList.add('active');
      else if (i < currentIdx) step.classList.add('completed');
    });
  });
}

// ── Splash Screen ──
function setupSplash() {
  const taglines = [
    { text: 'Smart Water, Happy Farms', lang: 'en' },
    { text: 'स्मार्ट पानी, खुशहाल खेती', lang: 'hi' },
    { text: 'स्मार्ट पाणी, आनंदी शेती', lang: 'mr' },
  ];

  const container = document.getElementById('tagline-container');
  if (!container) return;

  let currentIndex = 0;

  function showTagline() {
    container.innerHTML = `<span style="opacity: 0; transform: translateY(10px); transition: all 0.5s ease;">${taglines[currentIndex].text}</span>`;
    const span = container.querySelector('span');
    requestAnimationFrame(() => {
      span.style.opacity = '1';
      span.style.transform = 'translateY(0)';
    });

    currentIndex = (currentIndex + 1) % taglines.length;
  }

  showTagline();
  setInterval(showTagline, 2500);
}

// ── Language Screen ──
function setupLanguageScreen() {
  applyTranslations();

  document.querySelectorAll('.language-card').forEach(card => {
    card.classList.remove('selected');
    if (card.dataset.lang === window.appState.language) {
      card.classList.add('selected');
    }
  });
}

function selectLanguage(lang) {
  window.appState.language = lang;

  document.querySelectorAll('.language-card').forEach(card => {
    card.classList.remove('selected');
    if (card.dataset.lang === lang) {
      card.classList.add('selected');
    }
  });

  applyTranslations();
}

// ── Crop Screen ──
function setupCropScreen() {
  applyTranslations();
  updateCropNames();

  document.querySelectorAll('.crop-card').forEach(card => {
    card.classList.remove('selected');
    if (card.dataset.crop === window.appState.crop) {
      card.classList.add('selected');
    }
  });
}

function updateCropNames() {
  document.querySelectorAll('.crop-card .crop-name').forEach(el => {
    const cropKey = el.closest('.crop-card').dataset.crop;
    el.textContent = t(cropKey);
  });

  document.querySelectorAll('.crop-card .crop-water').forEach(el => {
    const cropKey = el.closest('.crop-card').dataset.crop;
    const data = cropData[cropKey];
    if (data) {
      const waterKey = `waterNeed${data.waterNeed.charAt(0).toUpperCase() + data.waterNeed.slice(1)}`;
      const drops = '💧'.repeat(data.waterLevel);
      el.textContent = `${drops} ${t(waterKey)}`;
    }
  });
}

function selectCrop(cropKey) {
  window.appState.crop = cropKey;

  document.querySelectorAll('.crop-card').forEach(card => {
    card.classList.remove('selected');
    if (card.dataset.crop === cropKey) {
      card.classList.add('selected');
    }
  });
}

// ── Upload Screen ──
function setupUploadScreen() {
  applyTranslations();
  const zone = document.getElementById('upload-zone');
  const fileInput = document.getElementById('soil-file-input');
  const preview = document.getElementById('upload-preview');

  if (window.appState.imageDataUrl) {
    showImagePreview(window.appState.imageDataUrl);
  }

  // Drag and drop
  zone.addEventListener('dragover', (e) => {
    e.preventDefault();
    zone.classList.add('dragging');
  });

  zone.addEventListener('dragleave', () => {
    zone.classList.remove('dragging');
  });

  zone.addEventListener('drop', (e) => {
    e.preventDefault();
    zone.classList.remove('dragging');
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      handleImageFile(file);
    }
  });
}

function triggerFileInput() {
  document.getElementById('soil-file-input').click();
}

function handleFileSelect(event) {
  const file = event.target.files[0];
  if (file) {
    handleImageFile(file);
  }
}

function handleImageFile(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    window.appState.imageDataUrl = e.target.result;
    showImagePreview(e.target.result);
  };
  reader.readAsDataURL(file);
}

function showImagePreview(dataUrl) {
  const zone = document.getElementById('upload-zone');
  const defaultContent = document.getElementById('upload-default-content');
  const preview = document.getElementById('upload-preview');

  zone.classList.add('has-image');
  defaultContent.style.display = 'none';
  preview.style.display = 'block';
  preview.querySelector('img').src = dataUrl;
}

async function detectGPS() {
  const btn = document.getElementById('gps-btn');
  const input = document.getElementById('location-input');

  btn.innerHTML = '<div class="spinner" style="width:20px;height:20px;border-width:2px;"></div>';

  try {
    const coords = await getGeolocation();
    // Reverse geocode using weather API
    const weather = await fetchWeatherByCoords(coords.lat, coords.lon);
    input.value = weather.city;
    window.appState.weatherData = weather;
  } catch (err) {
    input.placeholder = 'Could not detect location';
  } finally {
    btn.innerHTML = Icons.gps;
  }
}

async function runAnalysis() {
  const imageUrl = window.appState.imageDataUrl;
  const location = document.getElementById('location-input').value;

  if (!imageUrl) {
    alert(t('uploadText'));
    return;
  }

  if (!window.appState.crop) {
    alert('Please select a crop first');
    return;
  }

  // Show scanning animation
  const scanOverlay = document.getElementById('scan-overlay');
  if (scanOverlay) scanOverlay.style.display = 'flex';

  const analyzeBtn = document.getElementById('analyze-btn');
  analyzeBtn.disabled = true;
  analyzeBtn.textContent = t('analyzing');

  // Simulate analysis time for visual effect
  await delay(1500);

  // Analyze soil
  const soilResult = await analyzeSoilImage(imageUrl);
  window.appState.soilResult = soilResult;

  // Fetch weather
  if (!window.appState.weatherData || location) {
    const weather = await fetchWeatherByCity(location || 'Pune');
    window.appState.weatherData = weather;
  }

  // Make decision
  const decision = makeDecision({
    soilCondition: soilResult.condition,
    weather: window.appState.weatherData,
    cropType: window.appState.crop
  });
  window.appState.decision = decision;

  // Navigate to results
  if (scanOverlay) scanOverlay.style.display = 'none';
  analyzeBtn.disabled = false;
  analyzeBtn.textContent = t('analyzeBtn');

  navigateTo('results');
}

// ── Results Screen ──
function setupResultsScreen() {
  applyTranslations();
  const { soilResult, weatherData, decision } = window.appState;
  if (!decision) return;

  // Decision Badge
  const badge = document.getElementById('decision-badge');
  badge.className = `decision-badge ${decision.display.cssClass} pulse-ring`;
  badge.innerHTML = `
    <span class="badge-icon">${decision.display.icon}</span>
    <span data-i18n="${decision.display.labelKey}">${t(decision.display.labelKey)}</span>
  `;

  // Soil Card
  const soilCondEl = document.getElementById('soil-condition');
  soilCondEl.textContent = t(soilResult.condition);
  soilCondEl.className = `soil-condition ${soilResult.condition}`;

  const confidenceEl = document.getElementById('soil-confidence');
  confidenceEl.textContent = `${t('confidence')}: `;
  const confNum = document.createElement('span');
  confNum.id = 'confidence-number';
  confidenceEl.appendChild(confNum);
  animateCounter(confNum, soilResult.confidence, 1200);

  // Moisture meter
  const meterFill = document.getElementById('moisture-fill');
  const fillWidth = soilResult.condition === 'dry'
    ? Math.max(15, 50 - (soilResult.confidence - 50))
    : Math.min(85, 50 + (soilResult.confidence - 50));
  meterFill.style.setProperty('--fill-width', `${fillWidth}%`);
  meterFill.classList.add('meter-fill');

  // Weather Card
  document.getElementById('weather-temp').textContent = formatTemp(weatherData.temperature);
  document.getElementById('weather-humidity').textContent = `${weatherData.humidity}%`;
  document.getElementById('weather-rain').textContent = `${weatherData.rainChance}%`;
  document.getElementById('weather-wind').textContent = formatWind(weatherData.windSpeed);

  // Weather labels
  document.getElementById('label-temp').textContent = t('temperature');
  document.getElementById('label-humidity').textContent = t('humidity');
  document.getElementById('label-rain').textContent = t('rainChance');
  document.getElementById('label-wind').textContent = t('windSpeed');

  // Decision Reasoning
  const cropName = t(window.appState.crop);
  document.getElementById('reasoning-title').textContent = t('reasoning');
  document.getElementById('reasoning-text').textContent = t(decision.reasonKey, { crop: cropName });

  // Update border color of reasoning
  const reasoningBox = document.querySelector('.decision-reasoning');
  if (decision.decision === 'irrigate') {
    reasoningBox.style.borderLeftColor = 'var(--irrigate)';
  } else if (decision.decision === 'wait') {
    reasoningBox.style.borderLeftColor = 'var(--wait)';
  } else {
    reasoningBox.style.borderLeftColor = 'var(--no-irrigate)';
  }

  // Result card titles
  document.getElementById('soil-card-title').textContent = t('soilCard');
  document.getElementById('weather-card-title').textContent = t('weatherCard');
}

function resetAndRestart() {
  window.appState.soilResult = null;
  window.appState.weatherData = null;
  window.appState.decision = null;
  window.appState.imageDataUrl = null;

  // Reset upload zone
  const zone = document.getElementById('upload-zone');
  const defaultContent = document.getElementById('upload-default-content');
  const preview = document.getElementById('upload-preview');

  if (zone) zone.classList.remove('has-image');
  if (defaultContent) defaultContent.style.display = 'flex';
  if (preview) {
    preview.style.display = 'none';
    preview.querySelector('img').src = '';
  }

  document.getElementById('location-input').value = '';
  document.getElementById('soil-file-input').value = '';

  // Reset moisture meter
  const meterFill = document.getElementById('moisture-fill');
  if (meterFill) {
    meterFill.classList.remove('meter-fill');
    meterFill.style.width = '0%';
  }

  navigateTo('upload');
}

// ── Initialization ──
document.addEventListener('DOMContentLoaded', () => {
  setupSplash();
  initRippleButtons();

  // Show splash screen
  document.getElementById('splash-screen').classList.add('active');
});
