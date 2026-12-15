type EventName =
  | 'quote_click'
  | 'closings_click'
  | 'phone_click'
  | 'email_click'
  | 'qualia_unavailable'
  | 'qualia_retry';

export type QualiaIntent = 'quote' | 'closings';

declare global {
  interface Window {
    gtag?: (command: 'event', name: EventName, params?: { intent: QualiaIntent }) => void;
  }
}

// Track intent only. Qualia handles the transaction in a separate frame.
export function track(name: EventName, intent?: QualiaIntent) {
  try {
    if (intent) window.gtag?.('event', name, { intent });
    else window.gtag?.('event', name);
  } catch {
    // A blocked analytics script must never interrupt a quote or a contact link.
  }
}
