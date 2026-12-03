import type {
  CurrentUnits,
  CurrentWeather,
  GeocodingResponse,
  GeocodingResult,
  WeatherResponse,
} from './types';

const inputCity = getInputElement('inputCity');
const btnSearch = getButtonElement('btnSearch');
const btnClear = getButtonElement('btnClear');
const weatherResult = getElement('weatherResult');
const placeName = getElement('placeName');
const tempValue = getElement('tempValue');
const windValue = getElement('windValue');
const inputSpan = getElement('inputSpan');
const historyList = getElement('history');
const HISTORY_STORAGE_KEY = 'gecmis';
const MAX_HISTORY_ITEMS = 5;
btnSearch.addEventListener('click', citySearch);

btnClear.addEventListener('click', () => {
  if (localStorage.getItem(HISTORY_STORAGE_KEY) !== null) {
    localStorage.removeItem(HISTORY_STORAGE_KEY);
    inputSpan.textContent = 'Liste temizlendi';
  } else {
    inputSpan.textContent = 'Liste zaten boş';
  }
  showHistory();
});

async function citySearch(): Promise<void> {
  try {
    const cityName = inputCity.value.trim();
    if (cityName === '') {
      inputSpan.textContent = 'hata lütfen bir şehir ismi giriniz';
      weatherResult.textContent = '';
      return;
    }
    weatherResult.textContent = 'Yükleniyor...';
    btnSearch.disabled = true;
    inputSpan.textContent = '';
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`;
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
      resetCard();
      return;
    }

    const lat = firstResult.latitude;
    const lon = firstResult.longitude;
    const foundName = firstResult.name;
    const country = firstResult.country;
    const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m`;
    const weatherResponse = await fetch(weatherURL);
    if (!weatherResponse.ok) {
      throw new Error(`Hava durumu bilgisi alınamadı (Hata kodu: ${weatherResponse.status})`);
    }

    const weatherData: unknown = await weatherResponse.json();
    if (!isWeatherResponse(weatherData)) {
      throw new Error('Hava durumu servisinden beklenmeyen bir veri geldi.');
    }
    const temperature = weatherData.current.temperature_2m;
    const wind = weatherData.current.wind_speed_10m;
    const unitTemp = weatherData.current_units.temperature_2m;
    const unitWind = weatherData.current_units.wind_speed_10m;

    placeName.textContent = country ? `${foundName}, ${country}` : foundName;
    tempValue.textContent = `${temperature} ${unitTemp}`;
    windValue.textContent = `Rüzgar: ${wind} ${unitWind}`;
    weatherResult.textContent = '';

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
  }
}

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

function resetCard(): void {
  placeName.textContent = '--';
  tempValue.textContent = '--';
  windValue.textContent = 'Rüzgar: --';
}

function showHistory(): void {
  const past = getHistory();
  historyList.textContent = '';

  past.forEach((city) => {
    const li = document.createElement('li');
    li.textContent = city;
    li.className = 'cursor-pointer rounded-lg bg-slate-800 px-3 py-2 hover:bg-slate-700';
    li.addEventListener('click', () => {
      inputCity.value = city;
      citySearch();
    });
    historyList.appendChild(li);
  });
}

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

function isObject(value: unknown): value is object {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isCurrentWeather(value: unknown): value is CurrentWeather {
  if (!isObject(value)) return false;
  if (!('temperature_2m' in value) || !('wind_speed_10m' in value)) return false;
  return typeof value.temperature_2m === 'number' && typeof value.wind_speed_10m === 'number';
}

function isCurrentUnits(value: unknown): value is CurrentUnits {
  if (!isObject(value)) return false;
  if (!('temperature_2m' in value) || !('wind_speed_10m' in value)) return false;
  return typeof value.temperature_2m === 'string' && typeof value.wind_speed_10m === 'string';
}

function isWeatherResponse(data: unknown): data is WeatherResponse {
  if (!isObject(data)) return false;
  if (!('current' in data) || !('current_units' in data)) return false;
  return isCurrentWeather(data.current) && isCurrentUnits(data.current_units);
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

showHistory();
