/* Event configuration */

export const EVENT_CONFIG = {
  eventBus: {
    retryInterval: 5000,
    maxRetries: 5
  },
  logLevel: 'info',
  logFormat: 'json',
  errorNotification: {
    enabled: true,
    email: 'devops@enterpriseapp.com'
  }
};
