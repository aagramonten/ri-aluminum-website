const query = new URLSearchParams(location.search);
const attribution = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']
  .filter(key => query.has(key))
  .map(key => key.slice(4) + '/' + query.get(key).slice(0, 40))
  .join(' ');
let campaign = attribution;
try {
  if (attribution) sessionStorage.setItem('riCampaign', attribution);
  campaign = attribution || sessionStorage.getItem('riCampaign') || '';
} catch {
  // Keep current URL attribution when storage is unavailable.
}

function trackLead(eventName) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, { campaign_label: campaign || 'directo' });
  }
}

document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || link.hostname !== 'wa.me' || event.defaultPrevented) return;
  trackLead(link.id === 'calendarWhatsapp' ? 'visit_whatsapp_click' : 'whatsapp_click');
});
