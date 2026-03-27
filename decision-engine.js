/* ============================================
   JalSetu — Decision Engine
   Core irrigation recommendation logic
   ============================================ */

/**
 * Crop water requirements lookup
 */
const cropData = {
  rice:       { waterNeed: 'high',   emoji: '🌾', waterLevel: 3 },
  wheat:      { waterNeed: 'medium', emoji: '🌿', waterLevel: 2 },
  sugarcane:  { waterNeed: 'high',   emoji: '🎋', waterLevel: 3 },
  cotton:     { waterNeed: 'medium', emoji: '☁️', waterLevel: 2 },
  millet:     { waterNeed: 'low',    emoji: '🌱', waterLevel: 1 },
  soybean:    { waterNeed: 'medium', emoji: '🫘', waterLevel: 2 },
  corn:       { waterNeed: 'high',   emoji: '🌽', waterLevel: 3 },
  vegetables: { waterNeed: 'medium', emoji: '🥬', waterLevel: 2 },
};

/**
 * Make irrigation decision based on soil, weather, and crop data
 *
 * @param {object} params
 * @param {string} params.soilCondition - 'dry' or 'wet'
 * @param {object} params.weather - Weather data object
 * @param {string} params.cropType - Crop key (e.g., 'rice')
 * @returns {object} Decision result
 */
function makeDecision({ soilCondition, weather, cropType }) {
  const crop = cropData[cropType] || cropData.wheat;
  const isRainExpected = weather.rainExpected;
  const waterNeed = crop.waterNeed;

  let decision, reasonKey, severity;

  if (soilCondition === 'dry') {
    if (isRainExpected) {
      // Dry + Rain coming → Wait
      decision = 'wait';
      reasonKey = 'reasonDryRain';
      severity = 'medium';
    } else {
      // Dry + No rain → Irrigate (urgency depends on crop need)
      decision = 'irrigate';
      if (waterNeed === 'high') {
        reasonKey = 'reasonDryNoRainHigh';
        severity = 'critical';
      } else if (waterNeed === 'medium') {
        reasonKey = 'reasonDryNoRainMedium';
        severity = 'high';
      } else {
        reasonKey = 'reasonDryNoRainLow';
        severity = 'moderate';
      }
    }
  } else {
    // Wet soil
    if (isRainExpected) {
      // Wet + Rain → Definitely don't irrigate
      decision = 'no-irrigate';
      reasonKey = 'reasonWetRain';
      severity = 'safe';
    } else {
      // Wet + No rain → depends on crop need
      if (waterNeed === 'high') {
        decision = 'wait';
        reasonKey = 'reasonWetNoRainHigh';
        severity = 'medium';
      } else if (waterNeed === 'medium') {
        decision = 'wait';
        reasonKey = 'reasonWetNoRainMedium';
        severity = 'low';
      } else {
        decision = 'no-irrigate';
        reasonKey = 'reasonWetNoRainLow';
        severity = 'safe';
      }
    }
  }

  // Map decision to display info
  const decisionMap = {
    irrigate: {
      labelKey: 'irrigateNow',
      icon: '🚿',
      cssClass: 'irrigate',
      color: 'var(--irrigate)'
    },
    wait: {
      labelKey: 'waitDecision',
      icon: '⏳',
      cssClass: 'wait',
      color: 'var(--wait)'
    },
    'no-irrigate': {
      labelKey: 'noIrrigate',
      icon: '✅',
      cssClass: 'no-irrigate',
      color: 'var(--no-irrigate)'
    }
  };

  const display = decisionMap[decision];

  return {
    decision,
    severity,
    reasonKey,
    display,
    cropInfo: crop,
    inputs: { soilCondition, weather, cropType, waterNeed }
  };
}
