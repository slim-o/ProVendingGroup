// Simple analytics tracking system
interface AnalyticsEvent {
  event: string;
  timestamp: number;
  page?: string;
  data?: Record<string, any>;
}

class Analytics {
  private events: AnalyticsEvent[] = [];
  private sessionId: string;

  constructor() {
    this.sessionId = this.generateSessionId();
    this.loadStoredEvents();
    this.trackPageView();
    
    // Track page navigation
    this.setupPageTracking();
  }

  private generateSessionId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private loadStoredEvents(): void {
    try {
      const stored = localStorage.getItem('pvg_analytics');
      if (stored) {
        this.events = JSON.parse(stored);
      }
    } catch (error) {
      console.warn('Failed to load analytics data:', error);
    }
  }

  private saveEvents(): void {
    try {
      // Keep only last 1000 events to prevent storage bloat
      const eventsToSave = this.events.slice(-1000);
      localStorage.setItem('pvg_analytics', JSON.stringify(eventsToSave));
    } catch (error) {
      console.warn('Failed to save analytics data:', error);
    }
  }

  private setupPageTracking(): void {
    // Track initial page load
    this.trackPageView();
    
    // Track navigation changes (for SPAs)
    let lastPath = window.location.pathname;
    const observer = new MutationObserver(() => {
      if (window.location.pathname !== lastPath) {
        lastPath = window.location.pathname;
        this.trackPageView();
      }
    });
    
    observer.observe(document.body, { 
      childList: true, 
      subtree: true 
    });
  }

  track(event: string, data?: Record<string, any>): void {
    const analyticsEvent: AnalyticsEvent = {
      event,
      timestamp: Date.now(),
      page: window.location.pathname,
      data: {
        sessionId: this.sessionId,
        userAgent: navigator.userAgent,
        referrer: document.referrer,
        ...data
      }
    };

    this.events.push(analyticsEvent);
    this.saveEvents();

    // Console log for development
    if (process.env.NODE_ENV === 'development') {
      console.log('Analytics Event:', analyticsEvent);
    }
  }

  trackPageView(): void {
    this.track('page_view', {
      path: window.location.pathname,
      search: window.location.search,
      title: document.title
    });
  }

  trackFormSubmission(formType: string, success: boolean, data?: Record<string, any>): void {
    this.track('form_submission', {
      formType,
      success,
      ...data
    });
  }

  trackButtonClick(buttonName: string, location?: string): void {
    this.track('button_click', {
      buttonName,
      location
    });
  }

  trackError(error: string, context?: string): void {
    this.track('error', {
      error,
      context
    });
  }

  getEvents(eventType?: string): AnalyticsEvent[] {
    if (eventType) {
      return this.events.filter(event => event.event === eventType);
    }
    return [...this.events];
  }

  getAnalyticsSummary(): {
    totalEvents: number;
    pageViews: number;
    formSubmissions: number;
    uniquePages: string[];
    sessionDuration: number;
  } {
    const pageViews = this.getEvents('page_view');
    const formSubmissions = this.getEvents('form_submission');
    
    const uniquePages = Array.from(new Set(
      pageViews.map(event => event.data?.path).filter(Boolean)
    ));

    const firstEvent = this.events[0];
    const lastEvent = this.events[this.events.length - 1];
    const sessionDuration = firstEvent && lastEvent 
      ? lastEvent.timestamp - firstEvent.timestamp 
      : 0;

    return {
      totalEvents: this.events.length,
      pageViews: pageViews.length,
      formSubmissions: formSubmissions.length,
      uniquePages,
      sessionDuration
    };
  }

  exportData(): string {
    return JSON.stringify({
      sessionId: this.sessionId,
      events: this.events,
      summary: this.getAnalyticsSummary()
    }, null, 2);
  }

  clearData(): void {
    this.events = [];
    localStorage.removeItem('pvg_analytics');
  }
}

// Create singleton instance
export const analytics = new Analytics();

// Export for use in components
export default analytics;