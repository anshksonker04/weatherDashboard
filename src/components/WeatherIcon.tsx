import React from 'react';
import {
  WiDaySunny,
  WiNightClear,
  WiDayCloudy,
  WiNightAltCloudy,
  WiCloudy,
  WiDayShowers,
  WiNightAltShowers,
  WiDayRain,
  WiNightAltRain,
  WiDayThunderstorm,
  WiNightAltThunderstorm,
  WiDaySnow,
  WiNightAltSnow,
  WiDayFog,
  WiNightFog,
} from 'react-icons/wi';

interface WeatherIconProps {
  conditionId: number;
  iconCode: string;
  className?: string;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ conditionId, iconCode, className = 'w-12 h-12' }) => {
  const isNight = iconCode.endsWith('n');

  // Thunderstorms (200-299)
  if (conditionId >= 200 && conditionId < 300) {
    return isNight ? (
      <WiNightAltThunderstorm className={`${className} text-purple-400 dark:text-purple-300`} />
    ) : (
      <WiDayThunderstorm className={`${className} text-amber-500 animate-pulse`} />
    );
  }

  // Drizzle (300-399)
  if (conditionId >= 300 && conditionId < 400) {
    return isNight ? (
      <WiNightAltShowers className={`${className} text-sky-400 dark:text-sky-300`} />
    ) : (
      <WiDayShowers className={`${className} text-sky-400 animate-bounce`} />
    );
  }

  // Rain (500-599)
  if (conditionId >= 500 && conditionId < 600) {
    // Heavy rain (502, 503, 504, 522) or generic
    const isHeavy = [502, 503, 504, 522].includes(conditionId);
    const rainClass = isHeavy ? 'animate-bounce' : 'animate-pulse';
    return isNight ? (
      <WiNightAltRain className={`${className} text-blue-500 dark:text-blue-400 ${rainClass}`} />
    ) : (
      <WiDayRain className={`${className} text-blue-400 dark:text-blue-300 ${rainClass}`} />
    );
  }

  // Snow (600-699)
  if (conditionId >= 600 && conditionId < 700) {
    return isNight ? (
      <WiNightAltSnow className={`${className} text-slate-100 dark:text-slate-300 animate-pulse-slow`} />
    ) : (
      <WiDaySnow className={`${className} text-slate-200 dark:text-slate-100 animate-pulse-slow`} />
    );
  }

  // Atmosphere / Mist / Fog (700-799)
  if (conditionId >= 700 && conditionId < 800) {
    return isNight ? (
      <WiNightFog className={`${className} text-slate-400 dark:text-slate-500`} />
    ) : (
      <WiDayFog className={`${className} text-slate-300 dark:text-slate-400`} />
    );
  }

  // Clear Sky (800)
  if (conditionId === 800) {
    return isNight ? (
      <WiNightClear className={`${className} text-indigo-300 dark:text-indigo-200`} />
    ) : (
      <WiDaySunny className={`${className} text-amber-400 animate-spin-slow`} />
    );
  }

  // Clouds (801-804)
  // Few clouds (801) vs overcast (804)
  if (conditionId === 801 || conditionId === 802) {
    return isNight ? (
      <WiNightAltCloudy className={`${className} text-indigo-200`} />
    ) : (
      <WiDayCloudy className={`${className} text-amber-200 animate-float`} />
    );
  }

  // Overcast
  return <WiCloudy className={`${className} text-slate-300 dark:text-slate-400 animate-float`} />;
};
export default WeatherIcon;
