import axios from 'axios';
import type {
  WeatherData,
  RawOneCallResponse,
  GeocodingResponse,
  CurrentWeather,
} from '../types/weather';
import { parseForecastData, generateWeatherAnalysis, capitalizeWords } from '../utils/helpers';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const ONE_CALL_URL = 'https://api.openweathermap.org/data/3.0/onecall';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

/**
 * Validates that the API Key is configured and is not the default placeholder
 */
const validateApiKey = () => {
  if (!API_KEY || API_KEY === 'your_openweathermap_api_key_here' || API_KEY.trim() === '') {
    throw new Error(
      'OpenWeatherMap API key is missing or unconfigured. Please configure VITE_OPENWEATHER_API_KEY inside your .env file.'
    );
  }
};

/**
 * Transforms raw One Call 3.0 response into UI structure
 */
const parseOneCallResponse = (
  raw: RawOneCallResponse,
  cityName: string,
  country: string
): WeatherData => {
  const timezoneOffset = raw.timezone_offset;

  const current: CurrentWeather = {
    cityName: capitalizeWords(cityName),
    country,
    temp: raw.current.temp,
    feelsLike: raw.current.feels_like,
    tempMin: raw.daily[0]?.temp.min ?? raw.current.temp,
    tempMax: raw.daily[0]?.temp.max ?? raw.current.temp,
    humidity: raw.current.humidity,
    windSpeed: raw.current.wind_speed,
    pressure: raw.current.pressure,
    visibility: raw.current.visibility,
    conditionId: raw.current.weather[0].id,
    conditionMain: raw.current.weather[0].main,
    conditionDesc: raw.current.weather[0].description,
    icon: raw.current.weather[0].icon,
    sunrise: raw.current.sunrise,
    sunset: raw.current.sunset,
    timezone: timezoneOffset,
    dt: raw.current.dt,
  };

  const forecast = parseForecastData(raw, timezoneOffset);
  const analysis = generateWeatherAnalysis(forecast);

  return {
    current,
    forecast,
    analysis,
  };
};

/**
 * Fetches complete weather packet (current + 7-day parsed forecast & analysis) by City Name
 */
export const fetchWeatherByCity = async (city: string): Promise<WeatherData> => {
  validateApiKey();
  
  try {
    // 1. Resolve city to lat/lon first using Geocoding API to ensure high accuracy
    const geoResponse = await axios.get<GeocodingResponse[]>(
      `${GEO_URL}/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`
    );
    
    if (!geoResponse.data || geoResponse.data.length === 0) {
      throw new Error(`City "${city}" not found. Please double-check the spelling.`);
    }

    const { lat, lon, name, country } = geoResponse.data[0];

    // 2. Fetch One Call 3.0 weather data using coordinates
    const oneCallRes = await axios.get<RawOneCallResponse>(
      `${ONE_CALL_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );

    return parseOneCallResponse(oneCallRes.data, name, country);
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401) {
        throw new Error('Unauthorized API Key: Please verify that your VITE_OPENWEATHER_API_KEY is active and subscribed to One Call 3.0.');
      }
      if (error.response?.status === 404) {
        throw new Error(`City "${city}" not found. Please double-check the spelling.`);
      }
      throw new Error(error.response?.data?.message || 'Failed to fetch weather data from OpenWeatherMap API.');
    }
    throw error;
  }
};

/**
 * Fetches complete weather packet (current + 7-day parsed forecast & analysis) by Coordinates
 */
export const fetchWeatherByCoords = async (lat: number, lon: number): Promise<WeatherData> => {
  validateApiKey();

  try {
    // 1. Resolve coordinate to city name using Reverse Geocoding API
    let cityName = 'Unknown Location';
    let country = 'GPS';

    try {
      const geoResponse = await axios.get<GeocodingResponse[]>(
        `${GEO_URL}/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`
      );
      if (geoResponse.data && geoResponse.data.length > 0) {
        cityName = geoResponse.data[0].name;
        country = geoResponse.data[0].country;
      }
    } catch (e) {
      console.warn('Reverse geocoding failed, falling back to coordinate names', e);
    }

    // 2. Fetch One Call 3.0 weather data
    const oneCallRes = await axios.get<RawOneCallResponse>(
      `${ONE_CALL_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );

    // If reverse geocoding didn't get a city name, fallback to raw timezone string
    if (cityName === 'Unknown Location' && oneCallRes.data.timezone) {
      const parts = oneCallRes.data.timezone.split('/');
      cityName = parts[parts.length - 1].replace('_', ' ');
    }

    return parseOneCallResponse(oneCallRes.data, cityName, country);
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401) {
        throw new Error('Unauthorized API Key: Please verify that your VITE_OPENWEATHER_API_KEY is active and subscribed to One Call 3.0.');
      }
      throw new Error(error.response?.data?.message || 'Failed to fetch weather data from OpenWeatherMap API.');
    }
    throw error;
  }
};

/**
 * Fetch suggestions for search autocomplete
 */
export const fetchCitySuggestions = async (search: string): Promise<GeocodingResponse[]> => {
  if (!search || search.trim().length < 3) return [];
  validateApiKey();

  try {
    const response = await axios.get<GeocodingResponse[]>(
      `${GEO_URL}/direct?q=${encodeURIComponent(search)}&limit=5&appid=${API_KEY}`
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching city suggestions:', error);
    return [];
  }
};
