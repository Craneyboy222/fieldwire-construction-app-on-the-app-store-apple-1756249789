export const truncateString = (str: string, num: number): string => {
  if (str.length <= num) return str;
  return str.slice(0, num) + '...';
};

export const isEmptyString = (str: string): boolean => {
  return !str || str.trim().length === 0;
};
