/* Address utilities */

import { geocode } from 'node-geocoder';

export const geocodeAddress = async (address: string): Promise<{ latitude: number; longitude: number } | null> => {
  try {
    const geocoder = geocode({ provider: 'openstreetmap' });
    const res = await geocoder.geocode(address);
    if (res.length > 0) {
      return { latitude: res[0].latitude, longitude: res[0].longitude };
    }
    return null;
  } catch (error) {
    console.error('Error geocoding address:', error);
    throw new Error('Geocoding failed');
  }
};