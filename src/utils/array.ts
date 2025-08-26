export const removeDuplicates = <T>(array: T[]): T[] => {
  return Array.from(new Set(array));
};

export const arrayIntersection = <T>(array1: T[], array2: T[]): T[] => {
  return array1.filter(value => array2.includes(value));
};
