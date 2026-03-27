/* ============================================
   JalSetu — Weather API Integration
   Uses OpenWeatherMap free tier
   ============================================ */

const WEATHER_API_KEY = '4d8fb5b93d4af21d66a2948710284366'; // Free demo key
const WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

/**
 * Fetch weather data by city name
 * @param {string} city - City name
 * @returns {Promise<object>} Weather data
 */
async function fetchWeatherByCity(city) {
  try {
    const url = `${WEATHER_BASE_URL}?q=${encodeURIComponent(city)}&units=metric&appid=${WEATHER_API_KEY}`;
    const response = await fetch(url);

    if (!response.ok) throw new Error(`Weather API error: ${response.status}`);

    const data = await response.json();
    return parseWeatherData(data);
  } catch (error) {
    console.warn('Weather API failed, using fallback:', error.message);
    return getMockWeather(city);
  }
}

/**
 * Fetch weather data by geolocation coordinates
 * @param {number} lat
 * @param {number} lon
 * @returns {Promise<object>}
 */
async function fetchWeatherByCoords(lat, lon) {
  try {
    const url = `${WEATHER_BASE_URL}?lat=${lat}&lon=${lon}&units=metric&appid=${WEATHER_API_KEY}`;
    const response = await fetch(url);

    if (!response.ok) throw new Error(`Weather API error: ${response.status}`);

    const data = await response.json();
    return parseWeatherData(data);
  } catch (error) {
    console.warn('Weather API failed, using fallback:', error.message);
    return getMockWeather('Unknown');
  }
}

/**
 * Parse OpenWeatherMap API response into structured weather data
 */
function parseWeatherData(data) {
  const rainExpected = !!(
    data.rain ||
    data.weather?.some(w =>
      w.main === 'Rain' ||
      w.main === 'Drizzle' ||
      w.main === 'Thunderstorm'
    ) ||
    (data.clouds?.all > 80 && data.main?.humidity > 75)
  );

  return {
    city: data.name || 'Unknown',
    temperature: data.main?.temp ?? 28,
    humidity: data.main?.humidity ?? 60,
    description: data.weather?.[0]?.description || 'clear sky',
    icon: data.weather?.[0]?.icon || '01d',
    windSpeed: data.wind?.speed ?? 3,
    clouds: data.clouds?.all ?? 20,
    rainExpected: rainExpected,
    rainChance: rainExpected ? Math.min(95, (data.main?.humidity || 60) + 15) : Math.max(5, (data.main?.humidity || 30) - 30),
    raw: data
  };
}

/**
 * Fallback mock weather data
 */
function getMockWeather(city) {
  // Simulate varied weather based on city hash
  const hash = city.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const scenarios = [
    { temperature: 32, humidity: 45, description: 'clear sky', icon: '01d', windSpeed: 3.5, clouds: 10, rainExpected: false, rainChance: 10 },
    { temperature: 28, humidity: 72, description: 'scattered clouds', icon: '03d', windSpeed: 4.2, clouds: 45, rainExpected: false, rainChance: 25 },
    { temperature: 25, humidity: 85, description: 'light rain', icon: '10d', windSpeed: 5.1, clouds: 80, rainExpected: true, rainChance: 75 },
    { temperature: 30, humidity: 60, description: 'few clouds', icon: '02d', windSpeed: 2.8, clouds: 25, rainExpected: false, rainChance: 15 },
    { temperature: 22, humidity: 90, description: 'moderate rain', icon: '10d', windSpeed: 6.0, clouds: 90, rainExpected: true, rainChance: 85 },
  ];

  const scenario = scenarios[hash % scenarios.length];
  return {
    city: city || 'Demo City',
    ...scenario
  };
}

/**
 * Get geolocation from browser
 * @returns {Promise<{lat: number, lon: number}>}
 */
function getGeolocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      pos => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      err => reject(err),
      { enableHighAccuracy: false, timeout: 10000 }
    );
  });
}
