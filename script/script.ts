import type {
  CurrentUnits,
  CurrentWeather,
  DailyUnits,
  DailyWeather,
  GeocodingResponse,
  GeocodingResult,
  HourlyUnits,
  HourlyWeather,
  WeatherResponse,
} from './types';

import {
  clear,
  clearNight,
  cloudy,
  drizzle,
  drizzleNight,
  foggy,
  partlyCloudy,
  partlyCloudyNight,
  rainy,
  snowy,
  stormy,
  windArrow,
} from './icons';

// ==========================================
// Constants & State
// ==========================================

const HISTORY_STORAGE_KEY = 'gecmis';
const MAX_HISTORY_ITEMS = 5;
let currentUnit: 'celsius' | 'fahrenheit' = 'celsius';
let lastLocation: { lat: number; lon: number; name: string; country?: string } | null = null;
let isLoading = false;

// ==========================================
// DOM Elements
// ==========================================

// Search & controls
const inputCity = getInputElement('inputCity');
const btnSearch = getButtonElement('btnSearch');
const btnUnit = getButtonElement('btnUnit');
const btnClear = getButtonElement('btnClear');
const btnLocation = getButtonElement('btnLocation');
const inputSpan = getElement('inputSpan');
const weatherResult = getElement('weatherResult');

// Current weather card
const placeName = getElement('placeName');
const localDate = getElement('localDate');
const localTime = getElement('localTime');
const tempValue = getElement('tempValue');
const feelsLike = getElement('feelsLike');
const sunriseValue = getElement('sunriseValue');
const sunsetValue = getElement('sunsetValue');
const weatherIcon = getElement('weatherIcon');
const weatherDesc = getElement('weatherDesc');
const humidityValue = getElement('humidityValue');
const windValue = getElement('windValue');
const pressureValue = getElement('pressureValue');
const precipitationValue = getElement('precipitationValue');

// Forecasts & history
const dailyForecast = getElement('dailyForecast');
const hourlyForecast = getElement('hourlyForecast');
const historyList = getElement('history');

// ==========================================
// Event Listeners
// ==========================================

btnSearch.addEventListener('click', citySearch);

inputCity.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    citySearch();
  }
});

// Toggle temperature unit and refresh active location or empty placeholders
btnUnit.addEventListener('click', async () => {
  if (isLoading) return;

  currentUnit = currentUnit === 'celsius' ? 'fahrenheit' : 'celsius';
  btnUnit.textContent = currentUnit === 'celsius' ? '°C' : '°F';

  if (lastLocation !== null) {
    isLoading = true;
    btnUnit.disabled = true;
    try {
      weatherResult.textContent = 'Yükleniyor...';
      await fetchWeatherByCoords(
        lastLocation.lat,
        lastLocation.lon,
        lastLocation.name,
        lastLocation.country,
      );
    } catch (error: unknown) {
      resetCard();
      console.error(error);
      weatherResult.textContent =
        error instanceof Error ? error.message : 'Bilinmeyen bir hata oluştu';
    } finally {
      btnUnit.disabled = false;
      isLoading = false;
    }
  } else {
    resetCard();
  }
});

// Clear search history and reset dashboard state
btnClear.addEventListener('click', () => {
  if (isLoading) return;

  resetCard();
  inputCity.value = '';
  lastLocation = null;

  if (localStorage.getItem(HISTORY_STORAGE_KEY) !== null) {
    localStorage.removeItem(HISTORY_STORAGE_KEY);
    inputSpan.textContent = '';
    weatherResult.textContent = 'Liste temizlendi';
  } else {
    weatherResult.textContent = '';
    inputSpan.textContent = 'Liste zaten boş';
  }
  showHistory();
});

// Fetch weather using browser Geolocation API
btnLocation.addEventListener('click', () => {
  if (isLoading) return;

  if (!navigator.geolocation) {
    inputSpan.textContent = 'Tarayıcınız konum servisini desteklemiyor';
    return;
  }

  isLoading = true;
  weatherResult.textContent = 'Konum alınıyor...';
  inputSpan.textContent = '';
  btnLocation.disabled = true;

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      try {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        await fetchWeatherByCoords(lat, lon, 'Mevcut Konum');
      } catch (error: unknown) {
        resetCard();
        console.error(error);
        if (error instanceof Error) {
          weatherResult.textContent = error.message;
        } else {
          weatherResult.textContent = 'Bilinmeyen bir hata oluştu';
        }
      } finally {
        btnLocation.disabled = false;
        isLoading = false;
      }
    },
    () => {
      weatherResult.textContent = '';
      inputSpan.textContent = 'Konum izni reddedildi veya alınamadı';
      btnLocation.disabled = false;
      isLoading = false;
    },
  );
});

// ==========================================
// Main Search Flow (API + Rendering)
// ==========================================

async function citySearch(): Promise<void> {
  if (isLoading) return;

  // Validate input
  const cityName = inputCity.value.trim();
  if (cityName === '') {
    inputSpan.textContent = 'Hata: Lütfen bir şehir ismi giriniz.';
    weatherResult.textContent = '';
    return;
  }

  isLoading = true;
  weatherResult.textContent = 'Yükleniyor...';
  btnSearch.disabled = true;
  inputSpan.textContent = '';

  try {
    // Fetch coordinates from Geocoding API (prioritize Turkish names)
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=tr`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Konum servisine ulaşılamadı (Hata kodu: ${response.status})`);
    }
    const data: unknown = await response.json();
    if (!isGeocodingResponse(data)) {
      throw new Error('Konum servisinden beklenmeyen bir veri geldi.');
    }
    const firstResult = data.results?.[0];

    if (!firstResult) {
      inputSpan.textContent = 'Şehir bulunamadı';
      weatherResult.textContent = '';
      lastLocation = null;
      resetCard();
      return;
    }

    const lat = firstResult.latitude;
    const lon = firstResult.longitude;
    const foundName = firstResult.name;
    const country = firstResult.country;

    // Fetch weather forecast from Open-Meteo API
    await fetchWeatherByCoords(lat, lon, foundName, country);

    // Save to search history
    const past = getHistory();
    if (!past.includes(foundName)) {
      past.push(foundName);
    }
    if (past.length > MAX_HISTORY_ITEMS) {
      past.shift();
    }

    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(past));
    showHistory();
  } catch (error: unknown) {
    resetCard();
    console.error(error);
    if (error instanceof Error) {
      weatherResult.textContent = error.message;
    } else {
      weatherResult.textContent = 'Bilinmeyen bir hata oluştu';
    }
  } finally {
    btnSearch.disabled = false;
    isLoading = false;
  }
}

// Shared weather fetcher and UI renderer for city search, geolocation, and unit toggle
async function fetchWeatherByCoords(
  lat: number,
  lon: number,
  foundName: string,
  country?: string,
): Promise<void> {
  const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,surface_pressure,is_day&timezone=auto&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&forecast_days=5&hourly=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m,is_day&temperature_unit=${currentUnit}`;
  const weatherResponse = await fetch(weatherURL);
  if (!weatherResponse.ok) {
    throw new Error(`Hava durumu bilgisi alınamadı (Hata kodu: ${weatherResponse.status})`);
  }

  const weatherData: unknown = await weatherResponse.json();
  if (!isWeatherResponse(weatherData)) {
    throw new Error('Hava durumu servisinden beklenmeyen bir veri geldi.');
  }

  // Store active coordinates for unit switching
  lastLocation = { lat, lon, name: foundName, country };

  // Extract weather values
  const temperature = weatherData.current.temperature_2m;
  const wind = weatherData.current.wind_speed_10m;
  const apparent = weatherData.current.apparent_temperature;
  const relative = weatherData.current.relative_humidity_2m;
  const surface = weatherData.current.surface_pressure;
  const precipitation = weatherData.current.precipitation;
  const weatherCode = weatherData.current.weather_code;
  const isDay = weatherData.current.is_day === 1;
  const time = weatherData.current.time;
  const sunrise = weatherData.daily.sunrise[0];
  const sunset = weatherData.daily.sunset[0];

  // Extract units
  const unitTemp = weatherData.current_units.temperature_2m;
  const unitWind = weatherData.current_units.wind_speed_10m;
  const unitApparent = weatherData.current_units.apparent_temperature;
  const unitRelative = weatherData.current_units.relative_humidity_2m;
  const unitSurface = weatherData.current_units.surface_pressure;
  const unitPrecipitation = weatherData.current_units.precipitation;
  const dailyTempUnit = weatherData.daily_units.temperature_2m_max;
  const unitHourlyTemp = weatherData.hourly_units.temperature_2m;
  const unitHourlyWind = weatherData.hourly_units.wind_speed_10m;

  // Format date, time, and weather icon
  const pieces = time.split('T');
  const date = pieces[0];
  const timePart = pieces[1];

  const { text: weatherText, icon: weatherIconText } = weatherCodeToDescription(weatherCode, isDay);

  const risePieces = sunrise?.split('T');
  const setPieces = sunset?.split('T');

  const sunriseTime = risePieces?.[1] ?? '--:--';
  const sunsetTime = setPieces?.[1] ?? '--:--';

  // Render current weather
  placeName.textContent = country ? `${foundName}, ${country}` : foundName;
  tempValue.textContent = `${temperature}${unitTemp}`;
  windValue.textContent = `${wind} ${unitWind}`;
  feelsLike.textContent = `${apparent}${unitApparent}`;
  humidityValue.textContent = `${relative}${unitRelative}`;
  pressureValue.textContent = `${surface} ${unitSurface}`;
  precipitationValue.textContent = `${precipitation} ${unitPrecipitation}`;
  weatherResult.textContent = '';
  sunriseValue.textContent = sunriseTime;
  sunsetValue.textContent = sunsetTime;
  weatherIcon.innerHTML = weatherIconText;
  weatherDesc.textContent = weatherText;
  localTime.textContent = timePart ?? '--:--';
  if (date) {
    const dateObj = new Date(`${date}T00:00:00`);
    localDate.textContent = dateObj.toLocaleDateString('tr-TR', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    });
  }

  // Render 5-day forecast (uses daytime icons by default)
  dailyForecast.textContent = '';

  for (let i = 0; i < weatherData.daily.time.length; i++) {
    const dailyTime = weatherData.daily.time[i];
    const dailyCode = weatherData.daily.weather_code[i];
    const dailyMax = weatherData.daily.temperature_2m_max[i];
    const dailyMin = weatherData.daily.temperature_2m_min[i];

    if (
      dailyTime === undefined ||
      dailyCode === undefined ||
      dailyMax === undefined ||
      dailyMin === undefined
    ) {
      continue;
    }

    const row = document.createElement('li');
    row.className =
      'flex items-center justify-between gap-2 rounded-2xl px-3 py-2 transition hover:bg-white/[0.06]';

    const iconBox = document.createElement('div');
    iconBox.className = 'h-10 w-10 shrink-0';
    iconBox.innerHTML = weatherCodeToDescription(dailyCode).icon;

    const tempSpan = document.createElement('span');
    tempSpan.className = 'whitespace-nowrap text-lg font-bold text-white tabular-nums';
    tempSpan.textContent = `${Math.round(dailyMax)}° / `;

    const nightSpan = document.createElement('span');
    nightSpan.className = 'text-base font-medium text-slate-400';
    nightSpan.textContent = `${Math.round(dailyMin)}${dailyTempUnit}`;
    tempSpan.appendChild(nightSpan);

    const dateSpan = document.createElement('span');
    dateSpan.className = 'text-right text-sm font-medium text-slate-300 sm:w-36';
    dateSpan.textContent = new Date(`${dailyTime}T00:00:00`).toLocaleDateString('tr-TR', {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
    });

    row.append(iconBox, tempSpan, dateSpan);
    dailyForecast.appendChild(row);
  }

  // Render hourly forecast (5 cards at 3-hour intervals with day/night icons)
  hourlyForecast.textContent = '';
  const currentHourPrefix = time.slice(0, 13);
  const foundIndex = weatherData.hourly.time.findIndex((item) =>
    item.startsWith(currentHourPrefix),
  );
  const startIndex = foundIndex === -1 ? 0 : foundIndex;

  for (let i = 0; i < 5; i++) {
    const index = startIndex + i * 3;
    const hourlyTime = weatherData.hourly.time[index];
    const hourlyCode = weatherData.hourly.weather_code[index];
    const hourlyTemp = weatherData.hourly.temperature_2m[index];
    const hourlyWind = weatherData.hourly.wind_speed_10m[index];
    const hourlyWindDir = weatherData.hourly.wind_direction_10m[index];
    const hourlyIsDay = weatherData.hourly.is_day[index];

    if (
      hourlyTime === undefined ||
      hourlyCode === undefined ||
      hourlyTemp === undefined ||
      hourlyWind === undefined ||
      hourlyWindDir === undefined ||
      hourlyIsDay === undefined
    ) {
      continue;
    }

    const card = document.createElement('div');
    card.className =
      'flex flex-col items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-4 text-center transition hover:bg-white/[0.1]';

    const hourSpan = document.createElement('span');
    hourSpan.className = 'text-sm font-semibold text-slate-300';
    hourSpan.textContent = hourlyTime.split('T')[1] ?? '--:--';

    const iconBox = document.createElement('div');
    iconBox.className = 'h-10 w-10';
    iconBox.innerHTML = weatherCodeToDescription(hourlyCode, hourlyIsDay === 1).icon;

    const tempSpan = document.createElement('span');
    tempSpan.className = 'text-lg font-bold text-white tabular-nums';
    tempSpan.textContent = `${Math.round(hourlyTemp)}${unitHourlyTemp}`;

    const arrowBox = document.createElement('div');
    arrowBox.className = 'flex h-6 w-6 items-center justify-center';
    arrowBox.innerHTML = windArrow;
    arrowBox.style.transform = `rotate(${hourlyWindDir}deg)`;

    const windSpan = document.createElement('span');
    windSpan.className = 'text-xs font-medium text-slate-300';
    windSpan.textContent = `${Math.round(hourlyWind)} ${unitHourlyWind}`;

    card.append(hourSpan, iconBox, tempSpan, arrowBox, windSpan);
    hourlyForecast.appendChild(card);
  }
}

// ==========================================
// UI Reset
// ==========================================

function resetCard(): void {
  const unitSymbol = currentUnit === 'celsius' ? '°C' : '°F';

  placeName.textContent = '--';
  tempValue.textContent = `--${unitSymbol}`;
  windValue.textContent = '-- km/h';
  localTime.textContent = '--:--';
  localDate.textContent = '--';
  feelsLike.textContent = `--${unitSymbol}`;
  humidityValue.textContent = '--%';
  pressureValue.textContent = '-- hPa';
  precipitationValue.textContent = '-- mm';
  weatherDesc.textContent = '--';
  weatherIcon.innerHTML = '';
  sunriseValue.textContent = '--:--';
  sunsetValue.textContent = '--:--';
  dailyForecast.textContent = '';
  hourlyForecast.textContent = '';
}

// ==========================================
// Local Storage & History
// ==========================================

function getHistory(): string[] {
  const rawHistory = localStorage.getItem(HISTORY_STORAGE_KEY);
  if (!rawHistory) {
    return [];
  }
  try {
    const parsedHistory: unknown = JSON.parse(rawHistory);
    if (!Array.isArray(parsedHistory)) {
      return [];
    }
    const cities: string[] = [];
    for (const item of parsedHistory) {
      if (typeof item === 'string') {
        cities.push(item);
      }
    }
    return cities;
  } catch {
    return [];
  }
}

function showHistory(): void {
  const past = getHistory();
  historyList.textContent = '';

  past.forEach((city) => {
    const li = document.createElement('li');
    li.textContent = city;
    li.className = 'cursor-pointer rounded-lg bg-slate-800 px-3 py-2 hover:bg-slate-700';
    li.addEventListener('click', () => {
      if (isLoading) return;
      inputCity.value = city;
      citySearch();
    });
    historyList.appendChild(li);
  });
}

// ==========================================
// Weather Code Mapping
// ==========================================

function weatherCodeToDescription(code: number, isDay = true): { text: string; icon: string } {
  if (code === 0) {
    return { text: 'Açık', icon: isDay ? clear : clearNight };
  } else if (code >= 1 && code <= 3) {
    return { text: 'Parçalı bulutlu', icon: isDay ? partlyCloudy : partlyCloudyNight };
  } else if (code === 45 || code === 48) {
    return { text: 'Sisli', icon: foggy };
  } else if (code >= 51 && code <= 57) {
    return { text: 'Çiseleyen yağmur', icon: isDay ? drizzle : drizzleNight };
  } else if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return { text: 'Yağmurlu', icon: rainy };
  } else if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) {
    return { text: 'Karlı', icon: snowy };
  } else if (code >= 95) {
    return { text: 'Fırtınalı', icon: stormy };
  }

  return { text: 'Bulutlu', icon: cloudy };
}

// ==========================================
// DOM Helper Functions
// ==========================================

function getElement(id: string): HTMLElement {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Element bulunamadı: ${id}`);
  }
  return element;
}

function getInputElement(id: string): HTMLInputElement {
  const element = document.getElementById(id);
  if (!(element instanceof HTMLInputElement)) {
    throw new Error(`Input elementi bulunamadı: ${id}`);
  }
  return element;
}

function getButtonElement(id: string): HTMLButtonElement {
  const element = document.getElementById(id);
  if (!(element instanceof HTMLButtonElement)) {
    throw new Error(`Button elementi bulunamadı: ${id}`);
  }
  return element;
}

// ==========================================
// Runtime Type Guards
// ==========================================

function isObject(value: unknown): value is object {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNumberArray(value: unknown): value is number[] {
  if (!Array.isArray(value)) {
    return false;
  }
  return value.every((item) => typeof item === 'number');
}

function isStringArray(value: unknown): value is string[] {
  if (!Array.isArray(value)) {
    return false;
  }
  return value.every((item) => typeof item === 'string');
}

function isGeocodingResult(value: unknown): value is GeocodingResult {
  if (!isObject(value)) return false;
  if (!('name' in value) || !('latitude' in value) || !('longitude' in value)) return false;
  if (
    typeof value.name !== 'string' ||
    typeof value.latitude !== 'number' ||
    typeof value.longitude !== 'number'
  ) {
    return false;
  }

  if ('country' in value && value.country !== undefined && typeof value.country !== 'string') {
    return false;
  }
  return true;
}

function isGeocodingResponse(data: unknown): data is GeocodingResponse {
  if (!isObject(data)) return false;
  if (!('results' in data) || data.results === undefined) return true;
  if (!Array.isArray(data.results)) return false;

  for (const element of data.results) {
    if (!isGeocodingResult(element)) return false;
  }
  return true;
}

function isCurrentWeather(value: unknown): value is CurrentWeather {
  if (!isObject(value)) {
    return false;
  }
  if (
    !('temperature_2m' in value) ||
    !('wind_speed_10m' in value) ||
    !('time' in value) ||
    !('relative_humidity_2m' in value) ||
    !('apparent_temperature' in value) ||
    !('precipitation' in value) ||
    !('weather_code' in value) ||
    !('surface_pressure' in value) ||
    !('is_day' in value)
  ) {
    return false;
  }

  return (
    typeof value.temperature_2m === 'number' &&
    typeof value.wind_speed_10m === 'number' &&
    typeof value.time === 'string' &&
    typeof value.relative_humidity_2m === 'number' &&
    typeof value.apparent_temperature === 'number' &&
    typeof value.precipitation === 'number' &&
    typeof value.weather_code === 'number' &&
    typeof value.surface_pressure === 'number' &&
    typeof value.is_day === 'number'
  );
}

function isCurrentUnits(value: unknown): value is CurrentUnits {
  if (!isObject(value)) {
    return false;
  }
  if (
    !('temperature_2m' in value) ||
    !('wind_speed_10m' in value) ||
    !('relative_humidity_2m' in value) ||
    !('apparent_temperature' in value) ||
    !('precipitation' in value) ||
    !('surface_pressure' in value)
  ) {
    return false;
  }
  return (
    typeof value.temperature_2m === 'string' &&
    typeof value.wind_speed_10m === 'string' &&
    typeof value.relative_humidity_2m === 'string' &&
    typeof value.apparent_temperature === 'string' &&
    typeof value.precipitation === 'string' &&
    typeof value.surface_pressure === 'string'
  );
}

function isDailyWeather(value: unknown): value is DailyWeather {
  if (!isObject(value)) {
    return false;
  }
  if (
    !('time' in value) ||
    !('sunrise' in value) ||
    !('sunset' in value) ||
    !('temperature_2m_max' in value) ||
    !('weather_code' in value) ||
    !('temperature_2m_min' in value)
  ) {
    return false;
  }

  return (
    isStringArray(value.time) &&
    isStringArray(value.sunrise) &&
    isStringArray(value.sunset) &&
    isNumberArray(value.temperature_2m_max) &&
    isNumberArray(value.weather_code) &&
    isNumberArray(value.temperature_2m_min)
  );
}

function isDailyUnits(value: unknown): value is DailyUnits {
  if (!isObject(value)) {
    return false;
  }
  if (!('temperature_2m_max' in value) || !('temperature_2m_min' in value)) {
    return false;
  }
  return (
    typeof value.temperature_2m_max === 'string' && typeof value.temperature_2m_min === 'string'
  );
}

function isHourlyWeather(value: unknown): value is HourlyWeather {
  if (!isObject(value)) {
    return false;
  }
  if (
    !('time' in value) ||
    !('temperature_2m' in value) ||
    !('weather_code' in value) ||
    !('wind_speed_10m' in value) ||
    !('wind_direction_10m' in value) ||
    !('is_day' in value)
  ) {
    return false;
  }

  return (
    isStringArray(value.time) &&
    isNumberArray(value.temperature_2m) &&
    isNumberArray(value.weather_code) &&
    isNumberArray(value.wind_speed_10m) &&
    isNumberArray(value.wind_direction_10m) &&
    isNumberArray(value.is_day)
  );
}

function isHourlyUnits(value: unknown): value is HourlyUnits {
  if (!isObject(value)) {
    return false;
  }
  if (!('temperature_2m' in value) || !('wind_speed_10m' in value)) {
    return false;
  }
  return typeof value.temperature_2m === 'string' && typeof value.wind_speed_10m === 'string';
}

function isWeatherResponse(data: unknown): data is WeatherResponse {
  if (!isObject(data)) return false;
  if (
    !('current' in data) ||
    !('current_units' in data) ||
    !('daily' in data) ||
    !('daily_units' in data) ||
    !('hourly' in data) ||
    !('hourly_units' in data)
  )
    return false;
  return (
    isCurrentWeather(data.current) &&
    isCurrentUnits(data.current_units) &&
    isDailyUnits(data.daily_units) &&
    isDailyWeather(data.daily) &&
    isHourlyUnits(data.hourly_units) &&
    isHourlyWeather(data.hourly)
  );
}

// ==========================================
// Initialization
// ==========================================

resetCard();
showHistory();
