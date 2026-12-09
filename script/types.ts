// ==========================================
// Current Weather Types
// ==========================================

// Real-time weather metrics returned by Open-Meteo `current` query
export interface CurrentWeather {
  time: string;
  temperature_2m: number;
  wind_speed_10m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  precipitation: number;
  weather_code: number;
  surface_pressure: number;
  is_day: number;
}

// Measurement units matching each field in `CurrentWeather` (e.g., "°C", "km/h", "hPa")
export interface CurrentUnits {
  temperature_2m: string;
  wind_speed_10m: string;
  relative_humidity_2m: string;
  apparent_temperature: string;
  precipitation: string;
  surface_pressure: string;
}

// ==========================================
// Daily Forecast Types
// ==========================================

// Parallel arrays indexed by day (0..4 for a 5-day forecast)
export interface DailyWeather {
  time: string[];
  sunrise: string[];
  sunset: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weather_code: number[];
}

export interface DailyUnits {
  temperature_2m_max: string;
  temperature_2m_min: string;
}

// ==========================================
// Root Forecast API Response
// ==========================================

// Top-level payload structure from `/v1/forecast`
export interface WeatherResponse {
  current: CurrentWeather;
  current_units: CurrentUnits;
  daily: DailyWeather;
  daily_units: DailyUnits;
  hourly: HourlyWeather;
  hourly_units: HourlyUnits;
}

// ==========================================
// Geocoding API Types
// ==========================================

export interface GeocodingResult {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
}

// `results` is omitted by Open-Meteo when no city matches the search query
export interface GeocodingResponse {
  results?: GeocodingResult[];
}

// ==========================================
// Hourly Forecast Types
// ==========================================

// Parallel hourly arrays indexed by hour from forecast start
export interface HourlyWeather {
  time: string[];
  temperature_2m: number[];
  weather_code: number[];
  wind_speed_10m: number[];
  wind_direction_10m: number[];
  is_day: number[];
}

export interface HourlyUnits {
  temperature_2m: string;
  wind_speed_10m: string;
}
