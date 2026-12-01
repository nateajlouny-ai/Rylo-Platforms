/* =====================================================================
   Meta Pixel — the ONLY place the pixel is installed on this site.
   Every page loads this file once in <head>. It runs the official base
   code, initialises pixel 28143673481975988 once and sends one PageView.
   Page-specific events (Contact on Get Pricing clicks, Schedule + Lead on
   /booked) live in those pages and call fbq() — they never re-init.
   ===================================================================== */
(function (w, d) {
  if (w.__ryloPixelReady) return; // guard: never initialise twice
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

  w.fbq('init', '28143673481975988');
  w.fbq('track', 'PageView');

  /* Shared helper for event IDs (used by page-level events) */
  w.ryloEventId = function () {
    if (w.crypto && typeof w.crypto.randomUUID === 'function') return w.crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
  };
})(window, document);
