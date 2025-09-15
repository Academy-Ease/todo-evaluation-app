export function isToday(date: Date | string): boolean {
  const today = new Date();
  const d = new Date(date);
  return (
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear()
  );
}

export function isThisWeek(date: Date | string): boolean {
  const now = new Date();
  const d = new Date(date);
  const current = new Date(now); // preserve original now
  const startOfWeek = new Date(current.setDate(current.getDate() - current.getDay()));
  startOfWeek.setHours(0, 0, 0, 0);
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);
  return d >= startOfWeek && d <= endOfWeek;
}

export function isInRange(date: Date | string, from: string, to: string): boolean {
  if (!from || !to) return false;
  const d = new Date(date);
  const fromDate = new Date(from);
  const toDate = new Date(to);
  toDate.setHours(23, 59, 59, 999);
  return d >= fromDate && d <= toDate;
}
