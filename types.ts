export interface GeocodingResult {
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
}

export interface CurrentWeather {
  temperature_2m: number;
  wind_speed_10m: number;
}
export interface CurrentUnits {
  temperature_2m: string;
  wind_speed_10m: string;
}

export interface WeatherResponse {
  current: CurrentWeather;
  current_units: CurrentUnits;
}
