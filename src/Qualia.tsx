import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { EmailLink, PhoneLink } from './ContactLinks';
import { track, type QualiaIntent } from './analytics';

function showWidget() {
  const stage = document.querySelector<HTMLIFrameElement>('iframe[name="stage"]');
  if (!stage?.contentWindow) return false;

  stage.contentWindow.parent.postMessage(
    {
      type: 'call',
      method: 'show',
      arguments: { frame: 'stage' },
      namespace: '__QualiaWindowMessenger__'
    },
    window.location.origin
  );
  return true;
}

export function useQualia() {
  const dialog = useRef<HTMLDialogElement>(null);
  const intent = useRef<QualiaIntent>('quote');
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    if (!waiting) return;
    // A visitor may click before the asynchronous widget has created its stage.
    const interval = window.setInterval(() => {
      if (showWidget()) setWaiting(false);
    }, 100);
    const timeout = window.setTimeout(() => {
      setWaiting(false);
      dialog.current?.showModal();
      track('qualia_unavailable', intent.current);
    }, 3500);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [waiting]);

  function open(action: QualiaIntent) {
    if (waiting) return;
    intent.current = action;
    track(action === 'quote' ? 'quote_click' : 'closings_click');
    if (!showWidget()) setWaiting(true);
  }

  function retry() {
    dialog.current?.close();
    track('qualia_retry', intent.current);
    if (showWidget()) return;

    const loader = document.getElementById('qualia-quote-widget-loader');
    if (loader) {
      const script = document.createElement('script');
      for (const { name, value } of loader.attributes) script.setAttribute(name, value);
      loader.replaceWith(script);
    }
    setWaiting(true);
  }

  const fallback = (
    <dialog ref={dialog} aria-labelledby="qualia-error">
      <button
        type="button"
        className="close"
        aria-label="Close"
        onClick={() => dialog.current?.close()}
      >
        <X />
      </button>
      <h2 id="qualia-error">Qualia is unavailable</h2>
      <p>We couldn’t load Qualia. Please contact Maryann Lee for help with a quote or closing.</p>
      <div className="contact-links">
        <PhoneLink />
        <EmailLink />
      </div>
      <button className="primary" onClick={retry}>
        Try again
      </button>
    </dialog>
  );

  return { open, waiting, fallback };
}
