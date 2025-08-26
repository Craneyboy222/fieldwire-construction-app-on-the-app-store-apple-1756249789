import { format, parseISO } from 'date-fns';

export const formatDate = (date: Date | string, dateFormat: string = 'yyyy-MM-dd'): string => {
  const parsedDate = typeof date === 'string' ? parseISO(date) : date;
  return format(parsedDate, dateFormat);
};

export const getCurrentDate = (): string => {
  return format(new Date(), 'yyyy-MM-dd');
};
