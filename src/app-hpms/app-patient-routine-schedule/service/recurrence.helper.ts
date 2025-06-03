import { addDays, addWeeks, addMonths, isBefore } from 'date-fns';

export interface RecurrenceOptions {
  startDate: string; // ISO format (e.g., "2025-06-05")
  interval: number; // 1 for weekly, 2 for biweekly, etc.
  untilDate: string;
  recurrenceType: 'Weekly' | 'Biweekly' | 'Monthly' | 'Custom';
}

export function generateRecurringDates(opts: RecurrenceOptions): string[] {
  const results: string[] = [];

  let current = new Date(opts.startDate);
  const end = new Date(opts.untilDate);
  const interval = opts.interval;

  while (isBefore(current, end) || current.toDateString() === end.toDateString()) {
    results.push(current.toISOString().split('T')[0]);

    switch (opts.recurrenceType) {
      case 'Weekly':
        current = addWeeks(current, interval);
        break;
      case 'Biweekly':
        current = addWeeks(current, interval * 2);
        break;
      case 'Monthly':
        current = addMonths(current, interval);
        break;
      case 'Custom':
        current = addDays(current, interval);
        break;
    }
  }

  return results;
}
