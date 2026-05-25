import type { DailyForecast, RawOneCallResponse, WeatherAnalysisReport } from '../types/weather';

/**
 * Format timestamp into weekday name (e.g., "Monday")
 */
export const getWeekday = (timestamp: number, timezoneOffset: number = 0): string => {
  const date = new Date((timestamp + timezoneOffset) * 1000);
  return date.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
};

/**
 * Format timestamp into a clean date string (e.g., "May 25, 2026")
 */
export const formatDate = (timestamp: number, timezoneOffset: number = 0): string => {
  const date = new Date((timestamp + timezoneOffset) * 1000);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
};

/**
 * Format timestamp into a clean time string (e.g., "08:30 AM")
 */
export const formatTime = (timestamp: number, timezoneOffset: number = 0): string => {
  const date = new Date((timestamp + timezoneOffset) * 1000);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  });
};

/**
 * Capitalize every word in a string
 */
export const capitalizeWords = (str: string): string => {
  return str
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/**
 * Convert Celsius to Fahrenheit
 */
export const celsiusToFahrenheit = (celsius: number): number => {
  return (celsius * 9) / 5 + 32;
};

/**
 * Format temperature value based on selected unit
 */
export const formatTemperature = (celsius: number, unit: 'metric' | 'imperial'): string => {
  const value = unit === 'metric' ? celsius : celsiusToFahrenheit(celsius);
  return `${Math.round(value)}°${unit === 'metric' ? 'C' : 'F'}`;
};

/**
 * Format wind speed (m/s to mph for imperial)
 */
export const formatWindSpeed = (speedMs: number, unit: 'metric' | 'imperial'): string => {
  if (unit === 'metric') {
    return `${Math.round(speedMs * 3.6)} km/h`; // m/s to km/h is speed * 3.6
  } else {
    return `${Math.round(speedMs * 2.237)} mph`; // m/s to mph is speed * 2.237
  }
};

/**
 * Format visibility (meters to km or miles)
 */
export const formatVisibility = (meters: number, unit: 'metric' | 'imperial'): string => {
  if (unit === 'metric') {
    return `${(meters / 1000).toFixed(1)} km`;
  } else {
    return `${(meters / 1609.34).toFixed(1)} mi`;
  }
};

/**
 * Maps standard OpenWeatherMap condition codes to premium gradient background class
 */
export const getWeatherGradientClass = (conditionId: number): string => {
  if (conditionId >= 200 && conditionId < 300) return 'bg-weather-thunder';
  if (conditionId >= 300 && conditionId < 400) return 'bg-weather-drizzle';
  if (conditionId >= 500 && conditionId < 600) return 'bg-weather-rain';
  if (conditionId >= 600 && conditionId < 700) return 'bg-weather-snow';
  if (conditionId >= 700 && conditionId < 800) return 'bg-weather-mist';
  if (conditionId === 800) return 'bg-weather-clear';
  return 'bg-weather-clouds'; // 801-804
};

/**
 * Group 3-hour forecasts into daily summaries and run extrapolations for Days 6 & 7.
 */
export const parseForecastData = (
  raw: RawOneCallResponse,
  timezoneOffset: number
): DailyForecast[] => {
  // raw.daily contains 8 items. We return the first 7 days to get exactly 7 days
  return raw.daily.slice(0, 7).map((day) => {
    const dateObj = new Date((day.dt + timezoneOffset) * 1000);
    const dateKey = dateObj.toISOString().split('T')[0];

    return {
      date: dateKey,
      dayOfWeek: getWeekday(day.dt, timezoneOffset),
      temp: day.temp.day,
      tempMin: day.temp.min,
      tempMax: day.temp.max,
      humidity: day.humidity,
      windSpeed: day.wind_speed,
      conditionId: day.weather[0].id,
      conditionMain: day.weather[0].main,
      conditionDesc: day.weather[0].description,
      icon: day.weather[0].icon,
      pop: day.pop,
    };
  });
};

/**
 * Generate highly detailed Weather Analysis Report based on the 7-day forecast
 */
export const generateWeatherAnalysis = (forecast: DailyForecast[]): WeatherAnalysisReport => {
  let totalTemp = 0;
  let peakTemp = -Infinity;
  let lowestTemp = Infinity;
  let peakTempDay = '';
  let lowestTempDay = '';
  let rainDaysCount = 0;
  let highWindCount = 0;
  
  forecast.forEach((day) => {
    totalTemp += day.temp;
    if (day.tempMax > peakTemp) {
      peakTemp = day.tempMax;
      peakTempDay = day.dayOfWeek;
    }
    if (day.tempMin < lowestTemp) {
      lowestTemp = day.tempMin;
      lowestTempDay = day.dayOfWeek;
    }
    
    // Check for precipitation (rain, snow, thunder, drizzle or high precipitation probability)
    const isPrecip = (day.conditionId >= 200 && day.conditionId < 600) || day.pop > 0.4;
    if (isPrecip) rainDaysCount++;
    
    // High wind speed threshold (> 8 m/s, or approx 28.8 km/h)
    if (day.windSpeed > 8) highWindCount++;
  });

  const averageTemp = totalTemp / forecast.length;
  
  // Determine general temperature trend
  const earlyAvg = (forecast[0].temp + forecast[1].temp) / 2;
  const lateAvg = (forecast[forecast.length - 1].temp + forecast[forecast.length - 2].temp) / 2;
  const tempDifference = lateAvg - earlyAvg;

  let tempTrend: 'rising' | 'falling' | 'stable' = 'stable';
  if (tempDifference > 1.5) tempTrend = 'rising';
  else if (tempDifference < -1.5) tempTrend = 'falling';

  // Warnings
  const rainWarning = rainDaysCount > 0;
  const windAlert = highWindCount > 0;

  // Build high-quality personalized recommendations
  let recommendation = '';
  if (rainWarning && windAlert) {
    recommendation = `Unsettled weather ahead with active rain clouds and blustery winds. It's recommended to pack high-wind umbrellas or windbreakers, and consider pivoting to indoor activities where possible.`;
  } else if (rainWarning) {
    recommendation = `Pack an umbrella this week. Precipitation is anticipated on multiple days, especially around mid-week. Keep a tab on local hourly radar before heading outdoors.`;
  } else if (windAlert) {
    recommendation = `Breezy conditions are forecast across several days. Secure lightweight outdoor furniture and expect gusty winds during outdoor commutes. Excellent for wind sports, but pack a light jacket.`;
  } else if (averageTemp > 28) {
    recommendation = `A warm period is expected. Stay hydrated, apply SPF sunscreen during midday hours, and arrange demanding outdoor activities in the cooler morning or late evening windows.`;
  } else if (averageTemp < 10) {
    recommendation = `Chilly weather dominates this week. Layer up with warm thermals and coats. Keep active indoors and watch out for early morning frost or icy road patches.`;
  } else {
    recommendation = `Stunning, stable, and highly favorable weather conditions are anticipated this week! Perfect for outdoor sports, picnics, washing the car, or running errands under clear skies.`;
  }

  // Find best outdoor slots (Clear, warm, calm days)
  const bestOutdoorSlots: string[] = [];
  forecast.forEach((day) => {
    // Favorable conditions: temperature between 14C and 27C, wind speed < 7m/s, rain probability < 0.25
    const isTempNice = day.temp >= 14 && day.temp <= 28;
    const isCalm = day.windSpeed < 7;
    const isDry = day.pop < 0.25 && day.conditionId >= 800; // clear or partly cloudy
    
    if (isTempNice && isCalm && isDry) {
      bestOutdoorSlots.push(`${day.dayOfWeek} (Midday)`);
    }
  });

  // If no perfect slot found, pick the day with lowest precipitation risk and moderate temp
  if (bestOutdoorSlots.length === 0) {
    const sortedByPop = [...forecast].sort((a, b) => a.pop - b.pop || b.temp - a.temp);
    bestOutdoorSlots.push(`${sortedByPop[0].dayOfWeek} (Best available)`);
    if (sortedByPop.length > 1) {
      bestOutdoorSlots.push(`${sortedByPop[1].dayOfWeek} (Alternative)`);
    }
  }

  return {
    tempTrend,
    averageTemp: Math.round(averageTemp * 10) / 10,
    peakTemp: Math.round(peakTemp * 10) / 10,
    lowestTemp: Math.round(lowestTemp * 10) / 10,
    peakTempDay,
    lowestTempDay,
    totalPrecipitationDays: rainDaysCount,
    rainWarning,
    windAlert,
    recommendation,
    bestOutdoorSlots: bestOutdoorSlots.slice(0, 3), // max 3
  };
};
