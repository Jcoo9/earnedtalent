// Fixed event names only. No form data, text, candidate profiles or personal identifiers.
document.addEventListener('click', function(e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a) return;
  var u = new URL(a.href, location.href), eventName;
  if (u.hostname === 'calendly.com') eventName = 'consultation_booking_click';
  else if (u.origin === location.origin) {
    var page = u.pathname.split('/').pop();
    if (page === 'employers.html') eventName = 'employer_interest_click';
    if (page === 'candidates.html' || page === 'network.html') eventName = 'candidate_interest_click';
  }
  if (eventName) (window.dataLayer = window.dataLayer || []).push({event:eventName});
});
