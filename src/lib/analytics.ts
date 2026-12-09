/**
 * BindaasBuddy Lightweight Analytics Event Dispatcher
 * Ready for future backend or analytics provider integration (e.g. PostHog, Google Analytics)
 */

export type AnalyticsEvent =
  | { name: 'search_submitted'; properties: { city: string; activity: string; buddyType: string } }
  | { name: 'experience_clicked'; properties: { id: string; title: string; price: number } }
  | { name: 'buddy_profile_clicked'; properties: { id: string; name: string } }
  | { name: 'buddy_favorited'; properties: { id: string; name: string } }
  | { name: 'buddy_unfavorited'; properties: { id: string; name: string } }
  | { name: 'become_buddy_clicked'; properties: { source: string } };

export function trackEvent(event: AnalyticsEvent): void {
  // In development / prototype mode, log deterministic events
  if (process.env.NODE_ENV !== 'production') {
    // console.info(`[Analytics Event]: ${event.name}`, event.properties);
  }
}

