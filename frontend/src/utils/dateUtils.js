import { addDays } from 'date-fns';

export const DAY_WIDTH = 150;
export const ROW_HEIGHT = 78;
export const HEADER_HEIGHT = 52;

export function generateDateRange(start, days) {
  const result = [];
  for (let i = 0; i < days; i++) {
    result.push(addDays(start, i));
  }
  return result;
}

export function getPositionForDate(date, timelineStart) {
  const d = startOfDay(date);
  const s = startOfDay(timelineStart);
  const diff = (d - s) / (1000 * 60 * 60 * 24);
  return diff * DAY_WIDTH;
}

export function getDateFromPosition(x, timelineStart) {
  const days = Math.floor(x / DAY_WIDTH);
  return addDays(timelineStart, days);
}

export function startOfDay(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function formatDateShort(date) {
  const d = new Date(date);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[d.getMonth()]} ${d.getDate()}`;
}

export function getDayName(date) {
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  return days[new Date(date).getDay()];
}

export function isToday(date) {
  const today = new Date();
  const d = new Date(date);
  return d.getFullYear() === today.getFullYear() &&
    d.getMonth() === today.getMonth() &&
    d.getDate() === today.getDate();
}

export function isWeekend(date) {
  const day = new Date(date).getDay();
  return day === 0 || day === 6;
}
