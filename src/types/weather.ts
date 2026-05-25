export interface Coordinates {
  lat: number;
  lon: number;
}

export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface RawOneCallResponse {
  lat: number;
  lon: number;
  timezone: string;
  timezone_offset: number;
  current: {
    dt: number;
    sunrise: number;
    sunset: number;
    temp: number;
    feels_like: number;
    pressure: number;
    humidity: number;
    dew_point: number;
    uvi: number;
    clouds: number;
    visibility: number;
    wind_speed: number;
    wind_deg: number;
    wind_gust?: number;
    weather: WeatherCondition[];
  };
  daily: Array<{
    dt: number;
    sunrise: number;
    sunset: number;
    moonrise: number;
    moonset: number;
    moon_phase: number;
    summary?: string;
    temp: {
      day: number;
      min: number;
      max: number;
      night: number;
      eve: number;
      morn: number;
    };
    feels_like: {
      day: number;
      night: number;
      eve: number;
      morn: number;
    };
    pressure: number;
    humidity: number;
    dew_point: number;
    wind_speed: number;
    wind_deg: number;
    wind_gust?: number;
    weather: WeatherCondition[];
    clouds: number;
    pop: number; // Probability of precipitation (0 to 1)
    rain?: number;
    snow?: number;
    uvi: number;
  }>;
}

export interface GeocodingResponse {
  name: string;
  local_names?: Record<string, string>;
  lat: number;
  lon: number;
  country: string;
  state?: string;
}

// UI Parsed Data structures
export interface CurrentWeather {
  cityName: string;
  country: string;
  temp: number;
  feelsLike: number;
  tempMin: number;
  tempMax: number;
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
  conditionId: number;
  conditionMain: string;
  conditionDesc: string;
  icon: string;
  sunrise: number;
  sunset: number;
  timezone: number;
  dt: number;
}

export interface DailyForecast {
  date: string; // e.g. "2026-05-25"
  dayOfWeek: string; // e.g. "Monday"
  temp: number; // Midday or day temp
  tempMin: number;
  tempMax: number;
  humidity: number;
  windSpeed: number;
  conditionId: number;
  conditionMain: string;
  conditionDesc: string;
  icon: string;
  pop: number; // Probability of precipitation
  isProjection?: boolean; // True if projection (No longer needed since One Call provides 8 days, but let's keep it for compatibility)
}

export interface WeatherAnalysisReport {
  tempTrend: 'rising' | 'falling' | 'stable';
  averageTemp: number;
  peakTemp: number;
  lowestTemp: number;
  peakTempDay: string;
  lowestTempDay: string;
  totalPrecipitationDays: number;
  rainWarning: boolean;
  windAlert: boolean;
  recommendation: string;
  bestOutdoorSlots: string[];
}

export interface WeatherData {
  current: CurrentWeather;
  forecast: DailyForecast[];
  analysis: WeatherAnalysisReport;
}

export type TemperatureUnit = 'metric' | 'imperial';
