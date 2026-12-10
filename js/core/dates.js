const pad = n => String(n).padStart(2, '0');

/** "YYYY-MM-DD" for the given date in local time. */
export function localDayKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
