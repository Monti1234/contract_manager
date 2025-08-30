import { format, parseISO } from 'date-fns';

export function formatCurrency(amount: number, currency: string = 'EUR'): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2
  }).format(amount);
}

export function formatDate(date: Date | string, formatString: string = 'dd/MM/yyyy'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatString);
}

export function formatDateTime(date: Date | string): string {
  return formatDate(date, 'dd/MM/yyyy HH:mm');
}

export function formatHours(hours: number): string {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return `${h}h${m > 0 ? ` ${m}min` : ''}`;
}

export function formatPercentage(value: number, total: number): string {
  if (total === 0) return '0%';
  const percentage = (value / total) * 100;
  return `${percentage.toFixed(1)}%`;
}

export function formatFullName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`;
}

export function formatContractNumber(id: string, year: string): string {
  const shortId = id.slice(-6).toUpperCase();
  return `CTR-${year}-${shortId}`;
}

export function formatStudentDisplay(student: { firstName: string; lastName: string; studentId: string }): string {
  return `${formatFullName(student.firstName, student.lastName)} (${student.studentId})`;
}

export function generateBatchNumber(monthYear: string, sequence: number): string {
  return `BATCH-${monthYear}-${sequence.toString().padStart(3, '0')}`;
}

export function parseMonthYear(monthYear: string): { year: number; month: number } {
  const [year, month] = monthYear.split('-').map(Number);
  return { year, month };
}

export function getCurrentMonthYear(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = (now.getMonth() + 1).toString().padStart(2, '0');
  return `${year}-${month}`;
}

export function getNextMonthYear(monthYear: string): string {
  const { year, month } = parseMonthYear(monthYear);
  if (month === 12) {
    return `${year + 1}-01`;
  }
  return `${year}-${(month + 1).toString().padStart(2, '0')}`;
}

export function getPreviousMonthYear(monthYear: string): string {
  const { year, month } = parseMonthYear(monthYear);
  if (month === 1) {
    return `${year - 1}-12`;
  }
  return `${year}-${(month - 1).toString().padStart(2, '0')}`;
}