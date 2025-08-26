/* Analytics utilities */

import { Analytics } from 'analytics-node';

const analytics = new Analytics('YOUR_WRITE_KEY');

export const trackEvent = (event: string, properties: Record<string, any>): void => {
  try {
    analytics.track({
      userId: 'user-id',
      event,
      properties
    });
  } catch (error) {
    console.error('Error tracking event:', error);
  }
};

export const identifyUser = (userId: string, traits: Record<string, any>): void => {
  try {
    analytics.identify({
      userId,
      traits
    });
  } catch (error) {
    console.error('Error identifying user:', error);
  }
};