/* =====================================================================
   Meta Pixel — the ONLY place the pixel is installed on this site.
   Every page loads this file once in <head>. It runs the official base
   code, initialises pixel 1438247821148118 once and sends one PageView.
   Page-specific events (Contact on Get Pricing clicks, Schedule + Lead on
   /booked) live in those pages and call fbq() — they never re-init.
   ===================================================================== */
(function (w, d) {
  if (w.__ryloPixelReady) return; // guard: never initialise twice
  if (w.__ryloBreakingOut) return; // /booked loaded inside an iframe and is moving to the top window

  w.__ryloPixelReady = true;

  /* Official Meta Pixel base code */
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(w, d,'script',
  'https://connect.facebook.net/en_US/fbevents.js');

  /* /apply: no automatic events (Meta's SubscribedButtonClick on every tap) so the
     page only ever sends PageView + its own Lead. Must run before init. */
  if (/^\/apply\/?$/.test(w.location.pathname)) w.fbq('set', 'autoConfig', false, '1438247821148118');
  w.fbq('init', '1438247821148118');
  w.fbq('track', 'PageView');

  /* Shared helper for event IDs (used by page-level events) */
  w.ryloEventId = function () {
    if (w.crypto && typeof w.crypto.randomUUID === 'function') return w.crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
  };

  /* Schedule (+ Lead) for a completed booking. Schedule always; Lead is skipped
     when /apply already fired one (sessionStorage rylo_lead_fired, 30 min).
     Called from /booked and from the calendar host page when the GHL widget
     posts "msgsndr-booking-complete". sessionStorage is shared by every
     ryloplatforms.com page in the tab, so whichever runs first wins and the
     other is a no-op for 30 minutes. One booking = one pair of eventIDs. */
  var BOOKED_KEY = 'rylo_booked_fired_at', IDS_KEY = 'rylo_booked_event_ids', BOOKED_MS = 30 * 60 * 1000;
  w.ryloTrackBooking = function () {
    var now = Date.now(), ids = null;
    try {
      var last = parseInt(w.sessionStorage.getItem(BOOKED_KEY), 10);
      if (last && now - last < BOOKED_MS) return false;
      ids = JSON.parse(w.sessionStorage.getItem(IDS_KEY) || 'null');
    } catch (e) {}
    if (!ids || !ids.schedule || !ids.lead) {
      var base = w.ryloEventId();
      ids = { schedule: 'schedule-' + base, lead: 'lead-' + base };
    }
    try {
      w.sessionStorage.setItem(BOOKED_KEY, String(now));
      w.sessionStorage.setItem(IDS_KEY, JSON.stringify(ids));
    } catch (e) {}
    w.fbq('track', 'Schedule', {}, { eventID: ids.schedule });
    /* Lead only if /apply hasn't already sent one in the last 30 minutes */
    var leadAt = 0;
    try { leadAt = parseInt(w.sessionStorage.getItem('rylo_lead_fired'), 10); } catch (e) {}
    if (!(leadAt && now - leadAt < BOOKED_MS)) w.fbq('track', 'Lead', {}, { eventID: ids.lead });
    return true;
  };
})(window, document);
