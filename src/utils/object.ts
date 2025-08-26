/* Object utilities */

export const deepClone = (obj: any): any => {
  return JSON.parse(JSON.stringify(obj));
};

export const deepMerge = (target: any, source: any): any => {
  if (typeof target !== 'object' || typeof source !== 'object') {
    return source;
  }
  for (const key in source) {
    if (source[key] instanceof Object && key in target) {
      Object.assign(source[key], deepMerge(target[key], source[key]));
    }
  }
  return { ...target, ...source };
};

export const isEmptyObject = (obj: any): boolean => {
  return Object.keys(obj).length === 0 && obj.constructor === Object;
};