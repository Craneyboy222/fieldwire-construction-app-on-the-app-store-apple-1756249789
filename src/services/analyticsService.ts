import { Request, Response, NextFunction } from 'express';
import { Analytics } from 'google-analytics';

export class AnalyticsService {
  private analytics: Analytics;

  constructor() {
    this.analytics = new Analytics('YOUR_GOOGLE_ANALYTICS_TRACKING_ID');
  }

  async trackEvent(category: string, action: string, label: string, value: number): Promise<void> {
    try {
      await this.analytics.event(category, action, label, value);
    } catch (error) {
      console.error('Error tracking event:', error);
      throw new Error('Failed to track event');
    }
  }

  async trackPageView(url: string): Promise<void> {
    try {
      await this.analytics.pageview(url);
    } catch (error) {
      console.error('Error tracking page view:', error);
      throw new Error('Failed to track page view');
    }
  }
}
