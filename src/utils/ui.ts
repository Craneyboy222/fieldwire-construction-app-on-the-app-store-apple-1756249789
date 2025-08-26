export const formatDate = (date: Date): string => {
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Intl.DateTimeFormat('en-US', options).format(date);
};

export const formatNumber = (number: number): string => {
  return new Intl.NumberFormat('en-US', { style: 'decimal' }).format(number);
};