export const capitalizeFirstLetter = (string: string): string => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};

export const formatNumber = (number: number, decimals: number = 2): string => {
  return number.toFixed(decimals);
};
