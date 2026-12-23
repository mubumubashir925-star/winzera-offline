let deferredPrompt = null;
let installBannerClosed = false;

function closeInstallBanner() {
    installBannerClosed = true;

    var banner = document.getElementById('installBanner');
    if (banner) banner.style.display = 'none';
}

// =============================================
// APP VERSION & CHANGELOG
// =============================================
var APP_VERSION = '1.18.0';   // Must match CACHE_VERSION in sw.js (or keep separate)
var CHANGELOG = [
  {version:'1.18.0',date:'Dec 2026',changes:['New Individual mode: Setup &rarr; Competition Mode. Switching keeps all saved data.']},
  { version: '1.16.0', date: '2026-08-01', changes: [
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg> Import now shows a clear warning with a summary of what\'s in the backup before overwriting your data — no more accidental one-tap imports.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg> New "Open Section Limit" in Setup — a separate max-items cap just for Open Section items, alongside the existing On-Stage/Off-Stage limits.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Individual Championship / Item Limit toggles are now proper switches, and only apply to Open Section items — regular items are unaffected.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg> Removed the automatic "What\'s New" popup on launch — still available anytime from the menu.'
  ]},
  { version: '1.15.0', date: '2026-07-31', changes: [
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18"/><path d="M12 3a15 15 0 0 0 0 18"/></svg> New "Open / Cross-Section" toggle for Sections — items under an Open Section (e.g. "General") now accept participants from every other section.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M5 4H3v2a4 4 0 0 0 4 4"/><path d="M19 4h2v2a4 4 0 0 1-4 4"/></svg> Items can now be excluded from the Individual Championship (still counts for Team Points) via a new toggle on the item form and Bulk Add Items.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg> Items can now be excluded from a participant\'s max item limit via a new "Counts Toward Max Item Limit" toggle.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg> Code Lists now show a participant\'s Primary Section next to their chest number for items under an Open Section.'
  ]},
  { version: '1.14.0', date: '2026-07-30', changes: [
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg> Every icon in the app (nav, buttons, cards, changelog, intro, install banner, etc.) is now a crisp vector icon instead of an emoji character — no more boxes/placeholders on PC or older devices.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="7" width="8" height="12" rx="4"/><path d="M12 3v4"/><path d="M9 5 8 3"/><path d="M15 5l1-2"/><path d="M3 12h5"/><path d="M16 12h5"/><path d="M4 18l4-2"/><path d="M20 18l-4-2"/><path d="M4 8l4 2"/><path d="M20 8l-4 2"/></svg> Fixed a false "Unsaved Changes" popup in Assign Items (By Item &amp; Grid View) that could appear even with no real edits, or right after saving.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg> Adding/removing items via Assign Items (By Item or Grid) now updates the Participants list immediately, instead of only after leaving and re-entering.'
  ]},
  { version: '1.13.0', date: '2026-07-29', changes: [
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> Assign Items now supports Group Items too — in By Item, pick a Group Item to tick which Groups (like "Salim & Party") are entered, with a "Create New Group" button right there if none exist yet. New "Groups Grid" option added alongside Grid View for a Groups \u00d7 Group Items table.'
  ]},
  { version: '1.11.0', date: '2026-07-25', changes: [
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg> Bulk Add for Participants and Items — pick Section/Team once, paste a list, and add everyone or everything in one go. Chest numbers and item codes are auto-generated, with duplicate names flagged before saving.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg> New "Assign Items" tool — assign items to participants By Item (tick everyone entering one item) or with a spreadsheet-style Grid View. Ticking a box that breaks a team or stage/off-stage limit — even when checking several new people in the same session before saving — shows a proper in-app popup with the exact reason and un-ticks it, so nothing invalid is ever saved.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg>️ Unsaved-changes warning now also covers Bulk Add, Assign Items, and Setup — adding/removing Judges or leaving any of these without saving asks first, matching the rest of the app. Tapping "Save" in that popup for Assign Items now actually saves and closes, instead of just sitting there.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3h4a1 1 0 0 1 1 1v2.1a2 2 0 1 0 0 3.8V12a1 1 0 0 1-1 1H9.9a2 2 0 1 1-3.8 0H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h2.1a2 2 0 1 1 3.8 0V3Z"/></svg> All dropdowns are now the same type-to-search UI picker, and Individual/Group type is a tappable toggle — no more browser-native dropdowns anywhere.'
  ]},
  { version: '1.10.0', date: '2026-07-20', changes: [
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="6" r="3"/><path d="M6 21v-2a4 4 0 0 1 4-4h.5"/><path d="M15 12l3-3 3 3"/><path d="M18 9v5a2.5 2.5 0 0 1-5 0V9"/><path d="M18 21h.01"/></svg> Add & manage judge names in Setup, and tag which judge scored each item during mark entry.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3h12l4 4v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M8 10h8"/><path d="M8 14h8"/><path d="M8 18h5"/></svg> New Mark Sheet report — blank, code-only score sheets for judges to mark on paper, with Judge Name & Signature lines.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.2 6 3 11l-1-3.5L19.2 2.5Z"/><path d="M2 11h20v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"/><path d="m6.2 5.3 3 3.4"/><path d="m11.2 4 3 3.4"/></svg> Tutorial video added — popup when opening Setup, plus a "Watch Tutorial" button on Home.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg>️ ID Card printing — page-size picker refined for cleaner, more reliable output.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V6a2 2 0 0 1 2-2h4l2 3h6a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/></svg> Bigger, bolder fonts on all printed reports, plus a new Print Size (Normal / Big) option so you can choose compact or large printouts.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Fixed a serial-number line-wrap bug in the Participants report.'
  ]},
	  { version: '1.9.0', date: '2026-06-03', changes: [
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg> Fixed some issues!',
  ]},
	{ version: '1.8.0', date: '2026-04-13', changes: [
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg>️ User can generate ID card of Partcipants.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/></svg> Fixed Participant list in Report.',
	'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3s3 3 8 3 8-3 8-3"/><path d="M4 21s3-3 8-3 8 3 8 3"/><path d="M6 6c2 4 10 4 12 8"/><path d="M18 6c-2 4-10 4-12 8"/></svg> Handling participant team change.',
	'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Fixed some other known issues.'
  ]},
  { version: '1.6.0', date: '2026-04-12', changes: [
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z"/><circle cx="12" cy="13" r="4"/></svg> Participant photos — camera (front/back) or gallery pick with crop.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 0 20 2.5 2.5 0 0 0 2-4 2 2 0 0 1 2-2h1.5A3.5 3.5 0 0 0 21 12.5 10 10 0 0 0 12 2Z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="10.5" r="1"/></svg> Auto unisex avatars with unique colours when no photo set.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5-11 11"/></svg> Photos appear in participant list, podium & champion poster.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> Group items use a dedicated group avatar (no photo needed).',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8v8a1 1 0 0 1-.5.9l-8 4.5a1 1 0 0 1-1 0l-8-4.5A1 1 0 0 1 3 16V8"/><path d="m3 8 9-5 9 5-9 5-9-5Z"/><path d="M12 13v9"/></svg> Export/Import updated to carry participant photos automatically.'
  ]},
  { version: '1.5.0', date: '2026-04-11', changes: [
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg> Upgraded to IndexedDB storage – no more quota limits!',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg> Group search now finds chest numbers.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20 14 10"/><path d="M14.5 4.5 20 10l-3 3-8-8Z"/><path d="M4 20c-1-1-1-3 1-4l3-3 4 4-3 3c-1 2-3 2-5 0Z"/></svg> "Clear All Data" now resets all caches.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8v8a1 1 0 0 1-.5.9l-8 4.5a1 1 0 0 1-1 0l-8-4.5A1 1 0 0 1 3 16V8"/><path d="m3 8 9-5 9 5-9 5-9-5Z"/><path d="M12 13v9"/></svg> Export/import remains fully compatible with older backups.'
  ]},
  { version: '1.4.0', date: '2026-03-20', changes: [
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg>️ ID Card printing (CR80 format) added.',
    '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z"/><circle cx="12" cy="13" r="4"/></svg> Participant photo capture and storage.'
  ]},
  // Add older versions as needed
];

// Improved Toast Function
function toast(message, type = 'success') {
    // Remove any existing toast
    var existing = document.querySelector('.toast');
    if (existing) existing.remove();

    var t = document.createElement('div');
    t.className = 'toast';
    if (type === 'error' || type === 'danger') t.classList.add('error');
    
    t.innerHTML = message;
    document.body.appendChild(t);

    // Auto dismiss after 2.5 seconds
    setTimeout(function() {
        if (t.parentNode) {
            t.style.transition = 'opacity 0.3s ease';
            t.style.opacity = '0';
            setTimeout(function() { if (t.parentNode) t.parentNode.removeChild(t); }, 300);
        }
    }, 2500);
}
// UI-styled alert dialog (replaces native browser alert()) — floats above any open
// modal without touching modalContent, so it's safe to use mid-modal.
function showUiAlert(message, onOk){
  var existing=document.getElementById('uiAlertOverlay'); if(existing) existing.remove();
  var ov=document.createElement('div');
  ov.id='uiAlertOverlay';
  ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:99999;display:flex;align-items:center;justify-content:center;padding:24px';
  function dismiss(){ ov.remove(); if(onOk) onOk(); }
  ov.onclick=function(e){ if(e.target===ov) dismiss(); };
  ov.innerHTML='<div style="background:var(--card);border:1px solid var(--border);border-radius:14px;padding:20px;max-width:320px;width:100%;box-shadow:var(--shadow)">'
    +'<div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:16px">'
    +'<div style="font-size:1.6rem;line-height:1"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg></div>'
    +'<div><div style="font-size:.74rem;font-weight:800;color:var(--red);margin-bottom:4px;letter-spacing:.3px">CAN\'T ADD THIS</div>'
    +'<div style="font-size:.86rem;color:var(--text);line-height:1.4">'+message+'</div></div>'
    +'</div>'
    +'<button id="uiAlertOkBtn" class="btn btn-primary" style="width:100%">OK</button>'
    +'</div>';
  document.body.appendChild(ov);
  document.getElementById('uiAlertOkBtn').onclick=dismiss;
}
// =============================================
// DATA LAYER — IndexedDB + Memory Cache
// =============================================
var _idb = null;
var _mem = {
  config: null, teams: [], sections: [], items: [],
  participants: [], marks: [], groups: []
};
var _IDB_NAME = 'WinzeraDB', _IDB_VER = 2;
var _IDB_STORES = ['config','teams','sections','items','participants','marks','groups'];

function _idbOpen(){
  return new Promise(function(res,rej){
    var r = indexedDB.open(_IDB_NAME, _IDB_VER);
    r.onupgradeneeded = function(e){
      var db = e.target.result;
      _IDB_STORES.forEach(function(s){ if(!db.objectStoreNames.contains(s)) db.createObjectStore(s); });
    };
    r.onsuccess = function(e){ res(e.target.result); };
    r.onerror   = function(){ rej(r.error); };
  });
}
function _idbGet(store, key){
  return new Promise(function(res,rej){
    var tx = _idb.transaction(store,'readonly');
    var r  = tx.objectStore(store).get(key);
    r.onsuccess = function(){ res(r.result); };
    r.onerror   = function(){ rej(r.error); };
  });
}
function _idbSet(store, key, val){
  if(!_idb) return;
  var tx = _idb.transaction(store,'readwrite');
  tx.objectStore(store).put(val, key);
}
function _idbDel(store, key){
  if(!_idb) return;
  var tx = _idb.transaction(store,'readwrite');
  tx.objectStore(store).delete(key);
}
function _idbGetAll(store){
  return new Promise(function(res,rej){
    var tx = _idb.transaction(store,'readonly');
    var req = tx.objectStore(store).getAll();
    req.onsuccess = function(){ res(req.result||[]); };
    req.onerror   = function(){ rej(req.error); };
  });
}

async function _initIDB(){
  try {
    _idb = await _idbOpen();
    // Load main stores into memory
    var stores = ['teams','sections','items','participants','marks','groups'];
    for(var i=0;i<stores.length;i++){
      var all = await _idbGet(stores[i], 'data');
      if(all !== undefined) _mem[stores[i]] = all;
      else {
        // Migrate from localStorage if exists
        try {
          var ls = localStorage.getItem('sav_'+stores[i]);
          if(ls){ _mem[stores[i]] = JSON.parse(ls); _idbSet(stores[i],'data',_mem[stores[i]]); }
        } catch(e){}
      }
    }
    // Load config
    var cfg = await _idbGet('config','data');
    if(cfg !== undefined) _mem.config = cfg;
    else {
      try {
        var lsCfg = localStorage.getItem('sav_config');
        if(lsCfg){ _mem.config = JSON.parse(lsCfg); _idbSet('config','data',_mem.config); }
      } catch(e){}
    }
  } catch(e) {
    console.warn('IndexedDB failed, using localStorage fallback', e);
  }
}

var _CFG_DEFAULTS = {festName:'Winzera',institution:'Mubjan World',year:new Date().getFullYear(),maxJudges:3,maxMarks:100,indvAp:10,indvA:8,indvBp:6,indvB:4,indvC:2,grpAp:15,grpA:12,grpBp:9,grpB:6,grpC:3,indvRank1:0,indvRank2:0,indvRank3:0,grpRank1:0,grpRank2:0,grpRank3:0,maxStageEvents:3,maxOffStageEvents:5,maxOpenSection:2,scheduleEnabled:true};

function isIndiv(){ return DB.config().mode==='individual'; }
function teamOf(t){ return isIndiv()?'':(t||''); }
function teamDot(t){ t=teamOf(t); return t?' &middot; '+t:''; }
function setMode(m){
  DB.saveConfig(Object.assign({},DB.config(),{mode:m}));
  document.body.classList.toggle('indiv',m==='individual');
  ['team','individual'].forEach(function(k){ document.getElementById('mode-'+k).className='btn '+(k===m?'btn-primary':'btn-secondary'); });
  var n=m==='team'?DB.participants().filter(function(p){return !p.team;}).length:0;
  toast(n?n+' participant(s) have no team. Edit them to add one.':(m==='team'?'Team mode on':'Individual mode on'));
}
function modeCardHTML(){
  function b(k,label){ return '<button type="button" id="mode-'+k+'" class="btn '+((isIndiv()?'individual':'team')===k?'btn-primary':'btn-secondary')+'" style="flex:1" onclick="setMode(\''+k+'\')">'+label+'</button>'; }
  return '<div class="card"><div class="card-title mb-10">Competition Mode</div><div style="display:flex;gap:8px">'+b('team','Team')+b('individual','Individual')+'</div>'
    +'<div style="font-size:.72rem;color:var(--text3);margin-top:8px">Switches instantly. No data is deleted; team details stay saved.</div></div>';
}
var DB = {
  config:      function(){ return _mem.config || Object.assign({},_CFG_DEFAULTS); },
  saveConfig:  function(c){ _mem.config=c; _idbSet('config','data',c); },
  teams:       function(){ return _mem.teams||[]; },
  saveTeams:   function(v){ _mem.teams=v; _idbSet('teams','data',v); },
  sections:    function(){ return _mem.sections||[]; },
  saveSections:function(v){ _mem.sections=v; _idbSet('sections','data',v); },
  items:       function(){ return _mem.items||[]; },
  saveItems:   function(v){ _mem.items=v; _idbSet('items','data',v); },
  participants:function(){ return _mem.participants||[]; },
  saveParticipants:function(v){ _mem.participants=v; _idbSet('participants','data',v); },
  marks:       function(){ return _mem.marks||[]; },
  saveMarks:   function(v){ _mem.marks=v; _idbSet('marks','data',v); },
  groups:      function(){ return _mem.groups||[]; },
  saveGroups:  function(v){ _mem.groups=v; _idbSet('groups','data',v); },
};

function showChangelog(onlyIfNew) {
  // Optionally show only if this version hasn't been seen before
  if (onlyIfNew) {
    var lastSeen = localStorage.getItem('changelog_seen');
    if (lastSeen === APP_VERSION) return; // already seen
  }

  // Build HTML from CHANGELOG array
  var html = '<div class="modal-handle"></div>'
    + '<div class="modal-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4"/><path d="M12 17v4"/><path d="M3 12h4"/><path d="M17 12h4"/><path d="M6 6l2 2"/><path d="M16 16l2 2"/><path d="M6 18l2-2"/><path d="M16 8l2-2"/></svg> What\'s New</div>'
    + '<div style="font-size:.75rem;color:var(--text3);margin-bottom:16px">Version ' + APP_VERSION + ' · ' + (CHANGELOG[0]?.date || '') + '</div>';

  CHANGELOG.forEach(function(entry) {
    var isCurrent = entry.version === APP_VERSION;
    html += '<div style="margin-bottom:16px;' + (isCurrent ? '' : 'opacity:0.7') + '">'
      + '<div style="display:flex;align-items:baseline;gap:8px;margin-bottom:6px">'
      + '<span style="font-weight:800;color:' + (isCurrent ? 'var(--gold)' : 'var(--text2)') + '">' + entry.version + '</span>'
      + '<span style="font-size:.7rem;color:var(--text3)">' + (entry.date || '') + '</span>'
      + '</div>'
      + '<ul style="padding-left:20px;margin:0;color:var(--text2);font-size:.82rem;line-height:1.5">';
    entry.changes.forEach(function(change) {
      html += '<li>' + change + '</li>';
    });
    html += '</ul></div>';
  });

  html += '<div style="display:flex;gap:8px;margin-top:8px">'
    + '<button class="btn btn-primary" onclick="localStorage.setItem(\'changelog_seen\',APP_VERSION);closeModal()">Got it</button>'
    + '<button class="btn btn-secondary" onclick="closeModal()">Close</button>'
    + '</div>';

  showModal(html);
}

// =============================================
// TUTORIAL VIDEO
// =============================================
var TUTORIAL_VIDEO_URL='https://youtube.com/playlist?list=PLEnGOJY6GA40fyx0fINZxQsjEdqMhmrsm&si=S3ay9zG9ajwPHF_d';
function maybeShowTutorialPopup(){
  if(localStorage.getItem('winzera_tutorial_hide')==='1') return;
  showModal('<div class="modal-handle"></div>'
    +'<button class="modal-close-btn" onclick="closeTutorialPopup(false)">&times;</button>'
    +'<div class="modal-title" style="padding-right:44px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.2 6 3 11l-1-3.5L19.2 2.5Z"/><path d="M2 11h20v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z"/><path d="m6.2 5.3 3 3.4"/><path d="m11.2 4 3 3.4"/></svg> Watch Tutorial</div>'
    +'<p style="color:var(--text2);font-size:.85rem;margin-bottom:16px">New to Winzera? Watch our quick tutorial playlist on YouTube to get started.</p>'
    +'<button class="btn btn-primary" style="width:100%;margin-bottom:10px" onclick="closeTutorialPopup(true)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3v18l16-9Z"/></svg> Watch Tutorial Playlist</button>'
    +'<label style="display:flex;align-items:center;gap:8px;font-size:.78rem;color:var(--text3);margin-bottom:12px;cursor:pointer">'
    +'<input type="checkbox" id="tutorial-dontshow" style="width:16px;height:16px;accent-color:var(--accent)"> Don&rsquo;t show this again'
    +'</label>'
    +'<button class="btn btn-secondary" style="width:100%" onclick="closeTutorialPopup(false)">Close</button>'
  ,{noDirtyGuard:true});
}
function closeTutorialPopup(openVideo){
  var cb=document.getElementById('tutorial-dontshow');
  if(cb&&cb.checked) localStorage.setItem('winzera_tutorial_hide','1');
  closeModal();
  if(openVideo) window.open(TUTORIAL_VIDEO_URL,'_blank');
}
function openTutorialVideo(){
  window.open(TUTORIAL_VIDEO_URL,'_blank');
}
// =============================================
// TEXT CASE HELPER
// =============================================
function applyTextCase(str){
  if(!str) return str;
  var cfg=DB.config();
  if(cfg.textCase==='sentence'){
    // Title Case: capitalize first letter of every word
    return str.replace(/\S+/g, function(w){
      return w.charAt(0).toUpperCase()+w.slice(1).toLowerCase();
    });
  }
  // Default: UPPER CASE
  return str.toUpperCase();
}
function _applyTextCaseCSS(){
  var cfg=DB.config();
  var style=document.getElementById('_tc_style');
  if(!style){ style=document.createElement('style'); style.id='_tc_style'; document.head.appendChild(style); }
  if(cfg.textCase==='sentence'){
    style.textContent='.tc-name{text-transform:capitalize!important}input.tc-input{text-transform:capitalize}';
  } else {
    style.textContent='.tc-name{text-transform:uppercase!important}input.tc-input{text-transform:uppercase}';
  }
}

// =============================================
// SCROLL POSITION RESTORE
// =============================================
window._scrollRestoreMap={};
window._expandRestore=null;

function _saveScroll(page){
  var c=document.getElementById('mainContent');
  if(c) window._scrollRestoreMap[page]=c.scrollTop;
}
function _restoreScroll(page){
  var pos=window._scrollRestoreMap[page];
  if(pos===undefined) return;
  var c=document.getElementById('mainContent');
  if(c) requestAnimationFrame(function(){ c.scrollTop=pos; });
}
function _saveExpandedDivIds(prefix){
  var result=[];
  var divs=document.querySelectorAll('[id^="'+prefix+'"]');
  divs.forEach(function(d){ if(d.style.display!=='none') result.push(d.id); });
  return result;
}
function renderKeepScroll(page, data, forceExpandId){
  _saveScroll(page);
  // Save which items are expanded — only for Codes and Results
  var expanded=[];
  if(page==='codes')    expanded=_saveExpandedDivIds('cblock-');
  else if(page==='results') expanded=_saveExpandedDivIds('rb-');
  // If caller explicitly wants one item kept open (e.g. after Save Codes hides it), add it
  if(forceExpandId && expanded.indexOf(forceExpandId)<0) expanded.push(forceExpandId);
  window._expandRestore=expanded.length?expanded:null;
  window._scrollRestore=page;
  render(page, data);
}

// =============================================
// THEME
// =============================================
function toggleTheme(){
  const html=document.documentElement;
  const dark=html.getAttribute('data-theme')==='dark';
  html.setAttribute('data-theme',dark?'light':'dark');
  document.getElementById('themeBtn').innerHTML=dark?'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>':'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.3 17.7-1.4 1.4"/><path d="m19.1 4.9-1.4 1.4"/></svg>';
  localStorage.setItem('sav_theme',dark?'light':'dark');
}
function initTheme(){
  const t=localStorage.getItem('sav_theme')||'dark';
  document.documentElement.setAttribute('data-theme',t);
  document.getElementById('themeBtn').innerHTML=t==='dark'?'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>':'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.3 17.7-1.4 1.4"/><path d="m19.1 4.9-1.4 1.4"/></svg>';
}

// =============================================
// NAVIGATION
// =============================================
var currentPage='dashboard', pageStack=[];
// Track if setup has unsaved changes
window._setupDirty=false;

function _judgesChanged(cfg){
  var current=(window._setupJudges||[]).map(function(j){return {id:j.id,name:(j.name||'').trim()};});
  var saved=(cfg.judges||[]).map(function(j){return {id:j.id,name:(j.name||'').trim()};});
  return JSON.stringify(current)!==JSON.stringify(saved);
}
function _checkSetupDirty(){
  var cfg=DB.config();
  var el=function(id){var e=document.getElementById(id);return e?e.value:'';};
  var cb=function(id){var e=document.getElementById(id);return e?e.checked:true;};
  var radio=function(name){var e=document.querySelector('input[name="'+name+'"]:checked');return e?e.value:'upper';};
  if(currentPage!=='setup') return false;
  if(window._setupLogoDirty) return true;
  if(_judgesChanged(cfg)) return true;
  return el('cfg-festName')!==(cfg.festName||'Winzera')||
    el('cfg-institution')!==(cfg.institution||'Mubjan World')||
    el('cfg-year')!==String(cfg.year||new Date().getFullYear())||
    el('cfg-edition')!==(cfg.edition||'')||
    el('cfg-venue')!==(cfg.venue||'')||
    el('cfg-date')!==(cfg.date||'')||
    el('cfg-maxJudges')!==String(cfg.maxJudges||3)||
    el('cfg-maxMarks')!==String(cfg.maxMarks||100)||
    el('cfg-indvAp')!==String(cfg.indvAp||10)||
    el('cfg-indvA')!==String(cfg.indvA||8)||
    el('cfg-indvBp')!==String(cfg.indvBp||6)||
    el('cfg-indvB')!==String(cfg.indvB||4)||
    el('cfg-indvC')!==String(cfg.indvC||2)||
    el('cfg-grpAp')!==String(cfg.grpAp||15)||
    el('cfg-grpA')!==String(cfg.grpA||12)||
    el('cfg-grpBp')!==String(cfg.grpBp||9)||
    el('cfg-grpB')!==String(cfg.grpB||6)||
    el('cfg-grpC')!==String(cfg.grpC||3)||
    el('cfg-indvRank1')!==String(cfg.indvRank1||0)||
    el('cfg-indvRank2')!==String(cfg.indvRank2||0)||
    el('cfg-indvRank3')!==String(cfg.indvRank3||0)||
    el('cfg-grpRank1')!==String(cfg.grpRank1||0)||
    el('cfg-grpRank2')!==String(cfg.grpRank2||0)||
    el('cfg-grpRank3')!==String(cfg.grpRank3||0)||
    el('cfg-maxStage')!==String(cfg.maxStageEvents||3)||
    el('cfg-maxOffStage')!==String(cfg.maxOffStageEvents||5)||
    el('cfg-maxOpenSection')!==String(cfg.maxOpenSection!==undefined?cfg.maxOpenSection:2)||
    cb('cfg-scheduleEnabled')!==(cfg.scheduleEnabled!==false)||
    radio('cfg-textCase')!==(cfg.textCase||'upper');
}

function _leavingSetup(onContinue){
  if(!_checkSetupDirty()){ onContinue(); return; }
  showModal('<div style="text-align:center;padding:8px">'
    +'<div style="font-size:2.5rem;margin-bottom:10px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h6"/></svg></div>'
    +'<div style="font-size:1rem;font-weight:800;margin-bottom:8px;color:var(--gold)">Unsaved Changes</div>'
    +'<div style="font-size:.82rem;color:var(--text2);margin-bottom:20px">You have unsaved changes in Setup. What would you like to do?</div>'
    +'<div style="display:flex;flex-direction:column;gap:8px">'
    +'<button class="btn btn-primary" onclick="saveConfig();closeModal();(_leavingSetup_cb&&_leavingSetup_cb())"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h6"/></svg> Save</button>'
    +'<button class="btn btn-danger" onclick="closeModal();(_leavingSetup_cb&&_leavingSetup_cb())"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg> Don\'t Save</button>'
    +'<button class="btn btn-secondary" onclick="closeModal()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg> Cancel</button>'
    +'</div></div>', {noDirtyGuard: true});
  window._leavingSetup_cb=onContinue;
}

// Page-level unsaved guards (codes & marks)
var _pageUnsaved = false;    // set true when codes/marks changed but not saved
var _pageUnsavedLabel = '';  // human label for the confirm dialog
var _pageSaveCallback = null; // function to call when user chooses "Save"

function _setPageUnsaved(val, label, saveCallback){
  _pageUnsaved = !!val;
  _pageUnsavedLabel = label || 'changes';
  if (saveCallback) {
    _pageSaveCallback = saveCallback;
  } else if (window._tempSaveCB) {
    _pageSaveCallback = window._tempSaveCB;
    window._tempSaveCB = null;
  }
  if (!val) _pageSaveCallback = null;
}

function _showPageUnsavedConfirm(onContinue){
  showModal('<div style="text-align:center;padding:12px 4px">'
    +'<div class="modal-handle"></div>'
    +'<div style="font-size:2.2rem;margin-bottom:10px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg>️</div>'
    +'<div style="font-size:1rem;font-weight:800;margin-bottom:6px;color:var(--gold)">Unsaved '+_pageUnsavedLabel+'</div>'
    +'<div style="font-size:.85rem;color:var(--text2);margin-bottom:20px">You have unsaved changes.<br>What would you like to do?</div>'
    +'<div style="display:flex;flex-direction:column;gap:10px">'
    +'<button class="btn btn-primary" onclick="if(window._pageSaveCallback){window._pageSaveCallback();}_closeModalClean();(window._pgUnsavedCb&&window._pgUnsavedCb())"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h6"/></svg> Save & Continue</button>'
    +'<button class="btn btn-danger" onclick="window._pgUnsavedCb&&window._pgUnsavedCb();_closeModalClean();"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v18"/><path d="M4 21V5a2 2 0 0 1 2-2h8v18H6a2 2 0 0 1-2-2Z"/><path d="M14 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><circle cx="9" cy="12" r="0.5" fill="currentColor"/></svg> Don\'t Save</button>'
    +'<button class="btn btn-secondary" onclick="_closeModalClean()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>️ Cancel</button>'
    +'</div></div>', {noDirtyGuard: true});
  window._pgUnsavedCb = onContinue;
}
function _checkLeavingPage(targetPage, targetData, targetPush, onClear){
  if(_pageUnsaved && (currentPage==='codes'||currentPage==='markEntry'||currentPage==='marks')){
    _showPageUnsavedConfirm(function(){
      _pageUnsaved=false; onClear();
    });
    return true; // blocked
  }
  return false;
}

function navigate(page, data, pushStack){
  if(pushStack===undefined) pushStack=true;
  data=data||{};
  if(_checkLeavingPage(page,data,pushStack,function(){ navigate(page,data,pushStack); })) return;
  if(currentPage==='setup'&&page!=='setup'){
    _leavingSetup(function(){ _doNavigate(page,data,pushStack); });
    return;
  }
  _doNavigate(page,data,pushStack);
}

function _doNavigate(page, data, pushStack){
  if(pushStack===undefined) pushStack=true;
  data=data||{};
  _pageUnsaved=false; // clear any page-level dirty flag on successful navigation
  if(pushStack&&currentPage!==page) pageStack.push({page:currentPage,data:{}});
  currentPage=page;
  document.querySelectorAll('.nav-item').forEach(function(n){n.classList.remove('active');});
  var navEl=document.getElementById('nav-'+page);
  if(!navEl){
    var navMap={teamPoints:'points',sectionPoints:'points',individualPoints:'points',individualDetailed:'points',winnerList:'points',certificates:'points',
      setup:'dashboard',sections:'dashboard',items:'dashboard',teams:'dashboard',participants:'dashboard',reports:'dashboard',contactUs:'dashboard',
      codeDetailed:'codes',schedule:'dashboard',markEntry:'marks',markSheet:'marks'};
    var navId=navMap[page];
    if(navId) navEl=document.getElementById('nav-'+navId);
  }
  if(navEl) navEl.classList.add('active');
  document.getElementById('backBtn').classList.toggle('hidden',pageStack.length===0);
  render(page,data);
}

function goBack(){
  if(pageStack.length>0){
    var prev=pageStack[pageStack.length-1];
    if(_checkLeavingPage(prev.page,prev.data||{},false,function(){ goBack(); })) return;
    if(currentPage==='setup'){
      _leavingSetup(function(){
        pageStack.pop();
        _doNavigate(prev.page,prev.data||{},false);
      });
      return;
    }
    pageStack.pop();
    _doNavigate(prev.page,prev.data||{},false);
  }
}
function render(page, data){
  data=data||{};
  var content=document.getElementById('mainContent');
  var cfg=DB.config();
  document.body.classList.toggle('indiv',isIndiv());
  if(isIndiv()&&(page==='teams'||page==='teamPoints'||page==='sectionPoints')) page=page==='teams'?'participants':'individualPoints';
  document.getElementById('festBadge').textContent=cfg.festName||'Winzera';
  var titles={
    dashboard:['Dashboard','Competition Manager'],
    setup:['Festival Setup','Configure your event'],
    sections:['Sections','Age/Level categories'],
    items:['Items','Competition items'],
    teams:['Teams','Participating groups'],
    participants:['Participants','Student registrations'],
    marks:['Mark Entry','Judge marks & tabulation'],
    markEntry:['Enter Marks','Tabulation'],
    results:['Results','Declared & live rankings'],
    points:['Points','All points & standings'],
    teamPoints:['Team Points','Overall standings'],
    sectionPoints:['Section-wise Points','Points by section'],
    individualPoints:['Individual Points','Student points'],
    individualDetailed:['Individual Detailed','Detailed point report'],
    winnerList:['Winner List','All event winners'],
    reports:['Reports','Print & Export'],
    contactUs:['Contact Developer','Developer info & feedback'],
    codes:['Code Letters','Green room codes'],
    codeDetailed:['Code List Detailed','Full code details'],
    markSheet:['Mark Sheet','Blank sheets for judges'],
    schedule:['Schedule','Item timetable'],
    certificates:['Certificates','Generate certificates'],
  };
  var t=titles[page]||[page,''];
  document.getElementById('pageTitle').textContent=t[0];
  document.getElementById('pageSubtitle').textContent=t[1];
  var renderers={
    dashboard:renderDashboard, setup:renderSetup, sections:renderSections,
    items:renderItems, teams:renderTeams, participants:renderParticipants,
    marks:renderMarks, markEntry:renderMarkEntry, results:renderResults,
    points:renderPoints,
    teamPoints:renderTeamPoints, sectionPoints:renderSectionPoints,
    individualPoints:renderIndividualPoints, individualDetailed:renderIndividualDetailed,
    winnerList:renderWinnerList, reports:renderReports, contactUs:renderContactUs,
    codes:renderCodes, codeDetailed:renderCodeDetailed,
    schedule:renderSchedule, certificates:renderCertificates,
    markSheet:renderMarkSheetPage,
  };
  if(renderers[page]) content.innerHTML=renderers[page](data);
  else content.innerHTML='<div style="text-align:center;padding:40px;color:var(--text3)">Page not found</div>';
  if(page==='setup') maybeShowTutorialPopup();
  if(window._scrollRestore===page){
    // Re-open expanded items first (they affect page height → scroll position must come after)
    if(window._expandRestore&&window._expandRestore.length){
      window._expandRestore.forEach(function(id){
        var d=document.getElementById(id);
        if(d) d.style.display='block';
      });
      window._expandRestore=null;
    }
    _restoreScroll(page);
    window._scrollRestore=null;
  } else {
    content.scrollTop=0;
    window.scrollTo(0,0);
  }
  _applyTextCaseCSS();
}

function renderDashboard(){
  const cfg=DB.config(), teams=DB.teams(), participants=DB.participants(), items=DB.items(), marks=DB.marks();
  const declared=items.filter(i=>i.declared).length;
  const svgSetup=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
  const svgTeams=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
  const svgSections=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`;
  const svgItems=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  const svgParticipants=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
  const svgReport=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`;
  const svgImportExport=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 17 12 21 16 17"/><line x1="12" y1="12" x2="12" y2="21"/><polyline points="16 7 12 3 8 7"/><line x1="12" y1="3" x2="12" y2="12"/></svg>`;
  return `
  <div class="dash-hero">
    <div class="fest-name">${cfg.festName||'Winzera'} ${cfg.year||''}</div>
    <div class="inst-name">${cfg.institution||'Configure your institution'}</div>
    <div class="stats-row">
      <div class="stat-box team-only"><div class="num">${teams.length}</div><div class="lbl">Teams</div></div>
      <div class="stat-box"><div class="num">${participants.length}</div><div class="lbl">Students</div></div>
      <div class="stat-box"><div class="num">${declared}/${items.length}</div><div class="lbl">Declared</div></div>
    </div>
  </div>
  <div class="menu-grid">
    <div class="menu-card" onclick="navigate('setup')">
      <div class="mc-icon">${svgSetup}</div>
      <div class="mc-title">Setup</div><div class="mc-sub">Competition config</div>
    </div>
    <div class="menu-card team-only" onclick="navigate('teams')">
      <div class="mc-icon">${svgTeams}</div>
      <div class="mc-title">Teams</div><div class="mc-sub">${teams.length} registered</div>${teams.length?'<div class="mc-badge">'+teams.length+'</div>':''}
    </div>
    <div class="menu-card" onclick="navigate('sections')">
      <div class="mc-icon">${svgSections}</div>
      <div class="mc-title">Sections</div><div class="mc-sub">Age categories</div>
    </div>
    <div class="menu-card" onclick="navigate('items')">
      <div class="mc-icon">${svgItems}</div>
      <div class="mc-title">Items</div><div class="mc-sub">${items.length} items</div>${items.length?'<div class="mc-badge">'+items.length+'</div>':''}
    </div>
    <div class="menu-card" onclick="navigate('participants')">
      <div class="mc-icon">${svgParticipants}</div>
      <div class="mc-title">Participants</div><div class="mc-sub">${participants.length} students</div>${participants.length?'<div class="mc-badge">'+participants.length+'</div>':''}
    </div>
    <div class="menu-card" onclick="navigate('reports')">
      <div class="mc-icon">${svgReport}</div>
      <div class="mc-title">Reports</div><div class="mc-sub">Print &amp; schedule</div>
    </div>
  </div>
  <div class="divider"></div>
  <div style="font-size:.7rem;color:var(--text3);text-align:center;padding:2px 8px 10px;line-height:1.7">Setup &rarr; Sections &rarr; Items &rarr; <span class="team-only">Teams &rarr; </span>Participants &rarr; Codes &rarr; Marks &rarr; Declare &rarr; Points</div>
  <div class="menu-grid" style="grid-template-columns:1fr;margin-top:0">
    <div class="menu-card" onclick="navigate('contactUs')" style="display:flex;align-items:center;gap:14px;text-align:left;padding:14px 18px">
      <div style="font-size:1.6rem"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg></div>
      <div><div class="mc-title">Contact Developer</div><div class="mc-sub">Feedback &amp; support</div></div>
    </div>
    <div class="menu-card" onclick="checkForAppUpdate()" style="display:flex;align-items:center;gap:14px;text-align:left;padding:14px 18px">
      <div style="font-size:1.6rem"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg></div>
      <div><div class="mc-title">Check for Updates</div><div class="mc-sub">Update Winzera</div></div>
    </div>
    <div class="menu-card" onclick="openTutorialVideo()" style="display:flex;align-items:center;gap:14px;text-align:left;padding:14px 18px">
      <div style="font-size:1.6rem"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 7l-7 5 7 5V7Z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg></div>
      <div><div class="mc-title">Watch Tutorial</div><div class="mc-sub">Watch the tutorial playlist on YouTube</div></div>
    </div>
  </div>
  `;
}

// =============================================
// SETUP
// =============================================
function renderSetup(){
  var cfg=DB.config();
  window._setupJudges=(cfg.judges||[]).map(function(j){return {id:j.id,name:j.name};});
  var jo=[1,2,3,4].map(function(n){
    return '<option value="'+n+'"'+(cfg.maxJudges==n?' selected':'')+'>'+n+' Judge'+(n>1?'s':'')+'</option>';
  }).join('');
  var logoHtml=cfg.logo
    ?'<img src="'+cfg.logo+'" style="width:72px;height:72px;border-radius:50%;object-fit:cover;border:2px solid var(--accent);flex-shrink:0" id="cfg-logo-preview">'
    :'<div id="cfg-logo-preview" style="width:72px;height:72px;border-radius:50%;background:var(--bg3);border:2px dashed var(--border);display:flex;align-items:center;justify-content:center;font-size:2rem;flex-shrink:0"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 20h18Z"/><path d="M12 3v17"/><path d="M7.5 20 12 11l4.5 9"/></svg></div>';
  return modeCardHTML()+'<div class="card">'
   +'<div class="card-header"><div class="card-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 20h18Z"/><path d="M12 3v17"/><path d="M7.5 20 12 11l4.5 9"/></svg> Festival Details</div></div>'
   +'<div class="form-group" style="display:flex;align-items:center;gap:14px;background:var(--bg3);border:1px solid var(--border);border-radius:10px;padding:12px">'
   +logoHtml
   +'<div style="flex:1;min-width:0">'
   +'<div style="font-size:.78rem;font-weight:700;color:var(--text2);margin-bottom:6px;text-transform:uppercase;letter-spacing:.5px">Institution Logo</div>'
   +'<label style="cursor:pointer">'
   +'<input type="file" id="cfg-logo-file" accept="image/*" style="display:none" onchange="openLogoCropper(event)">'
   +'<div class="btn btn-secondary btn-sm" style="display:inline-flex;gap:6px;align-items:center;margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z"/><circle cx="12" cy="13" r="4"/></svg> '+(cfg.logo?'Change Logo':'Upload Logo')+'</div></label>'
   +(cfg.logo?'<button class="btn btn-danger btn-xs" style="margin-left:6px" onclick="removeLogo()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg> Remove</button>':'')
   +'<div style="font-size:.68rem;color:var(--text3);margin-top:3px">'+(cfg.logo?'Logo saved &middot; shown on posters &amp; reports':'Upload your institution logo (will be cropped to circle)')+'</div>'
   +'</div></div>'
   +'<div class="form-group"><label class="form-label">Festival Name</label>'
   +'<input class="form-input" id="cfg-festName" value="'+(cfg.festName||'Winzera')+'" placeholder="e.g. Winzera 2026"></div>'
   +'<div class="form-group"><label class="form-label">Institution</label>'
   +'<input class="form-input" id="cfg-institution" value="'+(cfg.institution||'Mubjan World')+'"></div>'
   +'<div class="form-row"><div class="form-group"><label class="form-label">Year</label>'
   +'<input class="form-input" id="cfg-year" type="number" value="'+(cfg.year||new Date().getFullYear())+'"></div>'
   +'<div class="form-group"><label class="form-label">Edition</label>'
   +'<input class="form-input" id="cfg-edition" value="'+(cfg.edition||'')+'"></div></div>'
   +'<div class="form-group"><label class="form-label">Venue</label>'
   +'<input class="form-input" id="cfg-venue" value="'+(cfg.venue||'')+'"></div>'
   +'<div class="form-group"><label class="form-label">Date</label>'
   +'<input class="form-input" id="cfg-date" type="date" value="'+(cfg.date||'')+'"></div></div>'
   +'<div class="card"><div class="card-header"><div class="card-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7 2 14a3 3 0 0 0 6 0Z"/><path d="M19 7l-3 7a3 3 0 0 0 6 0Z"/></svg> Judging &amp; Marks</div></div>'
   +'<div class="form-row"><div class="form-group"><label class="form-label">No. of Judges</label>'
   +'<select class="form-select" id="cfg-maxJudges">'+jo+'</select></div>'
   +'<div class="form-group"><label class="form-label">Max Marks / Judge</label>'
   +'<input class="form-input" id="cfg-maxMarks" type="number" value="'+(cfg.maxMarks||100)+'"></div></div></div>'
   +'<div class="card"><div class="card-header"><div class="card-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="6" r="3"/><path d="M6 21v-2a4 4 0 0 1 4-4h.5"/><path d="M15 12l3-3 3 3"/><path d="M18 9v5a2.5 2.5 0 0 1-5 0V9"/><path d="M18 21h.01"/></svg> Judges</div></div>'
   +'<div style="font-size:.72rem;color:var(--text3);margin-bottom:10px">Optional &mdash; name your judges so you can tag who scored each item during mark entry.</div>'
   +'<div id="judgesListWrap">'+renderJudgesRows()+'</div>'
   +'<button type="button" class="btn btn-secondary btn-sm" style="width:100%;margin-top:2px" onclick="addJudgeRow()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg> Add Judge</button>'
   +'</div>'
   +'<div class="card"><div class="card-header"><div class="card-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Individual Item Points</div>'
   +'<div style="font-size:.72rem;color:var(--text3)">Grade by % <svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg> adds to team &amp; individual champion</div></div>'
   +'<div style="font-size:.73rem;color:var(--text3);margin-bottom:8px">A+(≥90%) A(≥80%) B+(≥70%) B(≥60%) C(≥50%)</div>'
   +'<div class="form-row"><div class="form-group"><label class="form-label">A+</label>'
   +'<input class="form-input" id="cfg-indvAp" type="number" value="'+(cfg.indvAp||10)+'"></div>'
   +'<div class="form-group"><label class="form-label">A</label>'
   +'<input class="form-input" id="cfg-indvA" type="number" value="'+(cfg.indvA||8)+'"></div>'
   +'<div class="form-group"><label class="form-label">B+</label>'
   +'<input class="form-input" id="cfg-indvBp" type="number" value="'+(cfg.indvBp||6)+'"></div>'
   +'<div class="form-group"><label class="form-label">B</label>'
   +'<input class="form-input" id="cfg-indvB" type="number" value="'+(cfg.indvB||4)+'"></div>'
   +'<div class="form-group"><label class="form-label">C</label>'
   +'<input class="form-input" id="cfg-indvC" type="number" value="'+(cfg.indvC||2)+'"></div>'
   +'</div></div>'
   +'<div class="card"><div class="card-header"><div class="card-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> Group Item Points</div>'
   +'<div style="font-size:.72rem;color:var(--text3)">Grade by % <svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg> adds to team total only</div></div>'
   +'<div style="font-size:.73rem;color:var(--text3);margin-bottom:8px">A+(≥90%) A(≥80%) B+(≥70%) B(≥60%) C(≥50%)</div>'
   +'<div class="form-row"><div class="form-group"><label class="form-label">A+</label>'
   +'<input class="form-input" id="cfg-grpAp" type="number" value="'+(cfg.grpAp||15)+'"></div>'
   +'<div class="form-group"><label class="form-label">A</label>'
   +'<input class="form-input" id="cfg-grpA" type="number" value="'+(cfg.grpA||12)+'"></div>'
   +'<div class="form-group"><label class="form-label">B+</label>'
   +'<input class="form-input" id="cfg-grpBp" type="number" value="'+(cfg.grpBp||9)+'"></div>'
   +'<div class="form-group"><label class="form-label">B</label>'
   +'<input class="form-input" id="cfg-grpB" type="number" value="'+(cfg.grpB||6)+'"></div>'
   +'<div class="form-group"><label class="form-label">C</label>'
   +'<input class="form-input" id="cfg-grpC" type="number" value="'+(cfg.grpC||3)+'"></div>'
   +'</div></div>'
   +'<div class="card"><div class="card-header"><div class="card-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M5 4H3v2a4 4 0 0 0 4 4"/><path d="M19 4h2v2a4 4 0 0 1-4 4"/></svg> Rank Bonus Points</div></div>'
   +'<div style="font-size:.78rem;color:var(--text2);margin-bottom:12px;padding:10px 12px;background:var(--bg3);border-radius:8px;border-left:3px solid var(--accent)">'
   +'Bonus points awarded strictly by Total Marks / Position — not by Grade. Even if two participants earn the same grade, the higher-marked one gets the better rank bonus. Total Points = Grade Points + Rank Bonus.</div>'
   +'<div style="font-size:.73rem;font-weight:700;color:var(--text2);margin-bottom:6px">Individual Items</div>'
   +'<div class="form-row"><div class="form-group"><label class="form-label">1st</label>'
   +'<input class="form-input" id="cfg-indvRank1" type="number" value="'+(cfg.indvRank1||0)+'" min="0"></div>'
   +'<div class="form-group"><label class="form-label">2nd</label>'
   +'<input class="form-input" id="cfg-indvRank2" type="number" value="'+(cfg.indvRank2||0)+'" min="0"></div>'
   +'<div class="form-group"><label class="form-label">3rd</label>'
   +'<input class="form-input" id="cfg-indvRank3" type="number" value="'+(cfg.indvRank3||0)+'" min="0"></div></div>'
   +'<div style="font-size:.73rem;font-weight:700;color:var(--text2);margin:10px 0 6px">Group Items</div>'
   +'<div class="form-row"><div class="form-group"><label class="form-label">1st</label>'
   +'<input class="form-input" id="cfg-grpRank1" type="number" value="'+(cfg.grpRank1||0)+'" min="0"></div>'
   +'<div class="form-group"><label class="form-label">2nd</label>'
   +'<input class="form-input" id="cfg-grpRank2" type="number" value="'+(cfg.grpRank2||0)+'" min="0"></div>'
   +'<div class="form-group"><label class="form-label">3rd</label>'
   +'<input class="form-input" id="cfg-grpRank3" type="number" value="'+(cfg.grpRank3||0)+'" min="0"></div></div>'
   +'</div>'
   +'<div class="card"><div class="card-header"><div class="card-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg> Item Scheduling</div></div>'
   +'<div style="font-size:.78rem;color:var(--text2);margin-bottom:12px">Enable to allow setting stage number and time when adding items.</div>'
   +'<label style="display:flex;align-items:center;gap:12px;background:var(--bg3);border:1px solid var(--border);border-radius:10px;padding:12px 14px;cursor:pointer">'
   +'<input type="checkbox" id="cfg-scheduleEnabled"'+(cfg.scheduleEnabled!==false?' checked':'')+' style="width:20px;height:20px;accent-color:var(--accent)">'
   +'<div><div style="font-size:.9rem;font-weight:700">Enable Schedule</div>'
   +'<div style="font-size:.72rem;color:var(--text3)">Show stage number &amp; time fields in Add Item</div>'
   +'</div></label></div>'
   +'<div class="card"><div class="card-header"><div class="card-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V6a2 2 0 0 1 2-2h4l2 3h6a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/></svg> Item Count Limits</div></div>'
   +'<div style="font-size:.78rem;color:var(--text2);margin-bottom:12px;padding:10px 12px;background:var(--bg3);border-radius:8px;border-left:3px solid var(--accent)">'
   +'Maximum number of items a participant is allowed to participate in. Separate limits apply for on-stage and off-stage events.</div>'
   +'<div class="form-row"><div class="form-group"><label class="form-label">On-Stage Limit</label>'
   +'<input class="form-input" id="cfg-maxStage" type="number" value="'+(cfg.maxStageEvents||3)+'" min="1" max="20"></div>'
   +'<div class="form-group"><label class="form-label">Off-Stage Limit</label>'
   +'<input class="form-input" id="cfg-maxOffStage" type="number" value="'+(cfg.maxOffStageEvents||5)+'" min="1" max="20"></div></div>'
   +'<div class="form-group"><label class="form-label">Open Section Limit <span style="font-size:.72rem;color:var(--text3)">(0 = unlimited)</span></label>'
   +'<input class="form-input" id="cfg-maxOpenSection" type="number" value="'+(cfg.maxOpenSection!==undefined?cfg.maxOpenSection:2)+'" min="0" max="20"></div>'
   +'<div style="font-size:.72rem;color:var(--text3);margin-top:-4px">Max items from Open/Cross-Section a participant can take, counted separately from the limits above</div></div>'
   +'<div class="card"><div class="card-header"><div class="card-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V6a2 2 0 0 1 2-2h4l2 3h6a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/></svg> Text Case</div></div>'
   +'<div style="font-size:.78rem;color:var(--text2);margin-bottom:12px">Choose how names and text are saved in the app. Default is UPPER CASE.</div>'
   +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'
   +'<label style="display:flex;align-items:center;gap:10px;background:var(--bg3);border:2px solid '+(cfg.textCase==='sentence'?'var(--border)':'var(--accent)')+';border-radius:10px;padding:12px 14px;cursor:pointer" id="tc-upper-label" onclick="document.getElementById(\'tc-upper-label\').style.borderColor=\'var(--accent)\';document.getElementById(\'tc-sentence-label\').style.borderColor=\'var(--border)\'">'
   +'<input type="radio" name="cfg-textCase" id="cfg-textCase-upper" value="upper"'+(cfg.textCase!=='sentence'?' checked':'')+' style="width:18px;height:18px;accent-color:var(--accent)">'
   +'<div><div style="font-size:.88rem;font-weight:800;letter-spacing:.5px">UPPER CASE</div>'
   +'<div style="font-size:.72rem;color:var(--text3)">All caps (default)</div></div></label>'
   +'<label style="display:flex;align-items:center;gap:10px;background:var(--bg3);border:2px solid '+(cfg.textCase==='sentence'?'var(--accent)':'var(--border)')+';border-radius:10px;padding:12px 14px;cursor:pointer" id="tc-sentence-label" onclick="document.getElementById(\'tc-sentence-label\').style.borderColor=\'var(--accent)\';document.getElementById(\'tc-upper-label\').style.borderColor=\'var(--border)\'">'
   +'<input type="radio" name="cfg-textCase" id="cfg-textCase-sentence" value="sentence"'+(cfg.textCase==='sentence'?' checked':'')+' style="width:18px;height:18px;accent-color:var(--accent)">'
   +'<div><div style="font-size:.88rem;font-weight:700">Title Case</div>'
   +'<div style="font-size:.72rem;color:var(--text3)">Each Word Capitalized</div></div></label>'
   +'</div></div>'
   +'<button class="btn btn-primary" style="width:100%;margin-bottom:16px" onclick="saveConfig()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h6"/></svg> Save Settings</button>'
   +'<div class="section-label">DATA MANAGEMENT</div>'
   +'<div class="card">'
   +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">'
   +'<button class="btn btn-orange" style="padding:15px 8px;font-size:.93rem;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px" onclick="exportData()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>Export</button>'
   +'<button class="btn btn-primary" style="padding:15px 8px;font-size:.93rem;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px" onclick="shareBackupFile()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>Share</button>'
   +'</div>'
   +'<button class="btn btn-secondary" style="width:100%;margin-bottom:10px;padding:14px 8px;font-size:.93rem;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px" onclick="showImportModal()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="3" x2="12" y2="15"/><polyline points="7 10 12 15 17 10"/><line x1="5" y1="20" x2="19" y2="20"/></svg>Import Backup</button>'
   +'<button class="btn btn-danger" style="width:100%;padding:14px 8px;font-size:.93rem;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px" onclick="confirmReset()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M9 6V4h6v2"/></svg>Clear All Data</button>'
   +'<input type="file" id="importFile" accept=".json,.txt" style="display:none" onchange="importData(event)">'
   +'<div style="margin-top:10px;font-size:.7rem;color:var(--text3);text-align:center"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z"/><circle cx="12" cy="13" r="4"/></svg> Participant photos are embedded in exports as JPEG thumbnails</div>'
   +'</div>';
}

// ---- LOGO CROP SYSTEM ----
var _cropImg=null, _cropOffX=0, _cropOffY=0, _cropScale=1,
    _cropDrag=false, _cropLx=0, _cropLy=0,
    _cropViewSize=0, _cropPinchDist=0;

function openLogoCropper(event){
  var file=event.target.files[0]; if(!file) return;
  window._setupLogoDirty=true;
  var reader=new FileReader();
  reader.onload=function(e){
    _cropImg=new Image();
    _cropImg.onload=function(){
      var DISP=Math.min(window.innerWidth-48,340);
      _cropViewSize=DISP;
      var iw=_cropImg.naturalWidth, ih=_cropImg.naturalHeight;
      // Initial scale: shorter side fills the circle
      _cropScale=DISP/Math.min(iw,ih);
      // Center
      _cropOffX=(DISP-iw*_cropScale)/2;
      _cropOffY=(DISP-ih*_cropScale)/2;
      showModal(_buildCropModal());
      setTimeout(_initCropCanvas,30);
    };
    _cropImg.src=e.target.result;
  };
  reader.readAsDataURL(file);
}

function _buildCropModal(){
  return '<div>'
    +'<div class="modal-handle"></div>'
    +'<div style="font-size:1rem;font-weight:800;margin-bottom:2px">Set Logo</div>'
    +'<div style="font-size:.75rem;color:var(--text3);margin-bottom:10px">Drag to move &middot; Pinch or scroll to zoom</div>'
    +'<canvas id="cropCanvas" style="display:block;border-radius:50%;border:2.5px solid rgba(240,165,0,0.7);touch-action:none;user-select:none;cursor:grab;box-shadow:0 0 0 6px rgba(240,165,0,0.08)"></canvas>'
    +'<div style="display:flex;align-items:center;gap:8px;margin-top:14px">'
    +'<button class="btn btn-secondary" onclick="_cropZoomStep(-0.15)" style="font-size:1.1rem;padding:6px 14px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg></button>'
    +'<div style="flex:1;height:4px;background:var(--border);border-radius:2px;position:relative;cursor:pointer" id="cropZoomBar" onclick="_cropZoomBarClick(event)">'
    +'<div id="cropZoomThumb" style="position:absolute;top:-4px;width:12px;height:12px;background:var(--gold,#f0a500);border-radius:50%;transform:translateX(-50%)"></div>'
    +'</div>'
    +'<button class="btn btn-secondary" onclick="_cropZoomStep(0.15)" style="font-size:1.1rem;padding:6px 14px">+</button>'
    +'</div>'
    +'<div style="display:flex;gap:8px;margin-top:10px">'
    +'<button class="btn btn-primary" style="flex:1" onclick="_applyCrop()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Done</button>'
    +'<button class="btn btn-secondary" onclick="closeModal()">Cancel</button>'
    +'</div></div>';
}

function _cropUpdateZoomBar(){
  var thumb=document.getElementById('cropZoomThumb');
  var bar=document.getElementById('cropZoomBar');
  if(!thumb||!bar||!_cropImg) return;
  var minS=_cropViewSize/Math.min(_cropImg.naturalWidth,_cropImg.naturalHeight);
  var maxS=minS*4;
  var pct=(_cropScale-minS)/(maxS-minS);
  pct=Math.max(0,Math.min(1,pct));
  thumb.style.left=(pct*100)+'%';
}

function _cropZoomStep(delta){
  if(!_cropImg) return;
  var iw=_cropImg.naturalWidth, ih=_cropImg.naturalHeight;
  var minS=_cropViewSize/Math.min(iw,ih), maxS=minS*4;
  var cx=_cropViewSize/2, cy=_cropViewSize/2;
  // Zoom toward center
  var prevS=_cropScale;
  _cropScale=Math.max(minS,Math.min(maxS,_cropScale+delta*prevS));
  _cropOffX=cx-(_cropScale/prevS)*(cx-_cropOffX);
  _cropOffY=cy-(_cropScale/prevS)*(cy-_cropOffY);
  _cropClampOffset(); _cropDraw(); _cropUpdateZoomBar();
}

function _cropZoomBarClick(e){
  var bar=document.getElementById('cropZoomBar'); if(!bar||!_cropImg) return;
  var r=bar.getBoundingClientRect();
  var pct=(e.clientX-r.left)/r.width;
  var iw=_cropImg.naturalWidth, ih=_cropImg.naturalHeight;
  var minS=_cropViewSize/Math.min(iw,ih), maxS=minS*4;
  var prevS=_cropScale;
  _cropScale=minS+pct*(maxS-minS);
  var cx=_cropViewSize/2, cy=_cropViewSize/2;
  _cropOffX=cx-(_cropScale/prevS)*(cx-_cropOffX);
  _cropOffY=cy-(_cropScale/prevS)*(cy-_cropOffY);
  _cropClampOffset(); _cropDraw(); _cropUpdateZoomBar();
}

function _cropClampOffset(){
  if(!_cropImg) return;
  var iw=_cropImg.naturalWidth*_cropScale, ih=_cropImg.naturalHeight*_cropScale;
  var D=_cropViewSize;
  // Keep image covering the circle (don't let circle poke outside image)
  _cropOffX=Math.min(0,Math.max(D-iw,_cropOffX));
  _cropOffY=Math.min(0,Math.max(D-ih,_cropOffY));
}

function _initCropCanvas(){
  var canvas=document.getElementById('cropCanvas'); if(!canvas||!_cropImg) return;
  var D=_cropViewSize;
  canvas.width=D; canvas.height=D;
  canvas.style.width=D+'px'; canvas.style.height=D+'px';
  _cropDraw(); _cropUpdateZoomBar();

  // Mouse drag
  canvas.onmousedown=function(e){_cropDrag=true;_cropLx=e.clientX;_cropLy=e.clientY;canvas.style.cursor='grabbing';e.preventDefault();};
  document.onmousemove=function(e){
    if(!_cropDrag)return;
    _cropOffX+=(e.clientX-_cropLx);_cropOffY+=(e.clientY-_cropLy);
    _cropLx=e.clientX;_cropLy=e.clientY;
    _cropClampOffset();_cropDraw();
  };
  document.onmouseup=function(){_cropDrag=false;if(canvas)canvas.style.cursor='grab';};
  // Mouse wheel zoom
  canvas.onwheel=function(e){e.preventDefault();_cropZoomStep(e.deltaY<0?0.08:-0.08);};

  // Touch drag + pinch zoom
  canvas.ontouchstart=function(e){
    e.preventDefault();
    if(e.touches.length===1){
      _cropDrag=true;_cropLx=e.touches[0].clientX;_cropLy=e.touches[0].clientY;
    } else if(e.touches.length===2){
      _cropDrag=false;
      _cropPinchDist=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
    }
  };
  canvas.ontouchmove=function(e){
    e.preventDefault();
    if(e.touches.length===1&&_cropDrag){
      _cropOffX+=(e.touches[0].clientX-_cropLx);_cropOffY+=(e.touches[0].clientY-_cropLy);
      _cropLx=e.touches[0].clientX;_cropLy=e.touches[0].clientY;
      _cropClampOffset();_cropDraw();
    } else if(e.touches.length===2){
      var d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
      if(_cropPinchDist){_cropZoomStep((d-_cropPinchDist)/200);}
      _cropPinchDist=d;
    }
  };
  canvas.ontouchend=function(e){if(e.touches.length===0){_cropDrag=false;_cropPinchDist=0;}};
}

function _cropDraw(){
  var canvas=document.getElementById('cropCanvas'); if(!canvas||!_cropImg) return;
  var ctx=canvas.getContext('2d');
  var D=_cropViewSize;
  ctx.clearRect(0,0,D,D);
  ctx.drawImage(_cropImg,_cropOffX,_cropOffY,_cropImg.naturalWidth*_cropScale,_cropImg.naturalHeight*_cropScale);
}

function _applyCrop(){
  if(!_cropImg) return;
  var D=_cropViewSize, OUT=256;
  var offscreen=document.createElement('canvas'); offscreen.width=OUT; offscreen.height=OUT;
  var ctx=offscreen.getContext('2d');
  ctx.beginPath(); ctx.arc(OUT/2,OUT/2,OUT/2,0,Math.PI*2); ctx.clip();
  var sc=OUT/D;
  ctx.drawImage(_cropImg,_cropOffX*sc,_cropOffY*sc,_cropImg.naturalWidth*_cropScale*sc,_cropImg.naturalHeight*_cropScale*sc);
  var logo=offscreen.toDataURL('image/png');
  var cfg=DB.config(); cfg.logo=logo; DB.saveConfig(cfg);
  window._setupLogoDirty=false;
  _closeModalClean(); toast('Logo saved!'); render('setup');
}

function removeLogo(){
  var cfg=DB.config(); cfg.logo=null; DB.saveConfig(cfg);
  window._setupLogoDirty=false;
  toast('Logo removed'); render('setup');
}
// ---- END LOGO CROP SYSTEM ----

// =============================================
// PARTICIPANT PHOTO SYSTEM
// =============================================
var _AVATAR_COLORS=['#7c4dff','#e91e63','#00897b','#f4511e','#1e88e5','#6d4c41','#039be5','#43a047','#8e24aa','#c0ca33','#00acc1','#fb8c00'];
var _partPhotoData=null; // temp store during add/edit
var _participantPhotoChanged = false;   // <-- ADD THIS LINE
var _savedParticipantFormData = null;   // <-- ADD THIS LINE

function _getAvatarColor(chestNo){
  return _AVATAR_COLORS[(parseInt(chestNo)||0) % _AVATAR_COLORS.length];
}
function _getInitials(name){
  if(!name) return '?';
  var parts=(name||'').trim().split(/\s+/);
  if(parts.length===1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0)+parts[parts.length-1].charAt(0)).toUpperCase();
}

// Returns HTML for participant avatar (img or initials circle)
function participantAvatarHTML(p, size){
  size=size||40;
  if(p&&p.photo){
    return '<img src="'+p.photo+'" style="width:'+size+'px;height:'+size+'px;border-radius:50%;object-fit:cover;flex-shrink:0;border:2px solid var(--border)">';
  }
  var col=_getAvatarColor(p&&p.chestNo||0);
  var initials=_getInitials(p&&p.name||'');
  var fs=size<=40?'.75rem':size<=64?'1rem':'1.3rem';
  return '<div style="width:'+size+'px;height:'+size+'px;border-radius:50%;background:'+col+';display:flex;align-items:center;justify-content:center;font-size:'+fs+';font-weight:800;flex-shrink:0;color:#fff;letter-spacing:.5px">'+initials+'</div>';
}

// Group avatar HTML — fixed icon, no photo
function groupAvatarHTML(size){
  size=size||40;
  return '<div class="group-avatar" style="width:'+size+'px;height:'+size+'px;font-size:'+(size*0.4)+'px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>';
}

// Photo UI inside the participant form
function participantPhotoFormHTML(existingPhoto){
  var previewHtml=existingPhoto
    ?'<img id="pp-preview" src="'+existingPhoto+'" class="part-photo-circle">'
    :'<div id="pp-preview-placeholder" class="part-photo-placeholder"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>';
  return '<div class="part-photo-wrap">'
    +previewHtml
    +'<div style="flex:1;min-width:0">'
    +'<div style="font-size:.78rem;font-weight:700;color:var(--text2);margin-bottom:6px;text-transform:uppercase;letter-spacing:.5px">Participant Photo</div>'
    +'<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:4px">'
    +'<button class="btn btn-secondary btn-xs" onclick="openCamera()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z"/><circle cx="12" cy="13" r="4"/></svg> Camera</button>'
    +'<label style="cursor:pointer"><input type="file" accept="image/*" style="display:none" onchange="openPartPhotoCropper(event)"><div class="btn btn-secondary btn-xs"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5-11 11"/></svg> Gallery</div></label>'
    +(existingPhoto?'<button class="btn btn-danger btn-xs" onclick="removePartPhoto()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>️</button>':'')
    +'</div>'
    +'<div style="font-size:.65rem;color:var(--text3)">'+(existingPhoto?'Photo saved · tap to change':'Optional · shows on list &amp; posters')+'</div>'
    +'</div></div>';
}
// Camera stream and state
var _camStream = null;
var _camFacingMode = 'user'; // 'user' = front, 'environment' = back

// Open camera modal with live preview and switch button
function openCamera() {
_saveParticipantFormData();   // <-- ADD THIS LINE
  // No preemptive HTTPS check – let the browser decide
  var html = '<div class="modal-handle"></div>'
    +'<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">'
    +'<div style="font-size:1rem;font-weight:800"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z"/><circle cx="12" cy="13" r="4"/></svg> Take Photo</div>'
    +'<button class="btn btn-secondary btn-xs" onclick="_switchCamera()" style="width:auto;padding:4px 12px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg> Switch</button>'
    +'</div>'
    +'<div style="position:relative;width:100%;background:#000;border-radius:12px;overflow:hidden">'
    +'<video id="_cam-video" autoplay playsinline muted style="width:100%;display:block;border-radius:12px"></video>'
    +'<canvas id="_cam-canvas" style="display:none"></canvas>'
    +'</div>'
    +'<div style="display:flex;gap:8px;margin-top:14px">'
    +'<button class="btn btn-primary" style="flex:1;font-size:1.1rem" onclick="_capturePhoto()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z"/><circle cx="12" cy="13" r="4"/></svg> Capture</button>'
    +'<button class="btn btn-secondary" style="flex:1" onclick="_stopCamera();closeModal()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg> Cancel</button>'
    +'</div>';
  showModal(html);
  _startCamera(_camFacingMode);
}

function _startCamera(facingMode) {
  _stopCamera();

  // Check if mediaDevices API exists
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    toast('Camera API not supported. Use Gallery instead.', 'error');
    closeModal();
    setTimeout(() => document.querySelector('input[type="file"][accept*="image"]')?.click(), 500);
    return;
  }

  var constraints = {
    video: {
      facingMode: facingMode,
      width: { ideal: 640 },
      height: { ideal: 640 }
    }
  };

  navigator.mediaDevices.getUserMedia(constraints)
    .then(function(stream) {
      _camStream = stream;
      var video = document.getElementById('_cam-video');
      if (video) {
        video.srcObject = stream;
        video.play().catch(e => console.warn('Autoplay prevented', e));
      }
    })
    .catch(function(err) {
      console.warn('Camera error:', err.name, err.message);
      var msg = 'Camera not available';
      if (err.name === 'NotAllowedError') msg = 'Camera permission denied';
      else if (err.name === 'NotFoundError') msg = 'No camera found';
      else if (err.name === 'NotReadableError') msg = 'Camera in use';
      else if (err.name === 'SecurityError') msg = 'Camera requires HTTPS or localhost';

      toast(msg, 'error');
      closeModal();

      // Fallback: open gallery picker
      setTimeout(() => {
        var fileInput = document.querySelector('input[type="file"][accept*="image"]');
        if (fileInput) fileInput.click();
      }, 600);
    });
}

// Stop camera stream
function _stopCamera(){
  if(_camStream){
    _camStream.getTracks().forEach(function(t){ t.stop(); });
    _camStream = null;
  }
}

// Switch between front and back camera
function _switchCamera(){
  _camFacingMode = (_camFacingMode === 'user') ? 'environment' : 'user';
  _startCamera(_camFacingMode);
}

// Capture photo from video stream
function _capturePhoto(){
  var video = document.getElementById('_cam-video');
  var canvas = document.getElementById('_cam-canvas');
  if(!video || !canvas) return;
  var size = Math.min(video.videoWidth, video.videoHeight);
  canvas.width = 240; canvas.height = 240;
  var ctx = canvas.getContext('2d');
  ctx.beginPath(); ctx.arc(120,120,120,0,Math.PI*2); ctx.clip();
  var sx = (video.videoWidth - size) / 2;
  var sy = (video.videoHeight - size) / 2;
  ctx.drawImage(video, sx, sy, size, size, 0, 0, 240, 240);
  var dataUrl = canvas.toDataURL('image/jpeg', 0.82);
  _stopCamera();
  closeModal();
  // Open the cropper with the captured image
  setTimeout(function(){ _openPhotoCropper(dataUrl); }, 200);
}

// Helper to open cropper with a data URL (reused from gallery pick)
function _openPhotoCropper(srcDataUrl){
  _cropImg = new Image();
  _cropImg.onload = function(){
    var DISP = Math.min(window.innerWidth-48,300);
    _cropViewSize = DISP;
    var iw = _cropImg.naturalWidth, ih = _cropImg.naturalHeight;
    _cropScale = DISP / Math.min(iw, ih);
    _cropOffX = (DISP - iw * _cropScale) / 2;
    _cropOffY = (DISP - ih * _cropScale) / 2;
    _cropMode = 'participant';
    showModal(_buildPartCropModal());
    setTimeout(_initCropCanvas,30);
  };
  _cropImg.src = srcDataUrl;
}

function removePartPhoto(){
  _partPhotoData=null;
  _participantPhotoChanged = true;
  _modalDirty = true;                // <-- NEW: force dirty
  _modalInputChanged();
  // Update the preview
  var prev=document.getElementById('pp-preview');
  if(prev){ prev.outerHTML='<div id="pp-preview-placeholder" class="part-photo-placeholder"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>'; }
}

// Reuse crop system for participant photo — same vars, different callback
function openPartPhotoCropper(event){
 _saveParticipantFormData();   // <-- ADD THIS LINE
  var file=event.target.files&&event.target.files[0]; if(!file) return;
  var reader=new FileReader();
  reader.onload=function(e){
    _cropImg=new Image();
    _cropImg.onload=function(){
      var DISP=Math.min(window.innerWidth-48,300);
      _cropViewSize=DISP;
      var iw=_cropImg.naturalWidth, ih=_cropImg.naturalHeight;
      _cropScale=DISP/Math.min(iw,ih);
      _cropOffX=(DISP-iw*_cropScale)/2;
      _cropOffY=(DISP-ih*_cropScale)/2;
      _cropMode='participant';
      showModal(_buildPartCropModal());
      setTimeout(_initCropCanvas,30);
    };
    _cropImg.src=e.target.result;
  };
  reader.readAsDataURL(file);
}

function _buildPartCropModal(){
  return '<div>'
    +'<div class="modal-handle"></div>'
    +'<div style="font-size:1rem;font-weight:800;margin-bottom:2px">Crop Photo</div>'
    +'<div style="font-size:.75rem;color:var(--text3);margin-bottom:10px">Drag to move &middot; Pinch or scroll to zoom</div>'
    +'<canvas id="cropCanvas" style="display:block;border-radius:50%;border:2.5px solid rgba(240,165,0,0.7);touch-action:none;user-select:none;cursor:grab;box-shadow:0 0 0 6px rgba(240,165,0,0.08)"></canvas>'
    +'<div style="display:flex;align-items:center;gap:8px;margin-top:14px">'
    +'<button class="btn btn-secondary" onclick="_cropZoomStep(-0.15)" style="font-size:1.1rem;padding:6px 14px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg></button>'
    +'<div style="flex:1;height:4px;background:var(--border);border-radius:2px;position:relative;cursor:pointer" id="cropZoomBar" onclick="_cropZoomBarClick(event)">'
    +'<div id="cropZoomThumb" style="position:absolute;top:-4px;width:12px;height:12px;background:var(--gold,#f0a500);border-radius:50%;transform:translateX(-50%)"></div>'
    +'</div>'
    +'<button class="btn btn-secondary" onclick="_cropZoomStep(0.15)" style="font-size:1.1rem;padding:6px 14px">+</button>'
    +'</div>'
    +'<div style="display:flex;gap:8px;margin-top:10px">'
    +'<button class="btn btn-primary" style="flex:1" onclick="_applyPartCrop()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Done</button>'
    +'<button class="btn btn-secondary" onclick="closeModal()">Cancel</button>'
    +'</div></div>';
}

function _applyPartCrop(){
  if(!_cropImg) return;
  var OUT=128;
  var offscreen=document.createElement('canvas'); offscreen.width=OUT; offscreen.height=OUT;
  var ctx=offscreen.getContext('2d');
  ctx.beginPath(); ctx.arc(OUT/2,OUT/2,OUT/2,0,Math.PI*2); ctx.clip();
  var sc=OUT/_cropViewSize;
  ctx.drawImage(_cropImg,_cropOffX*sc,_cropOffY*sc,_cropImg.naturalWidth*_cropScale*sc,_cropImg.naturalHeight*_cropScale*sc);
    _partPhotoData=offscreen.toDataURL('image/jpeg',0.75);
  window._partCropJustDone=true;
  _participantPhotoChanged = true;
  _modalDirty = true;                // <-- NEW: force dirty
  _closeModalClean();
  setTimeout(function(){
    if(window._partAfterCrop){ var cb=window._partAfterCrop; cb(); }
    toast('Photo saved!');
  },80);
}
// Save current participant form values before opening camera/gallery
function _saveParticipantFormData(){
  _savedParticipantFormData = {
    chest: document.getElementById('np-chest') ? document.getElementById('np-chest').value : '',
    name: document.getElementById('np-name') ? document.getElementById('np-name').value : '',
    section: document.getElementById('np-section') ? document.getElementById('np-section').value : '',
    team: document.getElementById('np-team') ? document.getElementById('np-team').value : '',
    items: getCheckedItems()
  };
}

// Restore saved form values after crop modal closes
function _restoreParticipantFormData(){
  if (!_savedParticipantFormData) return;
  var d = _savedParticipantFormData;
  
  var chestEl = document.getElementById('np-chest');
  var nameEl = document.getElementById('np-name');
  var secQ = document.getElementById('np-section-q');
  var secHid = document.getElementById('np-section');
  var teamQ = document.getElementById('np-team-q');
  var teamHid = document.getElementById('np-team');
  
  if (chestEl) chestEl.value = d.chest;
  if (nameEl) nameEl.value = d.name;
  if (secQ) secQ.value = d.section;
  if (secHid) secHid.value = d.section;
  if (teamQ) teamQ.value = d.team;
  if (teamHid) teamHid.value = d.team;
  
  // Rebuild items list and check previously selected items
  pfSectionChange();
  setTimeout(function(){
    var cbs = document.querySelectorAll('#np-items input.item-cb');
    cbs.forEach(function(cb){
      if (d.items.includes(parseInt(cb.value))) cb.checked = true;
    });
  }, 50);
  
  _savedParticipantFormData = null;
}
// crop mode flag (logo vs participant)
var _cropMode='logo';
// ---- END PARTICIPANT PHOTO SYSTEM ----

function renderJudgesRows(){
  var list=window._setupJudges||[];
  if(!list.length) return '<div style="font-size:.72rem;color:var(--text3);padding:6px 0">No judges added yet.</div>';
  return list.map(function(j,idx){
    return '<div style="display:flex;gap:8px;align-items:center;margin-bottom:8px">'
      +'<input class="form-input judge-name-input" data-jid="'+j.id+'" placeholder="Judge '+(idx+1)+' name" value="'+(j.name||'').replace(/"/g,'&quot;')+'"'
      +' oninput="updateJudgeName('+j.id+',this.value)" style="flex:1">'
      +'<button type="button" class="btn btn-danger btn-sm" style="flex-shrink:0" onclick="removeJudgeRow('+j.id+')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></button>'
      +'</div>';
  }).join('');
}
function updateJudgeName(id,val){
  var j=(window._setupJudges||[]).find(function(x){return x.id===id;});
  if(j) j.name=val;
}
function _reattachDirtyListenersOnly(){
  var mc=document.getElementById('modalContent'); if(!mc) return;
  mc.querySelectorAll('input,textarea,select').forEach(function(el){
    el.removeEventListener('input',_modalInputChanged);
    el.removeEventListener('change',_modalInputChanged);
    el.addEventListener('input',_modalInputChanged);
    el.addEventListener('change',_modalInputChanged);
  });
}
function addJudgeRow(){
  if(!window._setupJudges) window._setupJudges=[];
  window._setupJudges.push({id:Date.now(),name:''});
  var wrap=document.getElementById('judgesListWrap');
  if(wrap) wrap.innerHTML=renderJudgesRows();
  _reattachDirtyListenersOnly();
  _modalDirty=true;
}
function removeJudgeRow(id){
  window._setupJudges=(window._setupJudges||[]).filter(function(j){return j.id!==id;});
  var wrap=document.getElementById('judgesListWrap');
  if(wrap) wrap.innerHTML=renderJudgesRows();
  _reattachDirtyListenersOnly();
  _modalDirty=true;
}
function saveConfig(){
  var cfg=DB.config();
  var tc=document.querySelector('input[name="cfg-textCase"]:checked');
  DB.saveConfig({
    festName:v('cfg-festName')||'Winzera', institution:v('cfg-institution')||'Mubjan World',
    year:v('cfg-year'), edition:v('cfg-edition'), venue:v('cfg-venue'), date:v('cfg-date'),
    maxJudges:parseInt(v('cfg-maxJudges'))||3, maxMarks:parseInt(v('cfg-maxMarks'))||100,
    indvAp:parseInt(v('cfg-indvAp'))||10, indvA:parseInt(v('cfg-indvA'))||8,
    indvBp:parseInt(v('cfg-indvBp'))||6,  indvB:parseInt(v('cfg-indvB'))||4, indvC:parseInt(v('cfg-indvC'))||2,
    grpAp:parseInt(v('cfg-grpAp'))||15,   grpA:parseInt(v('cfg-grpA'))||12,
    grpBp:parseInt(v('cfg-grpBp'))||9,    grpB:parseInt(v('cfg-grpB'))||6,   grpC:parseInt(v('cfg-grpC'))||3,
    indvRank1:parseInt(v('cfg-indvRank1'))||0, indvRank2:parseInt(v('cfg-indvRank2'))||0, indvRank3:parseInt(v('cfg-indvRank3'))||0,
    grpRank1:parseInt(v('cfg-grpRank1'))||0,   grpRank2:parseInt(v('cfg-grpRank2'))||0,   grpRank3:parseInt(v('cfg-grpRank3'))||0,
    scheduleEnabled:document.getElementById('cfg-scheduleEnabled')?document.getElementById('cfg-scheduleEnabled').checked:true,
    maxStageEvents:parseInt(v('cfg-maxStage'))||3, maxOffStageEvents:parseInt(v('cfg-maxOffStage'))||5,
    maxOpenSection:parseInt(v('cfg-maxOpenSection'))||0,
    logo:cfg.logo||null,
    textCase:tc?tc.value:'upper',
    mode:cfg.mode||'team',
    judges:(window._setupJudges||[]).filter(function(j){return (j.name||'').trim();}),
  });
  window._setupLogoDirty=false;
  toast('Settings saved!');
  _applyTextCaseCSS();
  var b=document.getElementById('festBadge'); if(b) b.textContent=v('cfg-festName')||'Winzera';
}

function confirmReset(){
  showModal(`<div class="modal-handle"></div><div class="modal-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg>️ Reset All Data</div>
  <p style="color:var(--text2);margin-bottom:20px;font-size:.9rem">This permanently deletes ALL data. Cannot be undone!</p>
  <button class="btn btn-danger" onclick="resetAll()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>️ Yes, Delete Everything</button>
  <button class="btn btn-secondary mt-10" onclick="closeModal()">Cancel</button>`);
}
function resetAll(){
  // Clear IndexedDB
  if(_idb){
    ['config','teams','sections','items','participants','marks','groups'].forEach(function(store){
      try{ var tx=_idb.transaction(store,'readwrite'); tx.objectStore(store).clear(); }catch(e){}
    });
  }
  // Clear memory cache
  _mem.config=null; _mem.teams=[]; _mem.sections=[]; _mem.items=[];
  _mem.participants=[]; _mem.marks=[]; _mem.groups=[];
  // Clear localStorage remnants
  ['teams','sections','items','participants','marks','config','groups'].forEach(function(k){ localStorage.removeItem('sav_'+k); });
  
  // Reset cached variables (keep your existing ones)
  window._lastPartSection = undefined;
  window._lastPartTeam = undefined;
  window._lastItemSection = undefined;
  window._lastItemType = 'individual';
  window._lastItemStage = false;
  window._lastGrpSection = undefined;
  window._lastGrpTeam = undefined;
  window._codeSearch = '';
  window._codeFlt = 'all';
  window._markFlt = 'all';
  window._markQ = '';
  window._resultsSection = 'All';
  window._cdFlt = 'all';
  window._msFlt = 'all';
  window._rpSec = 'All';
  window._rpTab = 'list';
  window._setupDirty = false;
  window._setupLogoDirty = false;
  window._grpNameManual = false;
  
  _closeModalClean();
  toast('All data reset!');
  _doNavigate('dashboard', {}, false);
}

// =============================================
// SECTIONS
// =============================================
function isOpenSection(name){ return !!(name && (DB.config().openSections||[]).includes(name)); }
function _itemCountsIndiv(item){ return !(item && isOpenSection(item.section) && item.inclIndiv===false); }
function _itemCountsLimit(item){ return !(item && isOpenSection(item.section) && item.countsToLimit===false); }
function _openSecSuffix(item, personSection){
  return (item && isOpenSection(item.section) && personSection) ? ' ('+personSection+')' : '';
}
function renderSections(){
  const sections=DB.sections();
  const defaults=['Sub Junior','Junior','Senior','General','Campus','High School','Higher Secondary'];
  return `
  <div class="card">
    <div class="card-header"><div class="card-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h6l2 3h8a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/></svg> Sections (${sections.length})</div><button class="btn btn-primary btn-sm" onclick="showAddSection()">+ Add</button></div>
    ${sections.length===0?'<div style="text-align:center;padding:30px;color:var(--text3)">No sections yet</div>':
      sections.map((s,i)=>`
      <div class="list-item">
        <div class="list-avatar" style="background:var(--bg3);font-size:.8rem;color:var(--text2)">${i+1}</div>
        <div class="list-info"><div class="list-title">${s}${isOpenSection(s)?' <span style="font-size:.62rem;font-weight:800;padding:2px 7px;border-radius:8px;background:rgba(74,158,255,.18);color:var(--blue);vertical-align:middle">OPEN</span>':''}</div></div>
        <div class="list-actions">
          <button class="btn btn-secondary btn-sm btn-icon" onclick="showEditSection(${i})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>️</button>
          <button class="btn btn-danger btn-sm btn-icon" onclick="deleteSection(${i})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></button>
        </div>
      </div>`).join('')}
  </div>
  <div class="card" style="background:rgba(74,158,255,.05);border-color:rgba(74,158,255,.2)">
    <div class="card-title mb-10"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.8V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4.8a2 2 0 0 0 .6 1.4l1 1A2 2 0 0 1 17 15H7a2 2 0 0 1-.6-2.8l1-1a2 2 0 0 0 .6-1.4Z"/></svg> Quick Add</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px">
      ${defaults.map(s=>`<button class="btn btn-secondary btn-sm" onclick="quickAddSection('${s}')" style="width:auto">${s}</button>`).join('')}
    </div>
  </div>`;
}
function showAddSection(){
  showModal(`<div class="modal-handle"></div><div class="modal-title">Add Section</div>
  <div class="form-group"><label class="form-label">Section Name</label><input class="form-input" id="new-section" placeholder="e.g. Junior Boys"></div>
  <label style="display:flex;align-items:center;gap:10px;background:var(--bg3);border:1px solid var(--border);border-radius:10px;padding:12px 14px;cursor:pointer;margin-bottom:14px">
  <input type="checkbox" id="new-section-open" style="width:18px;height:18px;accent-color:var(--accent)">
  <div><div style="font-size:.88rem;font-weight:700">Open / Cross-Section</div>
  <div style="font-size:.72rem;color:var(--text3)">Items here accept participants from every other section (e.g. "General", "Open")</div></div></label>
  <button class="btn btn-primary" onclick="addSection()">Add Section</button>`,
  { saveCallback: addSection }
);
}
function showEditSection(i){
  const s=DB.sections()[i];
  showModal(`<div class="modal-handle"></div><div class="modal-title">Edit Section</div>
  <div class="form-group"><label class="form-label">Section Name</label><input class="form-input" id="edit-section" value="${s}"></div>
  <label style="display:flex;align-items:center;gap:10px;background:var(--bg3);border:1px solid var(--border);border-radius:10px;padding:12px 14px;cursor:pointer;margin-bottom:14px">
  <input type="checkbox" id="edit-section-open"${isOpenSection(s)?' checked':''} style="width:18px;height:18px;accent-color:var(--accent)">
  <div><div style="font-size:.88rem;font-weight:700">Open / Cross-Section</div>
  <div style="font-size:.72rem;color:var(--text3)">Items here accept participants from every other section (e.g. "General", "Open")</div></div></label>
  <button class="btn btn-primary" onclick="updateSection(${i})">Save Changes</button>
  <button class="btn btn-secondary mt-10" onclick="closeModal()">Cancel</button>`,
  { saveCallback: function(){ updateSection(i); } }
);
}
function updateSection(i){
  const name=v('edit-section').trim();
  if(!name) return toast('Enter section name','error');
  const sections=DB.sections();
  const oldName=sections[i];
  sections[i]=name;
  DB.saveSections(sections);
  // Cascade rename to items, participants, groups
  if(oldName&&name!==oldName){
    var items=DB.items().map(function(it){return it.section===oldName?Object.assign({},it,{section:name}):it;});
    var participants=DB.participants().map(function(p){return p.section===oldName?Object.assign({},p,{section:name}):p;});
    var groups=DB.groups().map(function(g){return g.section===oldName?Object.assign({},g,{section:name}):g;});
    DB.saveItems(items); DB.saveParticipants(participants); DB.saveGroups(groups);
  }
  // Update Open Section flag (also handles rename)
  var cfg=DB.config();
  var openSections=(cfg.openSections||[]).filter(function(n){return n!==oldName;});
  var isOpen=document.getElementById('edit-section-open').checked;
  if(isOpen) openSections.push(name);
  cfg.openSections=openSections;
  DB.saveConfig(cfg);
  _closeModalClean(); toast('Section updated!'); render('sections');
}
function addSection(){
  const name=v('new-section').trim(); if(!name) return toast('Enter name','error');
  const s=DB.sections(); if(s.includes(name)) return toast('Already exists','error');
  s.push(name); DB.saveSections(s);
  if(document.getElementById('new-section-open').checked){
    var cfg=DB.config();
    cfg.openSections=(cfg.openSections||[]).concat([name]);
    DB.saveConfig(cfg);
  }
  _closeModalClean(); toast('Added!'); render('sections');
}
function quickAddSection(name){ const s=DB.sections(); if(s.includes(name)) return toast('Already exists','error'); s.push(name); DB.saveSections(s); toast(name+' added!'); render('sections'); }
function deleteSection(i){
  var sections=DB.sections(), sName=sections[i];
  var items=DB.items(), participants=DB.participants(), groups=DB.groups(), marks=DB.marks();
  var affItems=items.filter(function(it){return it.section===sName;});
  var affItemIds=affItems.map(function(it){return it.id;});
  var affParts=participants.filter(function(p){return p.section===sName;});
  var affGroups=groups.filter(function(g){return g.section===sName;});
  var affMarks=marks.filter(function(m){return affItemIds.includes(m.itemId);});
  var details='';
  if(affItems.length) details+='<div style="margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg> <b>'+affItems.length+'</b> item'+(affItems.length>1?'s':'')+(affItems.length<=3?' ('+affItems.map(function(it){return it.name;}).join(', ')+')':'')+'</div>';
  if(affParts.length) details+='<div style="margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> <b>'+affParts.length+'</b> participant'+(affParts.length>1?'s':'')+'</div>';
  if(affGroups.length) details+='<div style="margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> <b>'+affGroups.length+'</b> group'+(affGroups.length>1?'s':'')+'</div>';
  if(affMarks.length) details+='<div style="margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7 2 14a3 3 0 0 0 6 0Z"/><path d="M19 7l-3 7a3 3 0 0 0 6 0Z"/></svg> <b>'+affMarks.length+'</b> mark record'+(affMarks.length>1?'s':'')+'</div>';
  showModal('<div style="text-align:center;padding:8px">'
    +'<div style="font-size:2.5rem;margin-bottom:10px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></div>'
    +'<div style="font-size:1rem;font-weight:800;margin-bottom:4px">Delete Section?</div>'
    +'<div style="font-size:.88rem;color:var(--accent);font-weight:700;margin-bottom:12px">"'+sName+'"</div>'
    +(details?'<div style="background:rgba(255,71,87,.08);border:1px solid rgba(255,71,87,.3);border-radius:10px;padding:12px;text-align:left;font-size:.8rem;color:var(--text2);margin-bottom:14px">'
      +'<div style="font-weight:700;color:var(--red);margin-bottom:8px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg> The following will also be deleted:</div>'
      +details+'</div>':
      '<div style="font-size:.82rem;color:var(--text3);margin-bottom:14px">No linked data found.</div>')
    +'<div style="display:flex;gap:8px">'
    +'<button class="btn btn-danger" style="flex:1" onclick="confirmDeleteSection('+i+')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg> Delete All</button>'
    +'<button class="btn btn-secondary" style="flex:1" onclick="closeModal()">Cancel</button>'
    +'</div></div>');
}
function confirmDeleteSection(i){
  var sections=DB.sections(), sName=sections[i];
  var items=DB.items(), participants=DB.participants(), groups=DB.groups(), marks=DB.marks();
  var affItemIds=items.filter(function(it){return it.section===sName;}).map(function(it){return it.id;});
  var newItems=items.filter(function(it){return it.section!==sName;});
  var newParts=participants.filter(function(p){return p.section!==sName;});
  var newGroups=groups.filter(function(g){return g.section!==sName;});
  var newMarks=marks.filter(function(m){return !affItemIds.includes(m.itemId);});
  sections.splice(i,1);
  DB.saveSections(sections); DB.saveItems(newItems); DB.saveParticipants(newParts);
  DB.saveGroups(newGroups); DB.saveMarks(newMarks);
  var cfgD=DB.config();
  if(cfgD.openSections&&cfgD.openSections.includes(sName)){
    cfgD.openSections=cfgD.openSections.filter(function(n){return n!==sName;});
    DB.saveConfig(cfgD);
  }
  _closeModalClean(); toast('Section & all linked data deleted'); render('sections');
}

// =============================================
// ITEMS / EVENTS
// =============================================
function filterItemList(q, sec){
  var items=DB.items(), sections=DB.sections();
  q=(q||'').toLowerCase();
  var cb=document.getElementById('i-clear-btn'); if(cb) cb.style.display=q?'':'none';
  var filtered=(sec==='All'?items:items.filter(function(i){return i.section===sec;}))
    .filter(function(i){return !q||i.name.toLowerCase().includes(q)||(i.code||'').toLowerCase().includes(q);});
  var el=document.getElementById('i-list');
  if(!el) return;
  el.innerHTML=!filtered.length
    ?'<div style="text-align:center;padding:30px;color:var(--text3)">No items found</div>'
    :filtered.map(function(item){
      var typeBadge=item.type==='group'
        ?'<span style="font-size:.65rem;padding:2px 7px;border-radius:8px;background:rgba(74,158,255,.15);color:#4a9eff;font-weight:700">Group</span>'
        :'<span style="font-size:.65rem;padding:2px 7px;border-radius:8px;background:rgba(155,89,182,.15);color:#9b59b6;font-weight:700">Individual</span>';
      var stageBadge=item.isStage
        ?'<span style="font-size:.65rem;padding:2px 7px;border-radius:8px;background:rgba(240,165,0,.15);color:var(--accent);font-weight:700">On-Stage</span>'
        :'<span style="font-size:.65rem;padding:2px 7px;border-radius:8px;background:rgba(0,200,150,.15);color:var(--green);font-weight:700">Off-Stage</span>';
      return '<div class="list-item">'
        +'<div class="list-avatar" style="background:var(--purple)22;color:var(--purple);font-size:.75rem;font-weight:800">'+(item.code||'?')+'</div>'
        +'<div class="list-info"><div class="list-title">'+item.name+'</div>'
        +'<div class="list-sub" style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;margin-top:4px">'+item.section+' &nbsp;'+typeBadge+stageBadge+'</div></div>'
        +'<div style="display:flex;gap:6px">'
        +'<button class="btn btn-secondary btn-xs" onclick="showEditItem('+item.id+')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg></button>'
        +'<button class="btn btn-danger btn-xs" onclick="deleteItem('+item.id+')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></button></div></div>';
    }).join('');
}


function renderItems(data){
  data=data||{};
  var items=DB.items(), sections=DB.sections();
  var sec=data.section||'All', q=(data.q||'').toLowerCase();
  var filtered=(sec==='All'?items:items.filter(function(i){return i.section===sec;}))
    .filter(function(i){return !q||i.name.toLowerCase().includes(q)||(i.code||'').toLowerCase().includes(q);});
  var tabs='<div class="tabs"><div class="tab '+(sec==='All'?'active':'')+'" onclick="render(\'items\',{section:\'All\'})">All ('+items.length+')</div>'
    +sections.map(function(s){var cnt=items.filter(function(i){return i.section===s;}).length;return '<div class="tab '+(sec===s?'active':'')+'" onclick="render(\'items\',{section:\''+s+'\'})">'+s+' ('+cnt+')</div>';}).join('')+'</div>';
  var listHtml=!filtered.length
    ?'<div style="text-align:center;padding:30px;color:var(--text3)">No items found</div>'
    :filtered.map(function(item){
      var typeBadge=item.type==='group'
        ?'<span style="font-size:.65rem;padding:2px 7px;border-radius:8px;background:rgba(74,158,255,.15);color:#4a9eff;font-weight:700">Group</span>'
        :'<span style="font-size:.65rem;padding:2px 7px;border-radius:8px;background:rgba(155,89,182,.15);color:#9b59b6;font-weight:700">Individual</span>';
      var stageBadge=item.isStage
        ?'<span style="font-size:.65rem;padding:2px 7px;border-radius:8px;background:rgba(240,165,0,.15);color:var(--accent);font-weight:700">On-Stage</span>'
        :'<span style="font-size:.65rem;padding:2px 7px;border-radius:8px;background:rgba(0,200,150,.15);color:var(--green);font-weight:700">Off-Stage</span>';
      return '<div class="list-item">'
        +'<div class="list-avatar" style="background:var(--purple)22;color:var(--purple);font-size:.75rem;font-weight:800">'+(item.code||'?')+'</div>'
        +'<div class="list-info"><div class="list-title">'+item.name+'</div>'
        +'<div class="list-sub" style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;margin-top:4px">'+item.section+' &nbsp;'+typeBadge+stageBadge+'</div></div>'
        +'<div style="display:flex;gap:6px">'
        +'<button class="btn btn-secondary btn-xs" onclick="showEditItem('+item.id+')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg></button>'
        +'<button class="btn btn-danger btn-xs" onclick="deleteItem('+item.id+')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></button></div></div>';
    }).join('');
  return tabs
    +'<div style="display:flex;gap:8px;margin-bottom:12px;align-items:center">'
    +'<div style="position:relative;flex:1">'
    +'<input class="form-input" style="margin-bottom:0;padding-right:40px" id="i-search" placeholder="Search items or code..." value="'+(data.q||'')+'" oninput="filterItemListInPlace(this.value,\''+sec+'\')">'
    +'<button id="i-clear-btn" onclick="clearItemSearch()" type="button" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text3);font-size:1.1rem;cursor:pointer;padding:4px;display:'+(data.q?'':'none')+'"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>'
    +'</div>'
    +'<button class="btn btn-primary btn-sm" style="flex-shrink:0;height:48px;padding:0 20px" onclick="showAddItem()">+ Add</button>'
    +'<button class="btn btn-secondary btn-sm" style="flex-shrink:0;height:48px;padding:0 16px" onclick="showBulkAddItems()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg> Bulk Add</button>'
    +'</div>'
    +'<button class="btn btn-secondary btn-sm" style="width:100%;margin-bottom:12px;height:44px" onclick="showAssignItemsChooser()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg> Assign Items to Participants</button>'
    +'<div id="i-list">'+listHtml+'</div>';
}

function itemFormHTML(item){
  var sections=DB.sections();
  var i=item||{};
  var isEdit=!!(item&&item.id);
  // Section: blank for add, preloaded for edit
  var defSec  = isEdit ? (i.section||'') : (window._lastItemSection||'');
  var defType = isEdit ? (i.type||'individual') : (window._lastItemType || 'individual');
  var defStage= isEdit ? !!i.isStage : (window._lastItemStage || false);
  var isGrp=defType==='group';
  return '<div class="form-group"><label class="form-label">Event Name</label>'
    +'<input class="form-input" id="ni-name" value="'+(i.name||'')+'" placeholder="e.g. Elocution - Malayalam"></div>'
    +'<div class="form-group"><label class="form-label">Section</label>'
    +'<div style="position:relative">'
    +'<input class="form-input" id="ni-section-q" style="margin-bottom:0" autocomplete="off"'
    +' placeholder="Type to search section..." value="'+(defSec||'')+'"'
    +' oninput="niSecSearch(this.value)" onfocus="niSecSearch(this.value)" onblur="niSecBlur()">'
    +'<button type="button" id="ni-sec-clear" onclick="niSecClear()" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text3);font-size:1.1rem;cursor:pointer;padding:4px;display:'+(defSec?'':'none')+'"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>'
    +'<div id="ni-sec-res" style="display:none;position:absolute;z-index:1200;left:0;right:0;top:100%;margin-top:3px;background:var(--card);border:1px solid var(--accent)44;border-radius:10px;max-height:180px;overflow-y:auto;box-shadow:0 6px 20px rgba(0,0,0,.4)"></div>'
    +'</div>'
    +'<input type="hidden" id="ni-section" value="'+(defSec||'')+'"></div>'
    +'<div class="form-group"><label class="form-label">Type</label>'
    +'<div class="tabs" style="margin-bottom:0">'
    +'<div class="tab'+(defType!=='group'?' active':'')+'" id="ni-type-ind" onclick="niTypeSelect(\'individual\')">Individual</div>'
    +'<div class="tab'+(defType==='group'?' active':'')+'" id="ni-type-grp" onclick="niTypeSelect(\'group\')">Group</div>'
    +'</div><input type="hidden" id="ni-type" value="'+defType+'"></div>'
    +'<div id="ni-stage-wrap" style="'+(isGrp?'display:none':'')+'">'
    +'<label style="display:flex;align-items:center;gap:10px;background:var(--bg3);border:1px solid var(--border);border-radius:10px;padding:12px 14px;cursor:pointer;margin-bottom:14px">'
    +'<input type="checkbox" id="ni-isStage"'+(defStage?' checked':'')+' style="width:18px;height:18px;accent-color:var(--accent)">'
    +'<div><div style="font-size:.88rem;font-weight:700">On-Stage Event</div>'
    +'<div style="font-size:.72rem;color:var(--text3)">Stage performances (Elocution, Song, Dance etc.)</div>'
    +'</div></label></div>'
    +'<div id="ni-grp-stage-wrap" style="'+(isGrp?'':'display:none')+'">'
    +'<label style="display:flex;align-items:center;gap:10px;background:var(--bg3);border:1px solid var(--border);border-radius:10px;padding:12px 14px;cursor:pointer;margin-bottom:14px">'
    +'<input type="checkbox" id="ni-grpIsStage"'+((isGrp&&defStage)?' checked':'')+' style="width:18px;height:18px;accent-color:var(--accent)">'
    +'<div><div style="font-size:.88rem;font-weight:700">On-Stage Group Event</div>'
    +'<div style="font-size:.72rem;color:var(--text3)">Group performs on the main stage</div>'
    +'</div></label></div>'
    +'<div class="form-group"><label class="form-label">Item Code</label><input class="form-input" id="ni-code" value="'+(i.code||'')+'" placeholder="e.g. A01"></div>'
    +(DB.config().scheduleEnabled!==false?'<div id="ni-schedule-wrap">':'<div id="ni-schedule-wrap" style="display:none">')
    +'<div class="form-row">'
    +'<div class="form-group"><label class="form-label">Stage No.</label><input class="form-input" id="ni-stageNo" type="number" value="'+(i.stageNo||1)+'"></div>'
    +'<div class="form-group"><label class="form-label">Scheduled Time</label>'
    +'<input class="form-input" id="ni-time" type="time" value="'+(i.time||'')+'"></div>'
    +'</div></div>'
    +'<div class="form-group"><label class="form-label">Max Participants per Team <span style="font-size:.72rem;color:var(--text3)">(0 = unlimited)</span></label>'
    +'<input class="form-input" id="ni-maxTeam" type="number" min="0" value="'+(i.maxTeam!==undefined?i.maxTeam:2)+'" placeholder="2"></div>'
    +'<div id="ni-openrules-wrap" style="display:'+(isOpenSection(i.section)?'block':'none')+'">'
    +'<div style="font-size:.7rem;color:var(--blue);font-weight:700;margin:2px 0 8px">OPEN SECTION ITEM &mdash; extra rules</div>'
    +'<label style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--bg3);border:1px solid var(--border);border-radius:10px;padding:12px 14px;cursor:pointer;margin-bottom:10px">'
    +'<div><div style="font-size:.88rem;font-weight:700">Include in Individual Championship</div>'
    +'<div style="font-size:.72rem;color:var(--text3)">Off: points still count for the Team, but not for Individual Champion</div></div>'
    +'<span class="toggle-switch"><input type="checkbox" id="ni-inclIndiv"'+(i.inclIndiv!==false?' checked':'')+'><span class="toggle-slider"></span></span>'
    +'</label>'
    +'<label style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--bg3);border:1px solid var(--border);border-radius:10px;padding:12px 14px;cursor:pointer;margin-bottom:14px">'
    +'<div><div style="font-size:.88rem;font-weight:700">Counts Toward Max Item Limit</div>'
    +'<div style="font-size:.72rem;color:var(--text3)">Off: this item doesn\'t use up a participant\'s max item slots</div></div>'
    +'<span class="toggle-switch"><input type="checkbox" id="ni-countsToLimit"'+(i.countsToLimit!==false?' checked':'')+'><span class="toggle-slider"></span></span>'
    +'</label>'
    +'</div>';
}

function niTypeSelect(type){
  var hid=document.getElementById('ni-type'); if(hid) hid.value=type;
  var ind=document.getElementById('ni-type-ind'), grp=document.getElementById('ni-type-grp');
  if(ind) ind.classList.toggle('active', type!=='group');
  if(grp) grp.classList.toggle('active', type==='group');
  toggleStageCheck(type);
}
function toggleStageCheck(type){
  var el=document.getElementById('ni-stage-wrap');
  var gel=document.getElementById('ni-grp-stage-wrap');
  if(el)  el.style.display=type==='group'?'none':'';
  if(gel) gel.style.display=type==='group'?'':'none';
}
// toggleScheduleFields removed — schedule controlled globally in Setup
function niSecSearch(q){
  var all=DB.sections();
  var res=document.getElementById('ni-sec-res'); if(!res) return;
  q=(q||'').toLowerCase().trim();
  var filtered=q?all.filter(function(s){return s.toLowerCase().indexOf(q)>=0;}):all;
  if(!filtered.length){
    res.innerHTML='<div style="padding:10px 14px;font-size:.82rem;color:var(--text3)">No sections found</div>';
    res.style.display='block'; return;
  }
  var cur=document.getElementById('ni-section').value;
  res.innerHTML=filtered.map(function(s){
    var isSel=s===cur;
    return '<div data-sec="'+s+'" onmousedown="niSecSelect(this)"'
      +' style="padding:9px 14px;cursor:pointer;font-size:.83rem;border-bottom:1px solid var(--border);'
      +(isSel?'background:var(--accent)18;font-weight:700;color:var(--accent)':'')+'">'
      +s+'</div>';
  }).join('');
  var cb=document.getElementById('ni-sec-clear'); if(cb) cb.style.display=q?'':'none';
  res.style.display='block';
}
function niSecBlur(){
  setTimeout(function(){
    var res=document.getElementById('ni-sec-res');
    if(res) res.style.display='none';
    // If input doesn't match a real section, restore last valid value
    var q=document.getElementById('ni-section-q');
    var hid=document.getElementById('ni-section');
    if(q&&hid&&q.value!==hid.value){
      // Check if typed value exactly matches a section
      var match=DB.sections().find(function(s){return s.toLowerCase()===q.value.toLowerCase();});
      if(match){ hid.value=match; q.value=match; }
      else { q.value=hid.value; } // restore
    }
    niUpdateOpenRulesVisibility();
  },200);
}
function niUpdateOpenRulesVisibility(){
  var hid=document.getElementById('ni-section');
  var wrap=document.getElementById('ni-openrules-wrap');
  if(wrap) wrap.style.display=(hid&&isOpenSection(hid.value))?'block':'none';
}
function niSecClear(){
  var q=document.getElementById('ni-section-q');
  var hid=document.getElementById('ni-section');
  var cb=document.getElementById('ni-sec-clear');
  if(q) q.value='';
  if(hid) hid.value='';
  if(cb) cb.style.display='none';
  var res=document.getElementById('ni-sec-res'); if(res) res.style.display='none';
  niUpdateOpenRulesVisibility();
}
function niSecSelect(el){
  var sec=el.getAttribute('data-sec');
  var q=document.getElementById('ni-section-q');
  var hid=document.getElementById('ni-section');
  if(q) q.value=sec;
  if(hid) hid.value=sec;
  var res=document.getElementById('ni-sec-res');
  if(res) res.style.display='none';
  var cb=document.getElementById('ni-sec-clear'); if(cb) cb.style.display=sec?'':'none';
  niUpdateOpenRulesVisibility();
}
function showAddItem(){
  showModal('<div class="modal-handle"></div>'+
  '<button class="modal-close-btn" onclick="closeModal()">&times;</button>'+
  '<div class="modal-title">Add Item</div>'+itemFormHTML()+
  '<button class="btn btn-primary mt-10" onclick="addItem()">Add Item</button>'+
  '<button class="btn btn-secondary mt-6" onclick="closeModal()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg> Close</button>',
  { saveCallback: addItem }
);
}
function showEditItem(itemId){
  var items=DB.items();
  var idx=items.findIndex(function(x){return x.id===itemId;});
  var item=items[idx];
  if(!item) return toast('Item not found','error');
  showModal('<div class="modal-handle"></div>'+
  '<button class="modal-close-btn" onclick="closeModal()">&times;</button>'+
  '<div class="modal-title">Edit Item</div>'
  +itemFormHTML(item)
  +'<button class="btn btn-primary mt-10" onclick="updateItem('+itemId+')">Save Changes</button>'
  +'<button class="btn btn-secondary mt-10" onclick="closeModal()">Cancel</button>',
  { saveCallback: function(){ updateItem(itemId); } }
);
}

function addItem(){
  var name=document.getElementById('ni-name').value.trim();
  if(!name) return toast('Enter event name','error');
  var type=document.getElementById('ni-type').value;
  var section=document.getElementById('ni-section').value;
  if(!section) return toast('Please select a section first','error');
  var isStage=type==='group'
    ?(document.getElementById('ni-grpIsStage')?document.getElementById('ni-grpIsStage').checked:false)
    :(document.getElementById('ni-isStage')?document.getElementById('ni-isStage').checked:false);
  var maxTeam=parseInt(document.getElementById('ni-maxTeam').value)||0;
  var inclIndiv=document.getElementById('ni-inclIndiv')?document.getElementById('ni-inclIndiv').checked:true;
  var countsToLimit=document.getElementById('ni-countsToLimit')?document.getElementById('ni-countsToLimit').checked:true;
  // Remember for next time
  window._lastItemSection=section; window._lastItemType=type; window._lastItemStage=isStage;
  var items=DB.items();
  var cfg=DB.config();
  var schedEnabled=cfg.scheduleEnabled!==false;
  var code=document.getElementById('ni-code').value.trim()||String(items.length+1).padStart(3,'0');
  // ── Duplicate item code check ──
  if(code){
    var dupCode=items.find(function(i){return (i.code||'').toUpperCase()===(code||'').toUpperCase();});
    if(dupCode) return toast('Item code "'+code+'" already used by "'+dupCode.name+'"','error');
  }
  name=applyTextCase(name);
  items.push({id:Date.now(),name:name,section:section,
    type:type,isStage:isStage,code:code,
    stageNo:schedEnabled?(parseInt(document.getElementById('ni-stageNo').value)||0):0,
    time:schedEnabled?(document.getElementById('ni-time').value):'',maxTeam:maxTeam,
    inclIndiv:inclIndiv,countsToLimit:countsToLimit,declared:false});
  DB.saveItems(items); _closeModalClean(); toast('Item added!'); render('items');
}

function updateItem(itemId){
  var type=document.getElementById('ni-type').value;
  var isStage=type==='group'
    ?(document.getElementById('ni-grpIsStage')?document.getElementById('ni-grpIsStage').checked:false)
    :(document.getElementById('ni-isStage')?document.getElementById('ni-isStage').checked:false);
  var maxTeam=parseInt(document.getElementById('ni-maxTeam').value)||0;
  var items=DB.items();
  var cfg=DB.config();
  var schedEnabled=cfg.scheduleEnabled!==false;
  var idx=items.findIndex(function(x){return x.id===itemId;});
  if(idx<0) return toast('Item not found','error');
  const oldItem=items[idx];
  const newName=applyTextCase(document.getElementById('ni-name').value.trim());
  const newCode=document.getElementById('ni-code').value.trim();
  // ── Duplicate item code check ──
  if(newCode){
    var dupCode=items.find(function(i){return i.id!==itemId&&(i.code||'').toUpperCase()===(newCode||'').toUpperCase();});
    if(dupCode) return toast('Item code "'+newCode+'" already used by "'+dupCode.name+'"','error');
  }
  items[idx]=Object.assign({},items[idx],{
    name:newName,
    section:document.getElementById('ni-section').value,
    type:type, isStage:isStage,
    code:newCode,
    stageNo:schedEnabled?(parseInt(document.getElementById('ni-stageNo').value)||0):0,
    time:schedEnabled?(document.getElementById('ni-time').value):'',
    maxTeam:maxTeam,
    inclIndiv:document.getElementById('ni-inclIndiv')?document.getElementById('ni-inclIndiv').checked:true,
    countsToLimit:document.getElementById('ni-countsToLimit')?document.getElementById('ni-countsToLimit').checked:true
  });
  DB.saveItems(items);
  // Cascade item name change to groups
  if(oldItem&&newName&&oldItem.name!==newName){
    var groups=DB.groups().map(function(g){return g.itemId===itemId?Object.assign({},g,{itemName:newName}):g;});
    DB.saveGroups(groups);
  }
  _closeModalClean(); toast('Item updated!'); renderKeepScroll('items');
}

// ── Generic UI-based searchable dropdown (used by Bulk Add modals) ──
function _sdSearch(qId,resId,hiddenId,clearId,list,selectFn){
  var res=document.getElementById(resId); if(!res) return;
  var q=(document.getElementById(qId).value||'').toLowerCase().trim();
  var cb=document.getElementById(clearId); if(cb) cb.style.display=q?'':'none';
  var filtered=q?list.filter(function(s){return s.toLowerCase().indexOf(q)>=0;}):list;
  if(!filtered.length){
    res.innerHTML='<div style="padding:10px 14px;font-size:.82rem;color:var(--text3)">No results found</div>';
    res.style.display='block'; return;
  }
  var cur=document.getElementById(hiddenId).value;
  res.innerHTML=filtered.map(function(s){
    var esc=String(s).replace(/"/g,'&quot;');
    return '<div data-val="'+esc+'" onmousedown="'+selectFn+'(this)" style="padding:9px 14px;cursor:pointer;font-size:.83rem;border-bottom:1px solid var(--border);'
      +(s===cur?'background:var(--accent)18;font-weight:700;color:var(--accent)':'')+'">'+s+'</div>';
  }).join('');
  res.style.display='block';
}
function _sdSelectVal(resId,qId,hiddenId,clearId,val){
  var q=document.getElementById(qId), hid=document.getElementById(hiddenId);
  if(q) q.value=val; if(hid) hid.value=val;
  var res=document.getElementById(resId); if(res) res.style.display='none';
  // Defer hiding the clear button itself: if we hide it synchronously while it's
  // still mid-click (this fires from the clear button's own onclick), the browser
  // can retarget the click event to whatever's now underneath — which can be the
  // modal overlay, unintentionally triggering its "click outside to close" handler.
  setTimeout(function(){
    var cb=document.getElementById(clearId); if(cb) cb.style.display=val?'':'none';
  },0);
}
function _sdBlur(qId,resId,hiddenId,list){
  setTimeout(function(){
    var res=document.getElementById(resId); if(res) res.style.display='none';
    var q=document.getElementById(qId), hid=document.getElementById(hiddenId);
    if(q&&hid&&q.value!==hid.value){
      var match=list.find(function(s){return s.toLowerCase()===q.value.toLowerCase();});
      if(match){hid.value=match;q.value=match;} else {q.value=hid.value;}
    }
  },200);
}
function _sdFieldHTML(prefix,label,placeholder,value){
  var qId=prefix+'_q', resId=prefix+'_res', hiddenId=prefix+'_hid', clearId=prefix+'_clear';
  return '<div class="form-group"><label class="form-label">'+label+'</label>'
    +'<div style="position:relative">'
    +'<input class="form-input" id="'+qId+'" style="margin-bottom:0;padding-right:36px" autocomplete="off"'
    +' placeholder="'+placeholder+'" value="'+(value||'')+'"'
    +' oninput="'+prefix+'_search(this.value)" onfocus="'+prefix+'_search(this.value)" onblur="'+prefix+'_blur()">'
    +'<button type="button" id="'+clearId+'" onclick="'+prefix+'_clear()" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text3);font-size:1.1rem;cursor:pointer;padding:4px;display:'+(value?'':'none')+'"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>'
    +'<div id="'+resId+'" style="display:none;position:absolute;z-index:1200;left:0;right:0;top:100%;margin-top:3px;background:var(--card);border:1px solid var(--accent)44;border-radius:10px;max-height:180px;overflow-y:auto;box-shadow:0 6px 20px rgba(0,0,0,.4)"></div>'
    +'</div><input type="hidden" id="'+hiddenId+'" value="'+(value||'')+'"></div>';
}
// Bulk Add Participants — Section dropdown
function baPSec_search(q){ _sdSearch('baPSec_q','baPSec_res','baPSec_hid','baPSec_clear',DB.sections().filter(function(s){return !isOpenSection(s);}),'baPSec_select'); }
function baPSec_blur(){ _sdBlur('baPSec_q','baPSec_res','baPSec_hid',DB.sections().filter(function(s){return !isOpenSection(s);})); }
function baPSec_select(el){ _sdSelectVal('baPSec_res','baPSec_q','baPSec_hid','baPSec_clear',el.getAttribute('data-val')); }
function baPSec_clear(){ _sdSelectVal('baPSec_res','baPSec_q','baPSec_hid','baPSec_clear',''); }
// Bulk Add Participants — Team dropdown
function baPTeam_search(q){ _sdSearch('baPTeam_q','baPTeam_res','baPTeam_hid','baPTeam_clear',DB.teams().map(function(t){return t.name;}),'baPTeam_select'); }
function baPTeam_blur(){ _sdBlur('baPTeam_q','baPTeam_res','baPTeam_hid',DB.teams().map(function(t){return t.name;})); }
function baPTeam_select(el){ _sdSelectVal('baPTeam_res','baPTeam_q','baPTeam_hid','baPTeam_clear',el.getAttribute('data-val')); }
function baPTeam_clear(){ _sdSelectVal('baPTeam_res','baPTeam_q','baPTeam_hid','baPTeam_clear',''); }
// Bulk Add Items — Section dropdown
function baISec_search(q){ _sdSearch('baISec_q','baISec_res','baISec_hid','baISec_clear',DB.sections(),'baISec_select'); }
function baISec_blur(){ _sdBlur('baISec_q','baISec_res','baISec_hid',DB.sections()); }
function baISec_select(el){ _sdSelectVal('baISec_res','baISec_q','baISec_hid','baISec_clear',el.getAttribute('data-val')); baiUpdateOpenRulesVisibility(); }
function baISec_clear(){ _sdSelectVal('baISec_res','baISec_q','baISec_hid','baISec_clear',''); baiUpdateOpenRulesVisibility(); }
function baiUpdateOpenRulesVisibility(){
  var hid=document.getElementById('baISec_hid');
  var wrap=document.getElementById('ba-i-openrules-wrap');
  if(wrap) wrap.style.display=(hid&&isOpenSection(hid.value))?'block':'none';
}
// Bulk Add Items — Type toggle
function baiTypeSelect(type){
  var hid=document.getElementById('ba-i-type'); if(hid) hid.value=type;
  var ind=document.getElementById('ba-i-type-ind'), grp=document.getElementById('ba-i-type-grp');
  if(ind) ind.classList.toggle('active', type!=='group');
  if(grp) grp.classList.toggle('active', type==='group');
  var lbl=document.getElementById('ba-i-stage-lbl');
  if(lbl) lbl.textContent = type==='group' ? 'On-Stage Group Event' : 'On-Stage Event';
}

// ============================================================
// BULK ADD ITEMS
// ============================================================
function showBulkAddItems(){
  var sections=DB.sections();
  if(!sections.length) return toast('Add a Section first','error');
  showModal('<div class="modal-handle"></div>'+
    '<button class="modal-close-btn" onclick="closeModal()">&times;</button>'+
    '<div class="modal-title">Bulk Add Items</div>'+
    '<div style="font-size:.78rem;color:var(--text3);margin-bottom:12px">Choose Section &amp; Type once, then paste or type one item name per line. Item codes are generated automatically.</div>'+
    _sdFieldHTML('baISec','Section','Type to search section...','')+
    '<div class="form-group"><label class="form-label">Type</label>'+
    '<div class="tabs" style="margin-bottom:0">'+
    '<div class="tab active" id="ba-i-type-ind" onclick="baiTypeSelect(\'individual\')">Individual</div>'+
    '<div class="tab" id="ba-i-type-grp" onclick="baiTypeSelect(\'group\')">Group</div>'+
    '</div><input type="hidden" id="ba-i-type" value="individual"></div>'+
    '<label style="display:flex;align-items:center;gap:10px;background:var(--bg3);border:1px solid var(--border);border-radius:10px;padding:12px 14px;cursor:pointer;margin-bottom:14px;margin-top:14px">'+
    '<input type="checkbox" id="ba-i-stage" style="width:18px;height:18px;accent-color:var(--accent)">'+
    '<div><div id="ba-i-stage-lbl" style="font-size:.88rem;font-weight:700">On-Stage Event</div>'+
    '<div style="font-size:.72rem;color:var(--text3)">Applies to every item in this batch</div></div></label>'+
    '<div class="form-group"><label class="form-label">Max Participants per Team <span style="font-size:.72rem;color:var(--text3)">(0 = unlimited)</span></label>'+
    '<input class="form-input" id="ba-i-maxTeam" type="number" min="0" value="2" placeholder="2"></div>'+
    '<div id="ba-i-openrules-wrap" style="display:none">'+
    '<div style="font-size:.7rem;color:var(--blue);font-weight:700;margin:2px 0 8px">OPEN SECTION BATCH &mdash; extra rules</div>'+
    '<label style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--bg3);border:1px solid var(--border);border-radius:10px;padding:12px 14px;cursor:pointer;margin-bottom:10px">'+
    '<div><div style="font-size:.88rem;font-weight:700">Include in Individual Championship</div>'+
    '<div style="font-size:.72rem;color:var(--text3)">Applies to every item in this batch</div></div>'+
    '<span class="toggle-switch"><input type="checkbox" id="ba-i-inclIndiv" checked><span class="toggle-slider"></span></span>'+
    '</label>'+
    '<label style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--bg3);border:1px solid var(--border);border-radius:10px;padding:12px 14px;cursor:pointer;margin-bottom:14px">'+
    '<div><div style="font-size:.88rem;font-weight:700">Counts Toward Max Item Limit</div>'+
    '<div style="font-size:.72rem;color:var(--text3)">Applies to every item in this batch</div></div>'+
    '<span class="toggle-switch"><input type="checkbox" id="ba-i-countsToLimit" checked><span class="toggle-slider"></span></span>'+
    '</label>'+
    '</div>'+
    '<div class="form-group"><label class="form-label">Item Names <span style="font-size:.72rem;color:var(--text3)">(one per line)</span></label>'+
    '<textarea class="form-input" id="ba-i-names" rows="8" style="resize:vertical;font-family:inherit" placeholder="e.g.\nElocution - Malayalam\nGroup Song\nQuiz"></textarea></div>'+
    '<div id="ba-i-preview-wrap"></div>'+
    '<button class="btn btn-primary mt-10" id="ba-i-preview-btn" onclick="previewBulkItems()">Preview</button>'+
    '<button class="btn btn-secondary mt-6" onclick="closeModal()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg> Close</button>'
  );
}
function _parseBulkLines(raw){
  return (raw||'').split('\n')
    .map(function(l){ return l.replace(/^\s*\d+[\.\)]\s*/,'').replace(/^\s*[-*]\s*/,'').trim(); })
    .filter(function(l){ return l.length>0; });
}
function previewBulkItems(){
  var section=document.getElementById('baISec_hid').value;
  var type=document.getElementById('ba-i-type').value;
  var isStage=document.getElementById('ba-i-stage').checked;
  var maxTeam=parseInt(document.getElementById('ba-i-maxTeam').value)||0;
  var inclIndiv=document.getElementById('ba-i-inclIndiv').checked;
  var countsToLimit=document.getElementById('ba-i-countsToLimit').checked;
  var names=_parseBulkLines(document.getElementById('ba-i-names').value);
  if(!section) return toast('Select a Section first','error');
  if(!names.length) return toast('Enter at least one item name','error');
  var items=DB.items();
  // Find next numeric code, skipping any codes already used (case-insensitive)
  var usedCodes=items.map(function(i){return (i.code||'').toUpperCase();});
  var nextNum=items.length+1;
  function genCode(){
    var c=String(nextNum).padStart(3,'0');
    while(usedCodes.includes(c)){ nextNum++; c=String(nextNum).padStart(3,'0'); }
    usedCodes.push(c); nextNum++;
    return c;
  }
  var seenInBatch={};
  var rows=names.map(function(name){
    var finalName=applyTextCase(name);
    var key=finalName.toLowerCase();
    var dupExisting=items.some(function(i){return i.section===section && (i.name||'').toLowerCase()===key;});
    var dupBatch=!!seenInBatch[key];
    seenInBatch[key]=true;
    return {name:finalName, code:genCode(), section:section, type:type, isStage:isStage, maxTeam:maxTeam, inclIndiv:inclIndiv, countsToLimit:countsToLimit, flagged:(dupExisting||dupBatch)};
  });
  window._bulkItemRows=rows;
  var flaggedCount=rows.filter(function(r){return r.flagged;}).length;
  var rowsHtml=rows.map(function(r){
    return '<div class="list-item" style="padding:8px 12px'+(r.flagged?';background:rgba(240,165,0,.08)':'')+'">'
      +'<div class="list-avatar" style="background:var(--purple)22;color:var(--purple);font-size:.7rem;font-weight:800">'+r.code+'</div>'
      +'<div class="list-info"><div class="list-title" style="font-size:.85rem">'+r.name+'</div>'
      +(r.flagged?'<div class="list-sub" style="color:var(--accent)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg> Similar name already exists in this Section</div>':'')
      +'</div></div>';
  }).join('');
  var confirmHtml='<div style="border-top:1px solid var(--border);margin-top:10px;padding-top:10px">'
    +'<div style="font-size:.8rem;font-weight:700;margin-bottom:8px">Preview &mdash; '+rows.length+' item(s)</div>'
    +rowsHtml
    +(flaggedCount?('<label style="display:flex;align-items:center;gap:8px;margin-top:10px;font-size:.8rem;cursor:pointer"><input type="checkbox" id="ba-i-confirm-dup" style="width:16px;height:16px;accent-color:var(--accent)"> I\'ve reviewed the '+flaggedCount+' flagged duplicate(s) above and want to add them anyway</label>'):'')
    +'<button class="btn btn-primary mt-10" onclick="commitBulkItems()">Add All ('+rows.length+')</button>'
    +'</div>';
  document.getElementById('ba-i-preview-wrap').innerHTML=confirmHtml;
  document.getElementById('ba-i-preview-btn').style.display='none';
}
function commitBulkItems(){
  var rows=window._bulkItemRows||[];
  if(!rows.length) return;
  var hasFlagged=rows.some(function(r){return r.flagged;});
  if(hasFlagged){
    var cb=document.getElementById('ba-i-confirm-dup');
    if(cb && !cb.checked) return toast('Please confirm the flagged duplicates first','error');
  }
  var items=DB.items();
  var cfg=DB.config();
  var schedEnabled=cfg.scheduleEnabled!==false;
  rows.forEach(function(r){
    items.push({id:Date.now()+Math.floor(Math.random()*1000),name:r.name,section:r.section,
      type:r.type,isStage:r.isStage,code:r.code,
      stageNo:schedEnabled?1:0,time:'',maxTeam:r.maxTeam,
      inclIndiv:r.inclIndiv,countsToLimit:r.countsToLimit,declared:false});
  });
  DB.saveItems(items);
  window._bulkItemRows=null;
  _closeModalClean(); toast(rows.length+' items added!'); render('items');
}
function quickAddItem(name){
  const sections=DB.sections(), items=DB.items();
  items.push({id:Date.now(),name,section:sections[0]||'General',type:'individual',maxParticipants:1,code:String(items.length+1).padStart(3,'0'),stage:1,time:'',declared:false});
  DB.saveItems(items); toast(name+' added!'); render('items');
}
function deleteItem(itemId){
  var item=DB.items().find(function(x){return x.id===itemId;});
  var marks=DB.marks().filter(function(m){return m.itemId===itemId&&m.total>0;});
  var participants=DB.participants().filter(function(p){return (p.items||[]).includes(itemId);});
  var groups=DB.groups().filter(function(g){return g.itemId===itemId;});
  var details='';
  if(participants.length) details+='<div style="margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> <b>'+participants.length+'</b> participant registration'+(participants.length>1?'s':'')+'</div>';
  if(groups.length) details+='<div style="margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> <b>'+groups.length+'</b> group registration'+(groups.length>1?'s':'')+'</div>';
  if(marks.length) details+='<div style="margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7 2 14a3 3 0 0 0 6 0Z"/><path d="M19 7l-3 7a3 3 0 0 0 6 0Z"/></svg> <b>'+marks.length+'</b> mark record'+(marks.length>1?'s':'')+'</div>';
  showModal('<div style="text-align:center;padding:8px">'
    +'<div style="font-size:2.5rem;margin-bottom:10px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></div>'
    +'<div style="font-size:1rem;font-weight:800;margin-bottom:4px">Delete Item?</div>'
    +(item?'<div style="font-size:.88rem;color:var(--accent);font-weight:700;margin-bottom:12px">"'+item.name+'"</div>':'')
    +(details?'<div style="background:rgba(255,71,87,.08);border:1px solid rgba(255,71,87,.3);border-radius:10px;padding:12px;text-align:left;font-size:.8rem;color:var(--text2);margin-bottom:14px">'
      +'<div style="font-weight:700;color:var(--red);margin-bottom:8px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg> The following will also be deleted:</div>'
      +details+'</div>':
      '<div style="font-size:.82rem;color:var(--text3);margin-bottom:14px">This action cannot be undone.</div>')
    +'<div style="display:flex;gap:8px">'
    +'<button class="btn btn-danger" style="flex:1" onclick="confirmDeleteItem('+itemId+')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg> Delete</button>'
    +'<button class="btn btn-secondary" style="flex:1" onclick="closeModal()">Cancel</button>'
    +'</div></div>');
}
function confirmDeleteItem(itemId){
  var items=DB.items().filter(function(x){return x.id!==itemId;});
  var marks=DB.marks().filter(function(m){return m.itemId!==itemId;});
  var groups=DB.groups().filter(function(g){return g.itemId!==itemId;});
  // Remove itemId from participants' items arrays
  var participants=DB.participants().map(function(p){
    if(!(p.items||[]).includes(itemId)) return p;
    return Object.assign({},p,{items:(p.items||[]).filter(function(id){return id!==itemId;})});
  });
  DB.saveItems(items); DB.saveMarks(marks); DB.saveGroups(groups); DB.saveParticipants(participants);
  _closeModalClean(); toast('Deleted!'); renderKeepScroll('items');
}

function renderTeams(){
  const teams=DB.teams();
  const colors=['#f0a500','#00c896','#4a9eff','#ff4757','#9b59b6','#e74c3c','#27ae60','#2980b9'];
  return `
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
    <div style="font-size:.85rem;color:var(--text2)">${teams.length} teams</div>
    <button class="btn btn-primary btn-sm" onclick="showAddTeam()">+ Add Group</button>
  </div>
  <div style="position:relative;margin-bottom:14px">
  <input class="form-input" style="margin-bottom:0;padding-right:36px" placeholder="Search teams..." oninput="filterTeams(this.value)" id="teamSearch">
  <button id="team-clear-btn" onclick="document.getElementById('teamSearch').value='';filterTeams('')" style="display:none;position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text3);font-size:1.1rem;cursor:pointer;padding:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
  </div>
  <div id="teamsList">
  ${teams.length===0?'<div style="text-align:center;padding:30px;color:var(--text3)">No teams yet</div>':
    teams.map((t,i)=>{
      const col=colors[i%colors.length];
      const initials=(t.shortName||t.name||'?').replace(/[^A-Za-z0-9]/g,'').slice(0,2).toUpperCase()||'?';
      return `
    <div class="list-item">
      <div class="list-avatar" style="background:${col}22;color:${col};font-weight:900;font-size:.85rem;letter-spacing:-.5px">${initials}</div>
      <div class="list-info"><div class="list-title">${t.name}</div><div class="list-sub">${t.shortName||''} ${t.campus?'· '+t.campus:''}</div></div>
      <div class="list-actions">
        <button class="btn btn-secondary btn-sm btn-icon" onclick="showEditTeam(${i})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>️</button>
        <button class="btn btn-danger btn-sm btn-icon" onclick="deleteTeam(${i})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></button>
      </div>
    </div>`;}).join('')}
  </div>`;
}
function teamFormHTML(t){
  t=t||null;
  const tm=t||{};
  return `
  <div class="form-group"><label class="form-label">Full Name</label><input class="form-input" id="nt-name" value="${tm.name||''}" placeholder="e.g. S.H.E.M.S Malabar"></div>
  <div class="form-row">
    <div class="form-group"><label class="form-label">Short Name</label><input class="form-input" id="nt-short" value="${tm.shortName||''}" placeholder="e.g. SHEMS"></div>
    <div class="form-group"><label class="form-label">Campus / Zone</label><input class="form-input" id="nt-campus" value="${tm.campus||''}" placeholder="e.g. Malabar"></div>
  </div>
  <div class="form-group team-only"><label class="form-label">Team Code</label><input class="form-input" id="nt-code" value="${tm.code||''}" placeholder="e.g. T01"></div>`;
}
function showAddTeam(){ showModal(`<div class="modal-handle"></div><div class="modal-title">Add Group</div>${teamFormHTML()}<button class="btn btn-primary" onclick="addTeam()">Add Group</button>`,
  { saveCallback: addTeam }
); }
function showEditTeam(i){ const t=DB.teams()[i];
showModal(`<div class="modal-handle"></div><div class="modal-title">Edit Team</div>${teamFormHTML(t)}<button class="btn btn-primary" onclick="updateTeam(${i})">Save Changes</button><button class="btn btn-secondary mt-10" onclick="closeModal()">Cancel</button>`,
  { saveCallback: function(){ updateTeam(i); } }
); }
function addTeam(){
  const name=v('nt-name').trim(); if(!name) return toast('Enter team name','error');
  const teams=DB.teams();
  teams.push({id:Date.now(),name,shortName:v('nt-short').trim(),campus:v('nt-campus').trim(),code:v('nt-code').trim()||'T'+String(teams.length+1).padStart(2,'0')});
  DB.saveTeams(teams); _closeModalClean(); toast('Team added!'); render('teams');
}
function updateTeam(i){
  const teams=DB.teams();
  const oldName=teams[i].name;
  const newName=v('nt-name').trim();
  teams[i]={...teams[i],name:newName,shortName:v('nt-short').trim(),campus:v('nt-campus').trim(),code:v('nt-code').trim()};
  DB.saveTeams(teams);
  // Cascade rename to participants and groups
  if(oldName&&newName&&oldName!==newName){
    var participants=DB.participants().map(function(p){return p.team===oldName?Object.assign({},p,{team:newName}):p;});
    var groups=DB.groups().map(function(g){return g.team===oldName?Object.assign({},g,{team:newName}):g;});
    DB.saveParticipants(participants); DB.saveGroups(groups);
  }
  _closeModalClean(); toast('Team updated!'); renderKeepScroll('teams');
}
function deleteTeam(i){
  var teams=DB.teams(), team=teams[i];
  var participants=DB.participants(), groups=DB.groups(), marks=DB.marks();
  var affParts=participants.filter(function(p){return p.team===team.name;});
  var affGroups=groups.filter(function(g){return g.team===team.name;});
  var affPartChests=affParts.map(function(p){return p.chestNo;});
  var affGrpChests=affGroups.map(function(g){return g.groupChestNo;});
  var allChests=affPartChests.concat(affGrpChests);
  var affMarks=marks.filter(function(m){return allChests.includes(m.chestNo);});
  var details='';
  if(affParts.length) details+='<div style="margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> <b>'+affParts.length+'</b> participant'+(affParts.length>1?'s':'')+(affParts.length<=3?' ('+affParts.map(function(p){return p.name;}).join(', ')+')':'')+'</div>';
  if(affGroups.length) details+='<div style="margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> <b>'+affGroups.length+'</b> group registration'+(affGroups.length>1?'s':'')+'</div>';
  if(affMarks.length) details+='<div style="margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7 2 14a3 3 0 0 0 6 0Z"/><path d="M19 7l-3 7a3 3 0 0 0 6 0Z"/></svg> <b>'+affMarks.length+'</b> mark record'+(affMarks.length>1?'s':'')+'</div>';
  showModal('<div style="text-align:center;padding:8px">'
    +'<div style="font-size:2.5rem;margin-bottom:10px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></div>'
    +'<div style="font-size:1rem;font-weight:800;margin-bottom:4px">Delete Team?</div>'
    +'<div style="font-size:.88rem;color:var(--accent);font-weight:700;margin-bottom:12px">"'+team.name+'"</div>'
    +(details?'<div style="background:rgba(255,71,87,.08);border:1px solid rgba(255,71,87,.3);border-radius:10px;padding:12px;text-align:left;font-size:.8rem;color:var(--text2);margin-bottom:14px">'
      +'<div style="font-weight:700;color:var(--red);margin-bottom:8px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg> The following will also be deleted:</div>'
      +details+'</div>':
      '<div style="font-size:.82rem;color:var(--text3);margin-bottom:14px">No linked data found.</div>')
    +'<div style="display:flex;gap:8px">'
    +'<button class="btn btn-danger" style="flex:1" onclick="confirmDeleteTeam('+i+')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg> Delete All</button>'
    +'<button class="btn btn-secondary" style="flex:1" onclick="closeModal()">Cancel</button>'
    +'</div></div>');
}
function confirmDeleteTeam(i){
  var teams=DB.teams(), team=teams[i];
  var participants=DB.participants(), groups=DB.groups(), marks=DB.marks();
  var affParts=participants.filter(function(p){return p.team===team.name;});
  var affGroups=groups.filter(function(g){return g.team===team.name;});
  var affChests=affParts.map(function(p){return p.chestNo;}).concat(affGroups.map(function(g){return g.groupChestNo;}));
  teams.splice(i,1);
  DB.saveTeams(teams);
  DB.saveParticipants(participants.filter(function(p){return p.team!==team.name;}));
  DB.saveGroups(groups.filter(function(g){return g.team!==team.name;}));
  DB.saveMarks(marks.filter(function(m){return !affChests.includes(m.chestNo);}));
  _closeModalClean(); toast('Team & all linked data deleted'); renderKeepScroll('teams');
}
function filterTeams(q){
  const cb=document.getElementById('team-clear-btn'); if(cb) cb.style.display=q?'':'none';
  const teams=DB.teams(), colors=['#f0a500','#00c896','#4a9eff','#ff4757','#9b59b6','#e74c3c','#27ae60','#2980b9'];
  const filtered=teams.filter(t=>t.name.toLowerCase().includes(q.toLowerCase())||(t.shortName||'').toLowerCase().includes(q.toLowerCase()));
  document.getElementById('teamsList').innerHTML=filtered.map((t,i)=>{
    const col=colors[teams.indexOf(t)%colors.length];
    const initials=(t.shortName||t.name||'?').replace(/[^A-Za-z0-9]/g,'').slice(0,2).toUpperCase()||'?';
    return `
    <div class="list-item">
      <div class="list-avatar" style="background:${col}22;color:${col};font-weight:900;font-size:.85rem;letter-spacing:-.5px">${initials}</div>
      <div class="list-info"><div class="list-title">${t.name}</div><div class="list-sub">${t.shortName||''}</div></div>
      <div class="list-actions">
        <button class="btn btn-secondary btn-sm btn-icon" onclick="showEditTeam(${teams.indexOf(t)})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>️</button>
        <button class="btn btn-danger btn-sm btn-icon" onclick="deleteTeam(${teams.indexOf(t)})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></button>
      </div>
    </div>`;}).join('')||'<div style="color:var(--text3);text-align:center;padding:20px">No results</div>';
}

// =============================================
// PARTICIPANTS
// =============================================
// =============================================
// GROUP REGISTRATION
// =============================================
function groupFormHTML(grp){
  grp=grp||{};
  var isEdit=!!(grp&&grp.id);
  var teams=DB.teams(),sections=DB.sections(),items=DB.items(),participants=DB.participants(),groups=DB.groups();
  // Only sections that contain at least one group item
  var sectionsWithGroups=sections.filter(function(s){return items.some(function(i){return i.type==='group'&&i.section===s;});});
  // For edit: use group's own section; for add: use first section that has group items
    // For add mode: use last used section/team if they are still valid
  var defaultSec = (window._lastGrpSection && sectionsWithGroups.includes(window._lastGrpSection))
    ? window._lastGrpSection
    : (sectionsWithGroups[0] || '');
  var defaultTeam = (window._lastGrpTeam && teams.some(function(t){ return t.name === window._lastGrpTeam; }))
    ? window._lastGrpTeam
    : (teams[0] && teams[0].name || '');
  var selSec = isEdit ? grp.section : defaultSec;
  var selTeam = isEdit ? grp.team : (isIndiv()?'':defaultTeam);
  // Items: group items in selected section, plus any Open/Cross-Section group items
  var groupItems=items.filter(function(i){return i.type==='group'&&(i.section===selSec||isOpenSection(i.section));});
  var allChests=groups.map(function(g){return parseInt(g.groupChestNo)||0;});
    // All chest numbers from both participants and groups
  var allParticipantChests = participants.map(function(p){ return parseInt(p.chestNo)||0; });
  var allGroupChests = groups.map(function(g){ return parseInt(g.groupChestNo)||0; });
  var allChests = allParticipantChests.concat(allGroupChests);
  var nextChest = 501;
  while (allChests.includes(nextChest)) {
    nextChest++;
  }
  // Section dropdown: only sections that have group items
  var sectOpts=sectionsWithGroups.map(function(s){return '<option'+(s===selSec?' selected':'')+'>'+s+'</option>';}).join('');
  var teamOpts=teams.map(function(t){return '<option value="'+t.name+'"'+(t.name===selTeam?' selected':'')+'>'+t.name+'</option>';}).join('');
  // Participants filtered by TEAM only on initial load
  var teamParts=selTeam?participants.filter(function(p){return p.team===selTeam;}):participants;
  var capOpts='<option value="">-- Select Captain --</option>'
    +teamParts.map(function(p){var sel=grp.members&&grp.members[0]&&grp.members[0].chestNo===p.chestNo;return '<option value="'+p.chestNo+'"'+(sel?' selected':'')+'>'+p.name+' (#'+p.chestNo+')</option>';}).join('');
  var mem2Val=grp.members&&grp.members[1]?grp.members[1].chestNo:'';
  var mem2DisplayVal=mem2Val?(teamParts.find(function(p){return p.chestNo===grp.members[1].chestNo;})||{name:grp.members[1].name||''}).name+' (#'+grp.members[1].chestNo+')':'';
  // Build item checkboxes (multiple allowed)
  var selectedItemIds=grp.itemIds||(grp.itemId?[grp.itemId]:[]);
  var itemCheckboxes=groupItems.length
    ?groupItems.map(function(i){
        var badge=i.isStage
          ?'<span style="font-size:.65rem;padding:2px 7px;border-radius:8px;background:rgba(240,165,0,.15);color:var(--accent);font-weight:700">On-Stage</span>'
          :'<span style="font-size:.65rem;padding:2px 7px;border-radius:8px;background:rgba(0,200,150,.15);color:var(--green);font-weight:700">Off-Stage</span>';
        return '<label style="display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--border);cursor:pointer">'
          +'<input type="checkbox" class="grp-item-cb" value="'+i.id+'"'+(selectedItemIds.includes(i.id)?' checked':'')
          +' style="width:16px;height:16px;accent-color:var(--accent)">'
          +'<span style="flex:1;font-size:.83rem">'+i.name+'</span>'+badge+'</label>';
      }).join('')
    :'<div style="color:var(--text3);font-size:.8rem;padding:10px">No group items for this section</div>';
  return '<div class="form-group"><label class="form-label">Section <span style="font-size:.7rem;color:var(--text3)">(filters items)</span></label>'
    +'<div style="position:relative">'
    +'<input class="form-input" id="grp-section-q" style="margin-bottom:0;padding-right:36px" autocomplete="off"'
    +' placeholder="Type to search section..." value="'+selSec+'"'
    +' oninput="gfSecSearch(this.value)" onfocus="gfSecSearch(this.value)" onblur="gfSecBlur()">'
    +'<button type="button" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text3);font-size:1.1rem;cursor:pointer;padding:4px;display:'+(selSec?'':'none')+'" id="grp-sec-clear" onclick="document.getElementById(\'grp-section-q\').value=\'\';document.getElementById(\'grp-section\').value=\'\';this.style.display=\'none\';gfSectionChange()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>'
    +'<div id="grp-sec-res" style="display:none;position:absolute;z-index:1200;left:0;right:0;top:100%;margin-top:3px;background:var(--card);border:1px solid var(--accent)44;border-radius:10px;max-height:180px;overflow-y:auto;box-shadow:0 6px 20px rgba(0,0,0,.4)"></div>'
    +'</div>'
    +'<input type="hidden" id="grp-section" value="'+selSec+'"></div>'
    +'<div class="form-group team-only"><label class="form-label">Team <span style="font-size:.7rem;color:var(--text3)">(filters participants)</span></label>'
    +'<div style="position:relative">'
    +'<input class="form-input" id="grp-team-q" style="margin-bottom:0;padding-right:36px" autocomplete="off"'
    +' placeholder="Type to search team..." value="'+selTeam+'"'
    +' oninput="gfTeamSearch(this.value)" onfocus="gfTeamSearch(this.value)" onblur="gfTeamBlurInput()">'
    +'<button type="button" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text3);font-size:1.1rem;cursor:pointer;padding:4px;display:'+(selTeam?'':'none')+'" id="grp-team-clear" onclick="document.getElementById(\'grp-team-q\').value=\'\';document.getElementById(\'grp-team\').value=\'\';this.style.display=\'none\';gfTeamChange()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>'
    +'<div id="grp-team-res" style="display:none;position:absolute;z-index:1200;left:0;right:0;top:100%;margin-top:3px;background:var(--card);border:1px solid var(--accent)44;border-radius:10px;max-height:180px;overflow-y:auto;box-shadow:0 6px 20px rgba(0,0,0,.4)"></div>'
    +'</div>'
    +'<input type="hidden" id="grp-team" value="'+selTeam+'"></div>'
    +'<div class="form-group"><label class="form-label">Item</label>'
    +'<div id="grp-items-list" style="max-height:200px;overflow-y:auto;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;padding:6px 12px">'
    +itemCheckboxes+'</div></div>'
    +'<div style="background:var(--bg3);border-radius:10px;padding:12px;margin-top:4px">'
    +'<div class="form-group" style="margin-bottom:10px"><label class="form-label">Group Chest No.</label>'
    +'<input class="form-input" id="grp-chest" type="number" value="'+(grp.groupChestNo||nextChest)+'"></div>'
    +'<div class="form-group"><label class="form-label"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M5 4H3v2a4 4 0 0 0 4 4"/><path d="M19 4h2v2a4 4 0 0 1-4 4"/></svg> Captain</label>'
    +'<div style="position:relative">'
    +'<input class="form-input" id="grp-captain-q" style="margin-bottom:0"'
    +' placeholder="Type name or chest no..."'
    +' value="'+(grp.members&&grp.members[0]&&grp.members[0].chestNo ? (teamParts.find(function(p){return p.chestNo===grp.members[0].chestNo;})||{name:grp.members[0].name||''}).name+' (#'+grp.members[0].chestNo+')':'')+'"'
    +' oninput="gfCapSearch(this.value)" onfocus="gfCapSearch(this.value)" onblur="gfCapBlur()">'
    +'<div id="grp-cap-res" style="display:none;position:absolute;z-index:1200;left:0;right:0;bottom:100%;margin-bottom:4px;background:var(--card);border:1px solid var(--accent)44;border-radius:10px;max-height:200px;overflow-y:auto;box-shadow:0 -4px 24px rgba(0,0,0,.55)"></div>'
    +'</div>'
    +'<input type="hidden" id="grp-captain" value="'+(grp.members&&grp.members[0]?grp.members[0].chestNo:'')+'">'
    +'</div>'
    +'<div class="form-group"><label class="form-label">Member 2 <span style="font-size:.7rem;color:var(--text3)">(optional)</span></label>'
    +'<div style="position:relative">'
    +'<input class="form-input" id="grp-mem2-q" style="margin-bottom:0" autocomplete="off"'
    +' placeholder="Type name or chest no..."'
    +' value="'+mem2DisplayVal+'"'
    +' oninput="gfMem2Search(this.value)" onfocus="gfMem2Search(this.value)" onblur="gfMem2Blur()">'
    +'<div id="grp-mem2-res" style="display:none;position:absolute;z-index:1200;left:0;right:0;bottom:100%;margin-bottom:4px;background:var(--card);border:1px solid var(--accent)44;border-radius:10px;max-height:200px;overflow-y:auto;box-shadow:0 -4px 24px rgba(0,0,0,.55)"></div>'
    +'</div>'
    +'<input type="hidden" id="grp-mem2" value="'+mem2Val+'"></div>'
    +'<div class="form-group"><label class="form-label">Group Name</label>'
    +'<input class="form-input" id="grp-name" value="'+(grp.name||'')+'" placeholder="Auto: Captain &amp; Party" oninput="window._grpNameManual=true"></div>'
    +'</div>';
}

function gfSectionChange(){
  var sec=document.getElementById('grp-section').value;
  var items=DB.items().filter(function(i){return i.type==='group'&&(i.section===sec||isOpenSection(i.section));});
  var el=document.getElementById('grp-items-list');
  if(el){
    el.innerHTML=items.length
      ?items.map(function(i){
          var badge=i.isStage
            ?'<span style="font-size:.65rem;padding:2px 7px;border-radius:8px;background:rgba(240,165,0,.15);color:var(--accent);font-weight:700">On-Stage</span>'
            :'<span style="font-size:.65rem;padding:2px 7px;border-radius:8px;background:rgba(0,200,150,.15);color:var(--green);font-weight:700">Off-Stage</span>';
          return '<label style="display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--border);cursor:pointer">'
            +'<input type="checkbox" class="grp-item-cb" value="'+i.id+'"'
            +' style="width:16px;height:16px;accent-color:var(--accent)">'
            +'<span style="flex:1;font-size:.83rem">'+i.name+'</span>'+badge+'</label>';
        }).join('')
      :'<div style="color:var(--text3);font-size:.8rem;padding:10px">No group items for this section</div>';
  }
  gfUpdateCaptainList();
}
// ── Group form searchable section ─────────────────────────────────
function gfSecSearch(q){
  var sects=DB.sections().filter(function(s){return DB.items().some(function(i){return i.type==='group'&&i.section===s;});});
  var res=document.getElementById('grp-sec-res'); if(!res) return;
  var cb=document.getElementById('grp-sec-clear'); if(cb) cb.style.display=q?'':'none';
  var fq=(q||'').toLowerCase().trim();
  var filtered=fq?sects.filter(function(s){return s.toLowerCase().indexOf(fq)>=0;}):sects;
  if(!filtered.length){res.innerHTML='<div style="padding:10px 14px;font-size:.82rem;color:var(--text3)">No sections found</div>';res.style.display='block';return;}
  var cur=document.getElementById('grp-section').value;
  res.innerHTML=filtered.map(function(s){return '<div data-val="'+s+'" onmousedown="gfSecSelect(this)" style="padding:9px 14px;cursor:pointer;font-size:.83rem;border-bottom:1px solid var(--border);'+(s===cur?'background:var(--accent)18;font-weight:700;color:var(--accent)':'')+'">'+s+'</div>';}).join('');
  res.style.display='block';
}
function gfSecBlur(){
  setTimeout(function(){
    var res=document.getElementById('grp-sec-res'); if(res) res.style.display='none';
    var q=document.getElementById('grp-section-q'), hid=document.getElementById('grp-section');
    if(q&&hid&&q.value!==hid.value){
      var sects=DB.sections();
      var match=sects.find(function(s){return s.toLowerCase()===q.value.toLowerCase();});
      if(match){hid.value=match;q.value=match;gfSectionChange();} else {q.value=hid.value;}
    }
    var cb=document.getElementById('grp-sec-clear'); if(cb) cb.style.display=(document.getElementById('grp-section-q')||{}).value?'':'none';
  },200);
}
function gfSecSelect(el){
  var val=el.getAttribute('data-val');
  var q=document.getElementById('grp-section-q'), hid=document.getElementById('grp-section');
  if(q) q.value=val; if(hid) hid.value=val;
  var res=document.getElementById('grp-sec-res'); if(res) res.style.display='none';
  var cb=document.getElementById('grp-sec-clear'); if(cb) cb.style.display=val?'':'none';
  gfSectionChange();
}
// ── Group form searchable team ────────────────────────────────────
function gfTeamSearch(q){
  var teams=DB.teams();
  var res=document.getElementById('grp-team-res'); if(!res) return;
  var cb=document.getElementById('grp-team-clear'); if(cb) cb.style.display=q?'':'none';
  var fq=(q||'').toLowerCase().trim();
  var filtered=fq?teams.filter(function(t){return t.name.toLowerCase().indexOf(fq)>=0;}):teams;
  if(!filtered.length){res.innerHTML='<div style="padding:10px 14px;font-size:.82rem;color:var(--text3)">No teams found</div>';res.style.display='block';return;}
  var cur=document.getElementById('grp-team').value;
  res.innerHTML=filtered.map(function(t){return '<div data-val="'+t.name+'" onmousedown="gfTeamSelectInput(this)" style="padding:9px 14px;cursor:pointer;font-size:.83rem;border-bottom:1px solid var(--border);'+(t.name===cur?'background:var(--accent)18;font-weight:700;color:var(--accent)':'')+'">'+t.name+'</div>';}).join('');
  res.style.display='block';
}
function gfTeamBlurInput(){
  setTimeout(function(){
    var res=document.getElementById('grp-team-res'); if(res) res.style.display='none';
    var q=document.getElementById('grp-team-q'), hid=document.getElementById('grp-team');
    if(q&&hid&&q.value!==hid.value){
      var match=DB.teams().find(function(t){return t.name.toLowerCase()===q.value.toLowerCase();});
      if(match){hid.value=match.name;q.value=match.name;gfTeamChange();} else {q.value=hid.value;}
    }
    var cb=document.getElementById('grp-team-clear'); if(cb) cb.style.display=(document.getElementById('grp-team-q')||{}).value?'':'none';
  },200);
}
function gfTeamSelectInput(el){
  var val=el.getAttribute('data-val');
  var q=document.getElementById('grp-team-q'), hid=document.getElementById('grp-team');
  if(q) q.value=val; if(hid) hid.value=val;
  var res=document.getElementById('grp-team-res'); if(res) res.style.display='none';
  var cb=document.getElementById('grp-team-clear'); if(cb) cb.style.display=val?'':'none';
  gfTeamChange();
}
function gfCapBlur(){
  // Delay so onmousedown on result fires before hiding
  setTimeout(function(){var r=document.getElementById('grp-cap-res');if(r)r.style.display='none';},200);
}
function gfCapSearch(q){
  var team=document.getElementById('grp-team')?document.getElementById('grp-team').value:'';
  var parts=team?DB.participants().filter(function(p){return p.team===team;}):DB.participants();
  var res=document.getElementById('grp-cap-res'); if(!res) return;
  q=(q||'').toLowerCase().trim();
  var filtered=q?parts.filter(function(p){return p.name.toLowerCase().indexOf(q)>=0||String(p.chestNo).indexOf(q)>=0;}):parts;
  if(!filtered.length){
    res.innerHTML='<div style="padding:10px 14px;font-size:.82rem;color:var(--text3)">No participants found</div>';
    res.style.display='block';
    // Scroll the input into view so dropdown (above it) is also visible
    var inp=document.getElementById('grp-captain-q');
    if(inp) inp.scrollIntoView({behavior:'smooth',block:'center'});
    return;
  }
  res.innerHTML=filtered.slice(0,12).map(function(p){
    // Use data-chest + hidden name span to avoid string-escaping issues in onclick
    return '<div data-chest="'+p.chestNo+'" style="padding:9px 14px;cursor:pointer;font-size:.83rem;border-bottom:1px solid var(--border)" onmousedown="gfCapSelectEl(this)">'
      +'<span class="cap-name" style="font-weight:700">'+p.name+'</span>'
            +' <span style="font-size:.72rem;color:var(--text3)">#'+p.chestNo+' &middot; '+p.section+'</span>'
      +'</div>';
  }).join('');
  res.style.display='block';
  // Scroll input into view — dropdown opens upward above the input, both visible
  var inp=document.getElementById('grp-captain-q');
  if(inp) inp.scrollIntoView({behavior:'smooth',block:'center'});
}
function gfCapSelectEl(el){
  var chestNo=el.getAttribute('data-chest');
  var nameEl=el.querySelector('.cap-name');
  var name=nameEl?nameEl.textContent:'';
  var q=document.getElementById('grp-captain-q');
  var h=document.getElementById('grp-captain');
  var r=document.getElementById('grp-cap-res');
  if(q) q.value=name+' (#'+chestNo+')';
  if(h) h.value=chestNo;
  if(r) r.style.display='none';
  gfUpdateName();
}
function gfTeamChange(){
  var selTeam=document.getElementById('grp-team').value;
  var participants=DB.participants();
  var teamParts=selTeam?participants.filter(function(p){return p.team===selTeam;}):participants;
  // Clear captain and mem2 when team changes
  var cq=document.getElementById('grp-captain-q'); if(cq) cq.value='';
  var ch=document.getElementById('grp-captain');   if(ch) ch.value='';
  var cr=document.getElementById('grp-cap-res');   if(cr) cr.style.display='none';
  var mq=document.getElementById('grp-mem2-q');    if(mq) mq.value='';
  var mh=document.getElementById('grp-mem2');      if(mh) mh.value='';
  var mr=document.getElementById('grp-mem2-res');  if(mr) mr.style.display='none';
  gfUpdateName();
}
function gfMem2Search(q){
  var team=document.getElementById('grp-team')?document.getElementById('grp-team').value:'';
  var parts=team?DB.participants().filter(function(p){return p.team===team;}):DB.participants();
  var res=document.getElementById('grp-mem2-res'); if(!res) return;
  var fq=(q||'').toLowerCase().trim();
  var filtered=fq?parts.filter(function(p){return p.name.toLowerCase().indexOf(fq)>=0||String(p.chestNo).indexOf(fq)>=0;}):parts;
  if(!filtered.length){
    res.innerHTML='<div style="padding:10px 14px;font-size:.82rem;color:var(--text3)">No participants found</div>';
    res.style.display='block'; return;
  }
  var cur=document.getElementById('grp-mem2').value;
  res.innerHTML=filtered.slice(0,12).map(function(p){
    return '<div data-chest="'+p.chestNo+'" style="padding:9px 14px;cursor:pointer;font-size:.83rem;border-bottom:1px solid var(--border);'+(String(p.chestNo)===String(cur)?'background:var(--accent)18;font-weight:700;color:var(--accent)':'')+'" onmousedown="gfMem2SelectEl(this)">'
      +'<span class="mem2-name" style="font-weight:700">'+p.name+'</span>'
      +' <span style="font-size:.72rem;color:var(--text3)">#'+p.chestNo+teamDot(p.team)+'</span>'
      +'</div>';
  }).join('');
  res.style.display='block';
}
function gfMem2Blur(){
  setTimeout(function(){var r=document.getElementById('grp-mem2-res');if(r)r.style.display='none';},200);
}
function gfMem2SelectEl(el){
  var chestNo=el.getAttribute('data-chest');
  var nameEl=el.querySelector('.mem2-name');
  var name=nameEl?nameEl.textContent:'';
  var q=document.getElementById('grp-mem2-q');
  var h=document.getElementById('grp-mem2');
  var r=document.getElementById('grp-mem2-res');
  if(q) q.value=name+' (#'+chestNo+')';
  if(h) h.value=chestNo;
  if(r) r.style.display='none';
}

function gfUpdateCaptainList(){
  // Captain and mem2 are now search inputs — just clear them when section/team changes
  var cq=document.getElementById('grp-captain-q'); if(cq) cq.value='';
  var ch=document.getElementById('grp-captain');   if(ch) ch.value='';
  var mq=document.getElementById('grp-mem2-q');    if(mq) mq.value='';
  var mh=document.getElementById('grp-mem2');      if(mh) mh.value='';
}
function gfUpdateName(){
  if(window._grpNameManual) return;
  var nameEl=document.getElementById('grp-name');
  if(!nameEl) return;
  var cq=document.getElementById('grp-captain-q');
  if(cq&&cq.value){
    var capName=cq.value.replace(/ \(#\d+\)$/,'').trim();
    if(capName) nameEl.value=capName+' & Party';
  }
}

function showAddGroup(){
  var items=DB.items().filter(function(i){return i.type==='group';});
  if(!items.length) return toast('No group items yet. Add group items first!','error');
  if(!DB.teams().length&&!isIndiv()) return toast('No teams yet. Add teams first!','error');
  showModal('<div class="modal-handle"></div>'+
  '<button class="modal-close-btn" onclick="closeModal()">&times;</button>'+
  '<div class="modal-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> Register Group</div>'
  +groupFormHTML()
  +'<button class="btn btn-primary mt-10" onclick="saveGroup(-1)">Register Group</button>'
  +'<button class="btn btn-secondary mt-6" onclick="closeModal()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg> Close</button>',
  { saveCallback: function(){ saveGroup(-1); } }
);
}

function showEditGroup(grpId){
  var groups=DB.groups();
  var idx=groups.findIndex(function(g){return g.id===grpId;});
  var grp=groups[idx];
  if(!grp) return toast('Group not found','error');
  showModal('<div class="modal-handle"></div>'+
  '<button class="modal-close-btn" onclick="closeModal()">&times;</button>'+
  '<div class="modal-title">Edit Group</div>'
  +groupFormHTML(grp)
  +'<button class="btn btn-primary mt-10" onclick="saveGroup('+grpId+')">Save Changes</button>'
  +'<button class="btn btn-danger mt-6" onclick="deleteGroup('+grpId+')">Delete</button>'
  +'<button class="btn btn-secondary mt-6" onclick="closeModal()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg> Close</button>',
  { saveCallback: function(){ saveGroup(grpId); } }
);
}

function saveGroup(grpId){
  var chest=document.getElementById('grp-chest').value.trim();
  if(!chest) return toast('Enter group chest number','error');
  var checkedCbs=document.querySelectorAll('input.grp-item-cb:checked');
  var itemIds=Array.from(checkedCbs).map(function(cb){return parseInt(cb.value);});
  if(!itemIds.length) return toast('Select at least one group item','error');
  var itemId=itemIds[0]; // primary item for backward compat
  var captainChest=document.getElementById('grp-captain').value;
  if(!captainChest) return toast('Select a captain','error');
  var participants=DB.participants();
  var captain=participants.find(function(p){return p.chestNo==captainChest;});
  if(!captain) return toast('Captain not found','error');
  // ── Duplicate group chest number check ──
  var isEdit=grpId!==-1&&grpId!==undefined&&grpId!==null;
  var allGroups=DB.groups();
  var dupGrp=allGroups.find(function(g){return g.groupChestNo==chest&&(!isEdit||g.id!==grpId);});
  if(dupGrp) return toast('Group chest #'+chest+' already used by "'+dupGrp.name+'"','error');
  var dupPart=participants.find(function(p){return p.chestNo==chest;});
  if(dupPart) return toast('Chest #'+chest+' already used by participant "'+dupPart.name+'"','error');
  var members=[{chestNo:parseInt(captainChest),name:captain.name}];
  var mem2El=document.getElementById('grp-mem2');
  if(mem2El&&mem2El.value){
    var mem2=participants.find(function(p){return p.chestNo==mem2El.value;});
    if(mem2) members.push({chestNo:parseInt(mem2El.value),name:mem2.name});
  }
  var customName=document.getElementById('grp-name').value.trim();
  var finalName=applyTextCase(customName||(captain.name+' & Party'));
  var item=DB.items().find(function(i){return i.id===itemId;});
  // isOnStage is derived from the item definition (set in Add Item), not from group registration
  var isOnStage=item?!!item.isStage:false;
  var groups=DB.groups();
  var existingIdx=isEdit?groups.findIndex(function(g){return g.id===grpId;}):-1;
  var recSec=document.getElementById('grp-section').value;
  var recTeam=document.getElementById('grp-team').value;
  // Remember last used section/team for next add
  if(existingIdx<0){ window._lastGrpSection=recSec; window._lastGrpTeam=recTeam; }
  var rec={
    id:existingIdx>=0?grpId:Date.now(),
    groupChestNo:parseInt(chest),
    name:finalName,
    section:recSec,
    team:recTeam,
    itemId:itemId, itemIds:itemIds, itemName:item?item.name:'',
    captainChestNo:parseInt(captainChest),
    members:members,
    isOnStage:isOnStage
  };
  if(existingIdx>=0) groups[existingIdx]=rec; else groups.push(rec);
  DB.saveGroups(groups);
  window._grpNameManual=false;
  window._lastPartTab='groups';
  _closeModalClean();
  toast(existingIdx>=0?'Group updated!':'Group registered!');
  if(window._aiiGroupReturnItemId){
    var retItemId=window._aiiGroupReturnItemId;
    window._aiiGroupReturnItemId=null;
    _aiiReopenForItem(retItemId);
  } else {
    renderKeepScroll('participants',{tab:'groups'});
  }
}

function deleteGroup(grpId){
  var grp=DB.groups().find(function(g){return g.id===grpId;});
  var marks=DB.marks();
  var grpMarks=grp?marks.filter(function(m){return m.chestNo===grp.groupChestNo&&m.total>0;}):[];
  var details='';
  if(grp&&grp.itemName) details+='<div style="margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg> Item: <b>'+grp.itemName+'</b></div>';
  if(grpMarks.length) details+='<div style="margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7 2 14a3 3 0 0 0 6 0Z"/><path d="M19 7l-3 7a3 3 0 0 0 6 0Z"/></svg> <b>'+grpMarks.length+'</b> mark record'+(grpMarks.length>1?'s':'')+'</div>';
  showModal('<div style="text-align:center;padding:8px">'
    +'<div style="font-size:2.5rem;margin-bottom:10px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></div>'
    +'<div style="font-size:1rem;font-weight:800;margin-bottom:4px">Delete Group?</div>'
    +(grp?'<div style="font-size:.88rem;color:var(--accent);font-weight:700;margin-bottom:12px">"'+grp.name+'"</div>':'')
    +(details?'<div style="background:rgba(255,71,87,.08);border:1px solid rgba(255,71,87,.3);border-radius:10px;padding:12px;text-align:left;font-size:.8rem;color:var(--text2);margin-bottom:14px">'
      +'<div style="font-weight:700;color:var(--red);margin-bottom:8px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg> The following will also be deleted:</div>'
      +details+'</div>':
      '<div style="font-size:.82rem;color:var(--text3);margin-bottom:14px">This action cannot be undone.</div>')
    +'<div style="display:flex;gap:8px">'
    +'<button class="btn btn-danger" style="flex:1" onclick="confirmDeleteGroup('+grpId+')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg> Delete</button>'
    +'<button class="btn btn-secondary" style="flex:1" onclick="closeModal()">Cancel</button>'
    +'</div></div>');
}
function confirmDeleteGroup(grpId){
  var grp=DB.groups().find(function(g){return g.id===grpId;});
  var groups=DB.groups().filter(function(g){return g.id!==grpId;});
  var marks=grp?DB.marks().filter(function(m){return m.chestNo!==grp.groupChestNo;}):DB.marks();
  DB.saveGroups(groups);
  DB.saveMarks(marks);
  window._lastPartTab='groups';
  _closeModalClean(); toast('Deleted!'); renderKeepScroll('participants',{tab:'groups'});
}

function filterParticipantList(q, sec){
  var participants=DB.participants(), items=DB.items();
  q=(q||'').toLowerCase();
  var cb=document.getElementById('p-clear-btn'); if(cb) cb.style.display=q?'':'none';
  var filtered=(sec==='All'?participants:participants.filter(function(p){return p.section===sec;}))
    .filter(function(p){return !q||p.name.toLowerCase().includes(q)||String(p.chestNo).includes(q)||p.team.toLowerCase().includes(q);});
  var el=document.getElementById('p-list');
  if(!el) return;
  el.innerHTML=!filtered.length
    ?'<div style="text-align:center;padding:30px;color:var(--text3)">No participants found</div>'
    :filtered.map(function(p){
      var pItems=(p.items||[]).map(function(id){var it=items.find(function(x){return x.id===id;});return it?it.name:'';}).filter(Boolean).join(', ');
      var uid='pc-'+p.chestNo;
      var avatarHtml=participantAvatarHTML(p,40);
      return '<div class="list-item" style="flex-direction:column;align-items:stretch;padding:0;overflow:hidden">'
        +'<div style="display:flex;align-items:center;gap:12px;padding:10px 14px;cursor:pointer" onclick="var d=document.getElementById(\''+uid+'\');d.style.display=d.style.display===\'none\'?\'block\':\'none\'">'
        +avatarHtml
        +'<div class="list-info"><div class="list-title">'+p.name+'</div>'
        +'<div class="list-sub">#'+p.chestNo+teamDot(p.team)+' &middot; <span style="color:var(--accent)">'+p.section+'</span></div></div>'
        +'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;color:var(--text3)"><polyline points="6 9 12 15 18 9"/></svg>'
        +'</div>'
        +'<div id="'+uid+'" style="display:none;border-top:1px solid var(--border);padding:10px 14px;background:var(--bg3)">'
        +(pItems?'<div style="font-size:.78rem;color:var(--text3);margin-bottom:8px">Items: <span style="color:var(--text2)">'+pItems+'</span></div>':'')
        +'<div style="display:flex;gap:6px">'
        +'<button class="btn btn-secondary btn-xs" onclick="showEditParticipant('+p.chestNo+');event.stopPropagation()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg> Edit</button>'
        +'<button class="btn btn-danger btn-xs" onclick="deleteParticipant('+p.chestNo+');event.stopPropagation()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg> Delete</button>'
        +'</div></div>'
        +'</div>';
    }).join('');
}


function renderParticipants(data){
  data=data||{};
  var participants=DB.participants(),sections=DB.sections(),items=DB.items(),groups=DB.groups();
  // Remember last tab
  if(data.tab) window._lastPartTab=data.tab;
  var sec=data.section||'All', tab=data.tab||(window._lastPartTab||'list'), q=(data.q||'').toLowerCase();
  var tabBar='<div class="tabs" style="margin-bottom:6px">'
    +'<div class="tab '+(tab==='list'?'active':'')+'" onclick="render(\'participants\',{tab:\'list\',section:\''+sec+'\'})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Individuals</div>'
    +'<div class="tab '+(tab==='groups'?'active':'')+'" onclick="render(\'participants\',{tab:\'groups\',gTeam:\'All\',gq:\'\'})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> Groups</div>'
    +'</div>';
  if(tab==='groups'){
    var gq=(data.gq||'').toLowerCase();
    var gTeam=data.gTeam||'All';
    var teams=DB.teams();
    var filteredGroups=groups.filter(function(g){
      var teamOk=(gTeam==='All'||g.team===gTeam);
      var qOk=!gq||g.name.toLowerCase().includes(gq)||String(g.groupChestNo).includes(gq)||(g.team||'').toLowerCase().includes(gq)||(g.itemName||'').toLowerCase().includes(gq);
      return teamOk&&qOk;
    });
    var grpTeamFilter='<div style="display:flex;gap:6px;margin-bottom:8px;overflow-x:auto;padding-bottom:4px">'
      +'<button class="team-only btn btn-sm '+(gTeam==='All'?'btn-primary':'btn-secondary')+'" onclick="render(\'participants\',{tab:\'groups\',gTeam:\'All\',gq:\''+gq+'\'})">All Teams</button>'
      +teams.map(function(t){var cnt=groups.filter(function(g){return g.team===t.name;}).length;return '<button class="team-only btn btn-sm '+(gTeam===t.name?'btn-primary':'btn-secondary')+'" onclick="render(\'participants\',{tab:\'groups\',gTeam:\''+t.name+'\',gq:\''+gq+'\'})">'+t.name+' ('+cnt+')</button>';}).join('')
      +'</div>';
    var grpHtml=!filteredGroups.length
      ?'<div style="text-align:center;padding:30px;color:var(--text3)">No groups found</div>'
      :filteredGroups.map(function(g){
        return '<div class="list-item">'
          +groupAvatarHTML(40)
          +'<div class="list-info"><div class="list-title">'+g.name+'</div>'
          +'<div class="list-sub">#'+g.groupChestNo+teamDot(g.team)+' &middot; '+g.itemName+' &middot; '+g.section+'</div></div>'
          +'<div style="display:flex;gap:6px">'
          +'<button class="btn btn-secondary btn-xs" onclick="showEditGroup('+g.id+')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg></button>'
          +'<button class="btn btn-danger btn-xs" onclick="deleteGroup('+g.id+')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></button></div></div>';
      }).join('');
    return tabBar
      +'<div style="display:flex;gap:8px;margin-bottom:10px">'
      +'<div style="position:relative;flex:1">'
      +'<input class="form-input" style="margin-bottom:0;padding-right:36px" id="grp-search" placeholder="Search groups..." value="'+(data.gq||'')+'" oninput="filterGroupsList(this.value)">'
      +'<button id="grp-clear-btn" onclick="filterGroupsList(\'\');document.getElementById(\'grp-search\').value=\'\'" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text3);font-size:1.1rem;cursor:pointer;padding:4px;display:'+(data.gq?'':'none')+'"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>'
      +'</div>'
      +'<button class="btn btn-primary btn-sm" onclick="showAddGroup()">+ Add Group</button></div>'
      +grpTeamFilter
      +'<div id="grp-list">'+grpHtml+'</div>';
  }
  var filtered=(sec==='All'?participants:participants.filter(function(p){return p.section===sec;}))
    .filter(function(p){
      var teamOk=!data.team||data.team==='All'||p.team===data.team;
      return teamOk&&(!q||p.name.toLowerCase().includes(q)||String(p.chestNo).includes(q)||(p.team||'').toLowerCase().includes(q));
    });
  var teams=DB.teams();
  var teamFlt=data.team||'All';
  var teamFilter='<div style="display:flex;gap:6px;margin-bottom:8px;overflow-x:auto;padding-bottom:4px">'
    +'<button class="team-only btn btn-sm '+(teamFlt==='All'?'btn-primary':'btn-secondary')+'" onclick="render(\'participants\',{section:\''+sec+'\',tab:\'list\',team:\'All\'})">All Teams</button>'
    +teams.map(function(t){var cnt=participants.filter(function(p){return p.team===t.name&&(sec==='All'||p.section===sec);}).length;return '<button class="team-only btn btn-sm '+(teamFlt===t.name?'btn-primary':'btn-secondary')+'" onclick="render(\'participants\',{section:\''+sec+'\',tab:\'list\',team:\''+t.name+'\'})">'+t.shortName||t.name+' ('+cnt+')</button>';}).join('')
    +'</div>';
  var secTabs='<div class="tabs"><div class="tab '+(sec==='All'?'active':'')+'" onclick="render(\'participants\',{section:\'All\',tab:\'list\'})">All ('+participants.length+')</div>'
    +sections.map(function(s){var cnt=participants.filter(function(p){return p.section===s;}).length;return '<div class="tab '+(sec===s?'active':'')+'" onclick="render(\'participants\',{section:\''+s+'\',tab:\'list\'})">'+s+' ('+cnt+')</div>';}).join('')+'</div>';
  var listHtml=!filtered.length
    ?'<div style="text-align:center;padding:30px;color:var(--text3)">No participants found</div>'
    :filtered.map(function(p){
      var pItems=(p.items||[]).map(function(id){var it=items.find(function(x){return x.id===id;});return it?it.name:'';}).filter(Boolean).join(', ');
      var uid='pc-'+p.chestNo;
      var avatarHtml=participantAvatarHTML(p,40);
      return '<div class="list-item" style="flex-direction:column;align-items:stretch;padding:0;overflow:hidden">'
        +'<div style="display:flex;align-items:center;gap:12px;padding:10px 14px;cursor:pointer" onclick="var d=document.getElementById(\''+uid+'\');d.style.display=d.style.display===\'none\'?\'block\':\'none\'">'
        +avatarHtml
        +'<div class="list-info"><div class="list-title">'+p.name+'</div>'
        +'<div class="list-sub">#'+p.chestNo+teamDot(p.team)+' &middot; <span style="color:var(--accent)">'+p.section+'</span></div></div>'
        +'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;color:var(--text3)"><polyline points="6 9 12 15 18 9"/></svg>'
        +'</div>'
        +'<div id="'+uid+'" style="display:none;border-top:1px solid var(--border);padding:10px 14px;background:var(--bg3)">'
        +(pItems?'<div style="font-size:.78rem;color:var(--text3);margin-bottom:8px">Items: <span style="color:var(--text2)">'+pItems+'</span></div>':'')
        +'<div style="display:flex;gap:6px">'
        +'<button class="btn btn-secondary btn-xs" onclick="showEditParticipant('+p.chestNo+');event.stopPropagation()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg> Edit</button>'
        +'<button class="btn btn-danger btn-xs" onclick="deleteParticipant('+p.chestNo+');event.stopPropagation()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg> Delete</button>'
        +'</div></div>'
        +'</div>';
    }).join('');
  return tabBar+secTabs+teamFilter
    +'<div style="position:relative;margin-bottom:8px">'
    +'<input class="form-input" style="margin-bottom:0;padding-right:36px" id="p-search" placeholder="Search..." value="'+(data.q||'')+'" oninput="filterParticipantListInPlace(this.value,\''+sec+'\')">'  
    +'<button id="p-clear-btn" onclick="filterParticipantListInPlace(\'\',\''+sec+'\');document.getElementById(\'p-search\').value=\'\'" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text3);font-size:1.1rem;cursor:pointer;padding:4px;display:'+(data.q?'':'none')+'"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>'
    +'</div>'
    +'<div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:6px;margin-bottom:4px">'
    +'<button class="btn btn-primary btn-sm" style="flex-shrink:0" onclick="showAddParticipant()">+ Add</button>'
    +'<button class="btn btn-secondary btn-sm" style="flex-shrink:0" onclick="showBulkAddParticipants()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg> Bulk Add</button>'
    +'</div>'
    +'<div id="p-list">'+listHtml+'</div>';
}

function rpSec(si){ render('participants',{section:si<0?'All':(window._rpSecs||[])[si]||'All',tab:window._rpTab||'individuals'}); }
function filterGroupsList(q){
  q=(q||'').toLowerCase().trim();
  var wrap=document.getElementById('grp-list');
  var cb=document.getElementById('grp-clear-btn');
  if(cb) cb.style.display=q?'':'none';
  if(!wrap) return;
  var cards=wrap.children;
  for(var i=0;i<cards.length;i++){
    var titleEl=cards[i].querySelector('.list-title');
    var subEl=cards[i].querySelector('.list-sub');
    var text = (titleEl?titleEl.textContent:'') + ' ' + (subEl?subEl.textContent:'');
    cards[i].style.display = (!q || text.toLowerCase().includes(q)) ? '' : 'none';
  }
}
function filterItemListInPlace(q,sec){
  var cb=document.getElementById('i-clear-btn');
  if(cb) cb.style.display=q?'':'none';
  filterItemList(q,sec);
}
function clearItemSearch(){
  var input = document.getElementById('i-search');
  if(input) input.value = '';
  // refresh with current tab section
  var sec = 'All';
  var activeTab = document.querySelector('.tab.active');
  if(activeTab && activeTab.textContent.includes('(')) {
    var txt = activeTab.textContent;
    if(txt !== 'All') sec = txt.split(' (')[0];
  }
  filterItemListInPlace('', sec);
}
function filterParticipantListInPlace(q,sec){
  var cb=document.getElementById('p-clear-btn');
  if(cb) cb.style.display=q?'':'none';
  filterParticipantList(q,sec);
}
function rpTab(ti){ render('participants',{section:window._rpSec||'All',tab:ti===0?'individuals':'groups'}); }

function participantFormHTML(p){
  p=p||{};
  // Preserve _partPhotoData if returning from crop session; otherwise init from participant
  if(!window._partCropJustDone){
    _partPhotoData = p.photo || null;
  }
  window._partCropJustDone = false;
  var isEdit=!!(p&&p.chestNo);
  var teams=DB.teams(), sections=DB.sections(), items=DB.items(), participants=DB.participants(), groups=DB.groups();
  // Calculate next available chest number (unique across participants AND groups)
  var allChests = participants.map(function(p){ return parseInt(p.chestNo)||0; })
                .concat(groups.map(function(g){ return parseInt(g.groupChestNo)||0; }));
  var nextChest = 101;
  while (allChests.includes(nextChest)) {
    nextChest++;
  }
  // For add mode use remembered values; for edit use participant's own values
  var selectedSection=isEdit ? p.section : (window._lastPartSection !== undefined ? window._lastPartSection : (sections[0]||''));
  var selectedTeam   =isEdit ? p.team    : (isIndiv() ? '' : window._lastPartTeam !== undefined ? window._lastPartTeam    : (teams[0]&&teams[0].name||''));
  // Individual items for this section, plus any Open/Cross-Section items (available to all sections)
  var sectionItems=items.filter(function(i){return i.type!=='group' && (i.section===selectedSection || isOpenSection(i.section));});
  var selectedItems=p.items||[];

  // Section & team use searchable dropdown (same pattern as captain chooser)
  var itemList=sectionItems.length
    ?sectionItems.map(function(item){
        var badge=item.isStage
          ?'<span style="font-size:.68rem;padding:1px 6px;border-radius:8px;background:rgba(240,165,0,.15);color:var(--accent)">Stage</span>'
          :'<span style="font-size:.68rem;padding:1px 6px;border-radius:8px;background:rgba(0,200,150,.15);color:var(--green)">Off-Stage</span>';
        var openBadge=(item.section!==selectedSection&&isOpenSection(item.section))
          ?'<span style="font-size:.68rem;padding:1px 6px;border-radius:8px;background:rgba(74,158,255,.18);color:var(--blue)">'+item.section+'</span>':'';
        return '<label style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--border);cursor:pointer">'
          +'<input type="checkbox" class="item-cb" value="'+item.id+'"'+(selectedItems.includes(item.id)?' checked':'')
          +' style="width:16px;height:16px;accent-color:var(--accent)">'
          +'<span style="flex:1;font-size:.83rem">'+item.name+'</span>'+openBadge+badge+'</label>';
      }).join('')
    :'<div style="color:var(--text3);font-size:.8rem;padding:10px">No individual items for this section</div>';

  return participantPhotoFormHTML(_partPhotoData)
    +'<div class="form-group"><label class="form-label">Section</label>'
    +'<div style="position:relative">'
    +'<input class="form-input" id="np-section-q" style="margin-bottom:0;padding-right:36px" autocomplete="off"'
    +' placeholder="Type to search section..." value="'+selectedSection+'"'
    +' oninput="pfSecSearch(this.value)" onfocus="pfSecSearch(this.value)" onblur="pfSecBlur()">'
    +'<button type="button" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text3);font-size:1.1rem;cursor:pointer;padding:4px;display:'+(selectedSection?'':'none')+'" id="np-sec-clear" onclick="document.getElementById(\'np-section-q\').value=\'\';document.getElementById(\'np-section\').value=\'\';this.style.display=\'none\';pfSectionChange()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>'
    +'<div id="np-sec-res" style="display:none;position:absolute;z-index:1200;left:0;right:0;top:100%;margin-top:3px;background:var(--card);border:1px solid var(--accent)44;border-radius:10px;max-height:180px;overflow-y:auto;box-shadow:0 6px 20px rgba(0,0,0,.4)"></div>'
    +'</div>'
    +'<input type="hidden" id="np-section" value="'+selectedSection+'"></div>'
    +'<div class="form-group team-only"><label class="form-label">Team</label>'
    +'<div style="position:relative">'
    +'<input class="form-input" id="np-team-q" style="margin-bottom:0;padding-right:36px" autocomplete="off"'
    +' placeholder="Type to search team..." value="'+selectedTeam+'"'
    +' oninput="pfTeamSearch(this.value)" onfocus="pfTeamSearch(this.value)" onblur="pfTeamBlur()">'
    +'<button type="button" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text3);font-size:1.1rem;cursor:pointer;padding:4px;display:'+(selectedTeam?'':'none')+'" id="np-team-clear" onclick="document.getElementById(\'np-team-q\').value=\'\';document.getElementById(\'np-team\').value=\'\';this.style.display=\'none\'"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>'
    +'<div id="np-team-res" style="display:none;position:absolute;z-index:1200;left:0;right:0;top:100%;margin-top:3px;background:var(--card);border:1px solid var(--accent)44;border-radius:10px;max-height:180px;overflow-y:auto;box-shadow:0 6px 20px rgba(0,0,0,.4)"></div>'
    +'</div>'
    +'<input type="hidden" id="np-team" value="'+selectedTeam+'"></div>'
    +'<div class="form-group"><label class="form-label">Items</label>'
    +'<div id="np-items" style="max-height:220px;overflow-y:auto;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;padding:8px 12px">'
    +itemList+'</div></div>'
    +'<div style="background:var(--bg3);border-radius:10px;padding:12px;margin-top:4px">'
    +'<div style="font-size:.82rem;font-weight:700;margin-bottom:8px">Participant Details</div>'
    +'<div class="form-row">'
    +'<div class="form-group" style="flex:0 0 110px"><label class="form-label">Chest No.</label>'
    +'<input class="form-input" id="np-chest" type="number" value="'+(p.chestNo||nextChest)+'"></div>'
    +'<div class="form-group"><label class="form-label">Name</label>'
    +'<input class="form-input" id="np-name" value="'+(p.name||'')+'" placeholder="Full name"></div>'
    +'</div></div>';
}
// ── Participant form searchable section dropdown ─────────────────
function pfSecSearch(q){
  var all=DB.sections().filter(function(s){return !isOpenSection(s);});
  var res=document.getElementById('np-sec-res'); if(!res) return;
  var cb=document.getElementById('np-sec-clear'); if(cb) cb.style.display=q?'':'none';
  q=(q||'').toLowerCase().trim();
  var filtered=q?all.filter(function(s){return s.toLowerCase().indexOf(q)>=0;}):all;
  if(!filtered.length){res.innerHTML='<div style="padding:10px 14px;font-size:.82rem;color:var(--text3)">No sections found</div>';res.style.display='block';return;}
  var cur=document.getElementById('np-section').value;
  res.innerHTML=filtered.map(function(s){return '<div data-val="'+s+'" onmousedown="pfSecSelect(this)" style="padding:9px 14px;cursor:pointer;font-size:.83rem;border-bottom:1px solid var(--border);'+(s===cur?'background:var(--accent)18;font-weight:700;color:var(--accent)':'')+'">'+s+'</div>';}).join('');
  res.style.display='block';
}
function pfSecBlur(){
  setTimeout(function(){
    var res=document.getElementById('np-sec-res'); if(res) res.style.display='none';
    var q=document.getElementById('np-section-q'), hid=document.getElementById('np-section');
    if(q&&hid&&q.value!==hid.value){
      var match=DB.sections().filter(function(s){return !isOpenSection(s);}).find(function(s){return s.toLowerCase()===q.value.toLowerCase();});
      if(match){hid.value=match;q.value=match;pfSectionChange();} else {q.value=hid.value;}
    }
    var cb=document.getElementById('np-sec-clear'); if(cb) cb.style.display=(document.getElementById('np-section-q')||{}).value?'':'none';
  },200);
}
function pfSecSelect(el){
  var val=el.getAttribute('data-val');
  var q=document.getElementById('np-section-q'), hid=document.getElementById('np-section');
  if(q) q.value=val; if(hid) hid.value=val;
  var res=document.getElementById('np-sec-res'); if(res) res.style.display='none';
  var cb=document.getElementById('np-sec-clear'); if(cb) cb.style.display=val?'':'none';
  pfSectionChange();
}
function pfSectionChange(){
  var sec=document.getElementById('np-section').value;
  var items=DB.items().filter(function(i){return i.type!=='group' && (i.section===sec || isOpenSection(i.section));});
  var itemList=items.length
    ?items.map(function(item){
        var badge=item.isStage
          ?'<span style="font-size:.68rem;padding:1px 6px;border-radius:8px;background:rgba(240,165,0,.15);color:var(--accent)">Stage</span>'
          :'<span style="font-size:.68rem;padding:1px 6px;border-radius:8px;background:rgba(0,200,150,.15);color:var(--green)">Off-Stage</span>';
        var openBadge=(item.section!==sec&&isOpenSection(item.section))
          ?'<span style="font-size:.68rem;padding:1px 6px;border-radius:8px;background:rgba(74,158,255,.18);color:var(--blue)">'+item.section+'</span>':'';
        return '<label style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--border);cursor:pointer">'
          +'<input type="checkbox" class="item-cb" value="'+item.id+'"'
          +' style="width:16px;height:16px;accent-color:var(--accent)">'
          +'<span style="flex:1;font-size:.83rem">'+item.name+'</span>'+openBadge+badge+'</label>';
      }).join('')
    :'<div style="color:var(--text3);font-size:.8rem;padding:10px">No individual items for this section</div>';
  document.getElementById('np-items').innerHTML=itemList;
}
// ── Participant form searchable team dropdown ─────────────────────
function pfTeamSearch(q){
  var all=DB.teams();
  var res=document.getElementById('np-team-res'); if(!res) return;
  var cb=document.getElementById('np-team-clear'); if(cb) cb.style.display=q?'':'none';
  q=(q||'').toLowerCase().trim();
  var filtered=q?all.filter(function(t){return t.name.toLowerCase().indexOf(q)>=0;}):all;
  if(!filtered.length){res.innerHTML='<div style="padding:10px 14px;font-size:.82rem;color:var(--text3)">No teams found</div>';res.style.display='block';return;}
  var cur=document.getElementById('np-team').value;
  res.innerHTML=filtered.map(function(t){return '<div data-val="'+t.name+'" onmousedown="pfTeamSelect(this)" style="padding:9px 14px;cursor:pointer;font-size:.83rem;border-bottom:1px solid var(--border);'+(t.name===cur?'background:var(--accent)18;font-weight:700;color:var(--accent)':'')+'">'+t.name+'</div>';}).join('');
  res.style.display='block';
}
function pfTeamBlur(){
  setTimeout(function(){
    var res=document.getElementById('np-team-res'); if(res) res.style.display='none';
    var q=document.getElementById('np-team-q'), hid=document.getElementById('np-team');
    if(q&&hid&&q.value!==hid.value){
      var match=DB.teams().find(function(t){return t.name.toLowerCase()===q.value.toLowerCase();});
      if(match){hid.value=match.name;q.value=match.name;} else {q.value=hid.value;}
    }
    var cb=document.getElementById('np-team-clear'); if(cb) cb.style.display=(document.getElementById('np-team-q')||{}).value?'':'none';
  },200);
}
function pfTeamSelect(el){
  var val=el.getAttribute('data-val');
  var q=document.getElementById('np-team-q'), hid=document.getElementById('np-team');
  if(q) q.value=val; if(hid) hid.value=val;
  var res=document.getElementById('np-team-res'); if(res) res.style.display='none';
  var cb=document.getElementById('np-team-clear'); if(cb) cb.style.display=val?'':'none';
}

function buildItemCheckboxes(sectionItems, selectedIds, groupNames){
  if(!sectionItems.length) return '<div style="color:var(--text3);font-size:.8rem">No items for this section</div>';
  return sectionItems.map(item=>{
    const badge=item.type==='group'
      ?'<span style="font-size:.68rem;padding:2px 7px;border-radius:10px;background:rgba(74,158,255,.15);color:var(--blue)">Group</span>'
      :item.isStage
        ?'<span style="font-size:.68rem;padding:2px 7px;border-radius:10px;background:rgba(240,165,0,.15);color:var(--accent)">On-Stage</span>'
        :'<span style="font-size:.68rem;padding:2px 7px;border-radius:10px;background:rgba(0,200,150,.15);color:var(--green)">Off-Stage</span>';
    return '<div style="padding:7px 0;border-bottom:1px solid rgba(58,31,110,.2)">'
      +'<label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:.82rem">'
      +'<input type="checkbox" class="item-cb" value="'+item.id+'"'+(selectedIds.includes(item.id)?' checked':'')
      +' style="width:16px;height:16px;accent-color:var(--accent)">'
      +'<span style="flex:1">'+item.name+'</span>'+badge
      +'</label></div>';
  }).join('');
}

function toggleGroupName(cb, itemId, isGroup){
  if(!isGroup) return;
  const el=document.getElementById('gname-'+itemId);
  if(el) el.style.display=cb.checked?'block':'none';
}
function updateItemsForSection(selectedIds){
  selectedIds=selectedIds||[];
  const section=v('np-section');
  const items=DB.items().filter(i=>i.section===section||isOpenSection(i.section));
  document.getElementById('np-items').innerHTML=buildItemCheckboxes(items, selectedIds, {});
}
function showAddParticipant(){
  window._partAfterCrop=function(){ showAddParticipant(); };
  showModal('<div class="modal-handle"></div>'+
  '<button class="modal-close-btn" onclick="closeModal()">&times;</button>'+
  '<div class="modal-title">Add Participant</div>'+participantFormHTML()+
  '<button class="btn btn-primary mt-10" onclick="addParticipant()">Add Participant</button>'+
  '<button class="btn btn-secondary mt-6" onclick="closeModal()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg> Close</button>',
  { saveCallback: addParticipant }
);

  setTimeout(pfSectionChange,50);
  if (_savedParticipantFormData) { _restoreParticipantFormData(); }   // <-- ADD THIS LINE
}
function showEditParticipant(chestNo){
  var participants=DB.participants();
  var idx=participants.findIndex(function(x){return x.chestNo==chestNo;});
  var p=participants[idx];
  if(!p) return toast('Participant not found','error');
  window._partAfterCrop=function(){ showEditParticipant(chestNo); };
  showModal('<div class="modal-handle"></div>'+
  '<button class="modal-close-btn" onclick="closeModal()">&times;</button>'+
  '<div class="modal-title">Edit Participant</div>'
  +participantFormHTML(p)
  +'<button class="btn btn-primary mt-10" onclick="updateParticipant('+chestNo+')">Save Changes</button>'
  +'<button class="btn btn-secondary mt-10" onclick="closeModal()">Cancel</button>',
  { saveCallback: function(){ updateParticipant(chestNo); } }
);
if (_savedParticipantFormData) { _restoreParticipantFormData(); }   // <-- ADD THIS LINE
}

function getCheckedItems(){
  return [...document.querySelectorAll('#np-items input:checked')].map(c=>parseInt(c.value));
}
function validateEventLimits(selectedItems, participantIdx, teamName, participantsOverride){
  if(isIndiv()) teamName='';
  if(participantIdx===undefined) participantIdx=-1;
  const cfg=DB.config(), items=DB.items(), participants=participantsOverride||DB.participants();
  const stageItems=selectedItems.filter(id=>{const it=items.find(i=>i.id===id);return it&&it.type!=='group'&&it.isStage&&_itemCountsLimit(it)});
  const offStageItems=selectedItems.filter(id=>{const it=items.find(i=>i.id===id);return it&&it.type!=='group'&&!it.isStage&&_itemCountsLimit(it)});
  const openSecItems=selectedItems.filter(id=>{const it=items.find(i=>i.id===id);return it&&it.type!=='group'&&isOpenSection(it.section)&&_itemCountsLimit(it)});
  if(stageItems.length>(cfg.maxStageEvents||99)) return `Max ${cfg.maxStageEvents||3} on-stage items allowed!`;
  if(offStageItems.length>(cfg.maxOffStageEvents||99)) return `Max ${cfg.maxOffStageEvents||5} off-stage items allowed!`;
  if(cfg.maxOpenSection && openSecItems.length>cfg.maxOpenSection) return `Max ${cfg.maxOpenSection} Open Section items allowed!`;
  // Check per-item team limit (maxTeam)
  if(teamName){
    for(var k=0;k<selectedItems.length;k++){
      var itemId=selectedItems[k];
      var item=items.find(function(i){return i.id===itemId;});
      if(!item||!item.maxTeam||item.maxTeam<=0) continue;
      // Count how many other participants from same team are in this item (excluding current participant being edited)
      var matched=participants.filter(function(p,pi){
        return p.team===teamName && (p.items||[]).includes(itemId) && (participantIdx<0||pi!==participantIdx);
      });
      if(matched.length>=item.maxTeam){
        var names=matched.map(function(p){return '#'+p.chestNo+' '+p.name;}).join(', ');
        return 'Max '+item.maxTeam+' participants from this team allowed in "'+item.name+'"! Already counted: '+names;
      }
    }
  }
  return null;
}
function getGroupNames(){
  const gnames={};
  const items=DB.items();
  items.filter(i=>i.type==='group').forEach(item=>{
    const el=document.getElementById('gn-'+item.id);
    if(el) gnames[item.id]=el.value.trim();
  });
  return gnames;
}
// Returns the display name for a participant in a group item
// = custom group name if set, else first participant's name + " & Party"
function getGroupDisplayName(itemId, participantName){
  const items=DB.items(), participants=DB.participants();
  const item=items.find(i=>i.id===itemId);
  if(!item||item.type!=='group') return participantName;
  // Find first registered participant for this group item
  const first=participants.find(p=>(p.items||[]).includes(itemId));
  if(first){
    // Use custom name if set, else first person + & Party
    const customName=first.groupNames&&first.groupNames[itemId];
    return customName||first.name+' & Party';
  }
  // No one registered yet — use current participant name + & Party
  return participantName+' & Party';
}

function addParticipant(){
  const name=v('np-name').trim(), chest=v('np-chest').trim();
  if(!name) return toast('Enter name','error');
  if(!chest) return toast('Enter chest number','error');
  const participants=DB.participants();
  if(participants.find(p=>p.chestNo==chest)) return toast('Chest #'+chest+' already used by a participant!','error');
  // Check against group chest numbers
  const grpDup=DB.groups().find(function(g){return g.groupChestNo==chest;});
  if(grpDup) return toast('Chest #'+chest+' already used by group "'+grpDup.name+'"','error');
  const checkedItems=getCheckedItems();
  const sec=v('np-section'), team=v('np-team');
  const err=validateEventLimits(checkedItems, -1, team);
  if(err) return toast(err,'error');
  // Remember for next time
  window._lastPartSection=sec; window._lastPartTeam=team;
  const finalName=applyTextCase(name);
  participants.push({id:Date.now(),chestNo:parseInt(chest),name:finalName,section:sec,team:team,items:checkedItems,photo:_partPhotoData||null});
  _partPhotoData=null;
  DB.saveParticipants(participants); _closeModalClean(); toast('Participant added!'); render('participants');
}

function updateParticipant(chestNo){
  var name=document.getElementById('np-name').value.trim();
  var newChest=document.getElementById('np-chest').value.trim();
  if(!name) return toast('Enter name','error');
  var participants=DB.participants();
  var idx=participants.findIndex(function(x){return x.chestNo==chestNo;});
  if(idx<0) return toast('Participant not found','error');
  var dup=participants.find(function(p,i){return p.chestNo==newChest&&i!==idx;});
  if(dup) return toast('Chest #'+newChest+' used by '+dup.name,'error');
  var grpDup=DB.groups().find(function(g){return g.groupChestNo==newChest;});
  if(grpDup) return toast('Chest #'+newChest+' used by group "'+grpDup.name+'"','error');
  var checkedItems=getCheckedItems();
  var err=validateEventLimits(checkedItems,idx, document.getElementById('np-team').value);
  if(err) return toast(err,'error');
  var finalName=applyTextCase(name);

  var oldTeam = participants[idx].team;
  var newTeam = document.getElementById('np-team').value;

  // Prepare updated participant object (not saved yet)
  var updatedParticipant = Object.assign({}, participants[idx], {
    chestNo: parseInt(newChest),
    name: finalName,
    section: document.getElementById('np-section').value,
    team: newTeam,
    items: checkedItems,
    photo: _partPhotoData !== undefined ? _partPhotoData : participants[idx].photo
  });

  // Check if team changed and there are groups to delete
  var groupsToDelete = [];
  if (oldTeam && newTeam && oldTeam !== newTeam) {
    var groups = DB.groups();
    groupsToDelete = groups.filter(function(g){
      return g.captainChestNo == chestNo || (g.members && g.members.some(function(m){ return m.chestNo == chestNo; }));
    });
  }

  // Function to actually perform the save (called after confirmation)
  function doSave() {
    participants[idx] = updatedParticipant;
    _partPhotoData = null;
    DB.saveParticipants(participants);

    if (groupsToDelete.length > 0) {
      var remainingGroups = DB.groups().filter(function(g){
        return !(g.captainChestNo == chestNo || (g.members && g.members.some(function(m){ return m.chestNo == chestNo; })));
      });
      DB.saveGroups(remainingGroups);
      toast('Participant updated! ' + groupsToDelete.length + ' group(s) deleted.');
    } else {
      toast('Participant updated!');
    }

    _closeModalClean();
    renderKeepScroll('participants',{tab:window._lastPartTab||'list'});
  }

  // If groups will be deleted, show confirmation modal
  if (groupsToDelete.length > 0) {
    var items = DB.items();
    var groupListHtml = groupsToDelete.map(function(g){
      var itemName = g.itemName || (items.find(function(i){return i.id===g.itemId;})||{}).name || 'Unknown item';
      return '<div style="padding:6px 0;border-bottom:1px solid var(--border)">' +
        '<b>' + g.name + '</b><br>' +
        '<span style="font-size:.72rem;color:var(--text3)">' + itemName + teamDot(g.team) + '</span>' +
        '</div>';
    }).join('');

    showModal(
      '<div style="text-align:center;padding:8px">' +
        '<div class="modal-handle"></div>' +
        '<div style="font-size:2.2rem;margin-bottom:6px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg>️</div>' +
        '<div style="font-size:1rem;font-weight:800;margin-bottom:4px;color:var(--gold)">Team Changed</div>' +
        '<div style="font-size:.82rem;color:var(--text2);margin-bottom:16px">' +
          'Changing <b>' + (participants[idx].name) + '</b> from <b>' + oldTeam + '</b> to <b>' + newTeam + '</b> will remove the following group registrations:' +
        '</div>' +
        '<div style="max-height:200px;overflow-y:auto;background:var(--bg3);border-radius:8px;padding:8px 12px;margin-bottom:16px;text-align:left">' +
          groupListHtml +
        '</div>' +
        '<div style="display:flex;gap:8px">' +
          '<button class="btn btn-danger" style="flex:1" onclick="closeModal();window._confirmTeamChangeCallback()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>️ Delete & Continue</button>' +
          '<button class="btn btn-secondary" style="flex:1" onclick="closeModal()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg> Cancel</button>' +
        '</div>' +
      '</div>',
      { noDirtyGuard: true }
    );

    // Store the save callback to be called when user confirms
    window._confirmTeamChangeCallback = function(){
      doSave();
    };
  } else {
    // No groups to delete, just save normally
    doSave();
  }
}

// ============================================================
// BULK ADD PARTICIPANTS
// ============================================================
function showBulkAddParticipants(){
  var sections=DB.sections(), teams=DB.teams();
  if(!sections.length) return toast('Add a Section first','error');
  if(!teams.length&&!isIndiv()) return toast('Add a Team first','error');
  showModal('<div class="modal-handle"></div>'+
    '<button class="modal-close-btn" onclick="closeModal()">&times;</button>'+
    '<div class="modal-title">Bulk Add Participants</div>'+
    '<div style="font-size:.78rem;color:var(--text3);margin-bottom:12px">Pick the Section &amp; Team once, then paste or type one name per line. Chest numbers are generated automatically &mdash; items can be assigned to each participant afterward.</div>'+
    _sdFieldHTML('baPSec','Section','Type to search section...','')+
    '<div class="team-only">'+_sdFieldHTML('baPTeam','Team','Type to search team...','')+'</div>'+
    '<div class="form-group"><label class="form-label">Participant Names <span style="font-size:.72rem;color:var(--text3)">(one per line)</span></label>'+
    '<textarea class="form-input" id="ba-p-names" rows="8" style="resize:vertical;font-family:inherit" placeholder="e.g.\nArjun Menon\nSneha Nair\nRahul Krishnan"></textarea></div>'+
    '<div id="ba-p-preview-wrap"></div>'+
    '<button class="btn btn-primary mt-10" id="ba-p-preview-btn" onclick="previewBulkParticipants()">Preview</button>'+
    '<button class="btn btn-secondary mt-6" onclick="closeModal()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg> Close</button>'
  );
}
function previewBulkParticipants(){
  var section=document.getElementById('baPSec_hid').value;
  var team=isIndiv()?'':document.getElementById('baPTeam_hid').value;
  var names=_parseBulkLines(document.getElementById('ba-p-names').value);
  if(!section) return toast('Select a Section first','error');
  if(!team&&!isIndiv()) return toast('Select a Team first','error');
  if(!names.length) return toast('Enter at least one name','error');
  var participants=DB.participants(), groups=DB.groups();
  // Chest numbers: system-generated, never collide with existing participants or groups
  var allChests=participants.map(function(p){return parseInt(p.chestNo)||0;})
    .concat(groups.map(function(g){return parseInt(g.groupChestNo)||0;}));
  var nextChest=101;
  function genChest(){
    while(allChests.includes(nextChest)) nextChest++;
    allChests.push(nextChest);
    return nextChest++;
  }
  var seenInBatch={};
  var rows=names.map(function(name){
    var finalName=applyTextCase(name);
    var key=finalName.toLowerCase();
    var dupExisting=participants.some(function(p){return p.section===section && p.team===team && (p.name||'').toLowerCase()===key;});
    var dupBatch=!!seenInBatch[key];
    seenInBatch[key]=true;
    return {name:finalName, chestNo:genChest(), section:section, team:team, flagged:(dupExisting||dupBatch)};
  });
  window._bulkPartRows=rows;
  var flaggedCount=rows.filter(function(r){return r.flagged;}).length;
  var rowsHtml=rows.map(function(r){
    return '<div class="list-item" style="padding:8px 12px'+(r.flagged?';background:rgba(240,165,0,.08)':'')+'">'
      +'<div class="list-avatar" style="background:var(--purple)22;color:var(--purple);font-size:.75rem;font-weight:800">#'+r.chestNo+'</div>'
      +'<div class="list-info"><div class="list-title" style="font-size:.85rem">'+r.name+'</div>'
      +(r.flagged?'<div class="list-sub" style="color:var(--accent)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg> Same name already exists in this Section &amp; Team</div>':'')
      +'</div></div>';
  }).join('');
  var confirmHtml='<div style="border-top:1px solid var(--border);margin-top:10px;padding-top:10px">'
    +'<div style="font-size:.8rem;font-weight:700;margin-bottom:8px">Preview &mdash; '+rows.length+' participant(s)</div>'
    +rowsHtml
    +(flaggedCount?('<label style="display:flex;align-items:center;gap:8px;margin-top:10px;font-size:.8rem;cursor:pointer"><input type="checkbox" id="ba-p-confirm-dup" style="width:16px;height:16px;accent-color:var(--accent)"> I\'ve reviewed the '+flaggedCount+' flagged duplicate(s) above and want to add them anyway</label>'):'')
    +'<button class="btn btn-primary mt-10" onclick="commitBulkParticipants()">Add All ('+rows.length+')</button>'
    +'</div>';
  document.getElementById('ba-p-preview-wrap').innerHTML=confirmHtml;
  document.getElementById('ba-p-preview-btn').style.display='none';
}
function commitBulkParticipants(){
  var rows=window._bulkPartRows||[];
  if(!rows.length) return;
  var hasFlagged=rows.some(function(r){return r.flagged;});
  if(hasFlagged){
    var cb=document.getElementById('ba-p-confirm-dup');
    if(cb && !cb.checked) return toast('Please confirm the flagged duplicates first','error');
  }
  var participants=DB.participants();
  rows.forEach(function(r){
    participants.push({id:Date.now()+Math.floor(Math.random()*1000),chestNo:r.chestNo,name:r.name,section:r.section,team:r.team,items:[],photo:null});
  });
  DB.saveParticipants(participants);
  window._bulkPartRows=null;
  _closeModalClean(); toast(rows.length+' participants added!'); render('participants');
}

// ============================================================
// ASSIGN ITEMS — chooser + 3 methods
// ============================================================
function showAssignItemsChooser(){
  showModal('<div class="modal-handle"></div>'+
    '<button class="modal-close-btn" onclick="closeModal()">&times;</button>'+
    '<div class="modal-title">Assign Items</div>'+
    '<div style="font-size:.78rem;color:var(--text3);margin-bottom:14px">Choose how you\'d like to assign items to participants.</div>'+
    '<div style="display:flex;flex-direction:column;gap:10px">'+
      '<div onclick="closeModal();showAssignByItem()" style="cursor:pointer;background:var(--bg3);border:1px solid var(--border);border-radius:12px;padding:14px">'+
        '<div style="font-size:.9rem;font-weight:700;margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg> By Item</div>'+
        '<div style="font-size:.78rem;color:var(--text3)">Pick one Item, then tick every participant entering it &mdash; optionally filtered by Team. Best when one item has many entrants.</div>'+
      '</div>'+
      '<div onclick="closeModal();showAssignGrid()" style="cursor:pointer;background:var(--bg3);border:1px solid var(--border);border-radius:12px;padding:14px">'+
        '<div style="font-size:.9rem;font-weight:700;margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg> Grid View</div>'+
        '<div style="font-size:.78rem;color:var(--text3)">Pick a Section &amp; Team, see everyone x every item in a table, tick any cell. Best on a bigger screen.</div>'+
      '</div>'+
      '<div onclick="closeModal();showAssignGroupsGrid()" style="cursor:pointer;background:var(--bg3);border:1px solid var(--border);border-radius:12px;padding:14px">'+
        '<div style="font-size:.9rem;font-weight:700;margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> Groups Grid</div>'+
        '<div style="font-size:.78rem;color:var(--text3)">For Group Items only &mdash; Groups (like "Salim &amp; Party") x Group Items in a table, tick any cell.</div>'+
      '</div>'+
    '</div>'+
    '<button class="btn btn-secondary mt-10" onclick="closeModal()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg> Close</button>',
    {noDirtyGuard:true}
  );
}

// ---------- Method: By Item ----------
function showAssignByItem(){
  var items=DB.items();
  if(!items.length) return toast('Add items first','error');
  showModal('<div class="modal-handle"></div>'+
    '<button class="modal-close-btn" onclick="closeModal()">&times;</button>'+
    '<div class="modal-title">Assign Items &middot; By Item</div>'+
    '<div style="font-size:.78rem;color:var(--text3);margin-bottom:12px">Pick an Item, optionally filter by Team, then tick every participant (or Group, for Group Items) entering it.</div>'+
    _sdFieldHTML('aiiItem','Item','Type to search item name or code...','')+
    '<div class="team-only">'+_sdFieldHTML('aiiTeam','Team filter (optional)','Type to search team, leave blank for all...','')+'</div>'+
    '<div id="aii-participants-wrap"></div>'+
    '<button class="btn btn-secondary mt-10" onclick="closeModal()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg> Done</button>',
    {saveCallback: aiiSaveAndClose}
  );
}
function aiiSaveAndClose(){
  var itemVal=(document.getElementById('aiiItem_hid')||{}).value||'';
  var item=itemVal?DB.items().find(function(i){return _aiiItemLabel(i)===itemVal;}):null;
  if(item){
    if(item.type==='group' && document.getElementById('aii-glist')){ aiiSaveGroups(item.id); }
    else if(document.getElementById('aii-list')){ aiiSave(item.id); }
  }
  _closeModalClean();
}
function _aiiItemLabel(i){ return i.code+' - '+i.name+' ('+i.section+')'+(i.type==='group'?' [Group]':''); }
function aiiItem_search(q){ _sdSearch('aiiItem_q','aiiItem_res','aiiItem_hid','aiiItem_clear',DB.items().map(_aiiItemLabel),'aiiItem_select'); }
function aiiItem_blur(){ _sdBlur('aiiItem_q','aiiItem_res','aiiItem_hid',DB.items().map(_aiiItemLabel)); }
function aiiItem_select(el){ _sdSelectVal('aiiItem_res','aiiItem_q','aiiItem_hid','aiiItem_clear',el.getAttribute('data-val')); aiiLoadParticipants(); }
function aiiItem_clear(){ _sdSelectVal('aiiItem_res','aiiItem_q','aiiItem_hid','aiiItem_clear',''); var w=document.getElementById('aii-participants-wrap'); if(w) w.innerHTML=''; }
function aiiTeam_search(q){ _sdSearch('aiiTeam_q','aiiTeam_res','aiiTeam_hid','aiiTeam_clear',DB.teams().map(function(t){return t.name;}),'aiiTeam_select'); }
function aiiTeam_blur(){ _sdBlur('aiiTeam_q','aiiTeam_res','aiiTeam_hid',DB.teams().map(function(t){return t.name;})); }
function aiiTeam_select(el){ _sdSelectVal('aiiTeam_res','aiiTeam_q','aiiTeam_hid','aiiTeam_clear',el.getAttribute('data-val')); aiiLoadParticipants(); }
function aiiTeam_clear(){ _sdSelectVal('aiiTeam_res','aiiTeam_q','aiiTeam_hid','aiiTeam_clear',''); aiiLoadParticipants(); }
function aiiLoadParticipants(){
  var itemVal=(document.getElementById('aiiItem_hid')||{}).value||'';
  var w=document.getElementById('aii-participants-wrap');
  if(!itemVal||!w){ if(w) w.innerHTML=''; return; }
  var item=DB.items().find(function(i){return _aiiItemLabel(i)===itemVal;});
  if(!item) return;
  if(item.type==='group'){ aiiLoadGroups(item); return; }
  var teamFilter=(document.getElementById('aiiTeam_hid')||{}).value||'';
  var itemOpen=isOpenSection(item.section);
  var participants=DB.participants().filter(function(p){return (itemOpen||p.section===item.section) && (!teamFilter||p.team===teamFilter);})
    .sort(function(a,b){return a.chestNo-b.chestNo;});
  var rowsHtml=participants.length?participants.map(function(p){
    var checked=(p.items||[]).includes(item.id);
    return '<label id="aii-row-'+p.chestNo+'" style="display:flex;align-items:center;gap:8px;padding:7px 6px;border-radius:8px;border-bottom:1px solid var(--border);cursor:pointer;transition:background .15s">'
      +'<input type="checkbox" id="aii-cb-'+p.chestNo+'" class="aii-cb" data-chest="'+p.chestNo+'" data-orig="'+(checked?'1':'0')+'"'+(checked?' checked':'')
      +' onchange="aiiCheckChange(this,'+item.id+')"'
      +' style="width:16px;height:16px;accent-color:var(--accent)">'
      +'<span style="flex:1;font-size:.83rem">#'+p.chestNo+' '+p.name+(itemOpen?' <span style="color:var(--text3);font-weight:400">('+p.section+')</span>':'')+'</span>'
      +'<span style="font-size:.68rem;padding:1px 6px;border-radius:8px;background:var(--bg3);color:var(--text3)">'+p.team+'</span></label>';
  }).join(''):'<div style="color:var(--text3);font-size:.8rem;padding:10px">No participants found for this filter</div>';
  w.innerHTML='<div style="font-weight:700;font-size:.85rem;margin:10px 0 6px">'+item.name+' &middot; '+item.section+(itemOpen?' <span style="font-size:.62rem;font-weight:800;padding:2px 7px;border-radius:8px;background:rgba(74,158,255,.18);color:var(--blue);vertical-align:middle">OPEN</span>':'')+'</div>'
    +'<div id="aii-list" style="max-height:280px;overflow-y:auto;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;padding:8px 12px">'+rowsHtml+'</div>'
    +(participants.length?'<button class="btn btn-primary mt-10" id="aii-save-btn" onclick="aiiSave('+item.id+')">Save Assignments</button>':'')
    +'<div id="aii-preview-wrap"></div>';
  _attachDirtyListeners();
}
function aiiLoadGroups(item){
  var w=document.getElementById('aii-participants-wrap');
  if(!w) return;
  var teamFilter=(document.getElementById('aiiTeam_hid')||{}).value||'';
  var itemOpen=isOpenSection(item.section);
  var groups=DB.groups().filter(function(g){return (itemOpen||g.section===item.section) && (!teamFilter||g.team===teamFilter);})
    .sort(function(a,b){return a.groupChestNo-b.groupChestNo;});
  var rowsHtml=groups.length?groups.map(function(g){
    var checked=(g.itemIds||[]).includes(item.id);
    return '<label id="aii-grow-'+g.id+'" style="display:flex;align-items:center;gap:8px;padding:7px 6px;border-radius:8px;border-bottom:1px solid var(--border);cursor:pointer;transition:background .15s">'
      +'<input type="checkbox" id="aii-gcb-'+g.id+'" class="aii-gcb" data-gid="'+g.id+'" data-orig="'+(checked?'1':'0')+'"'+(checked?' checked':'')
      +' onchange="aiiGroupCheckChange(this)"'
      +' style="width:16px;height:16px;accent-color:var(--accent)">'
      +'<span style="flex:1;font-size:.83rem">#'+g.groupChestNo+' '+g.name+(itemOpen?' <span style="color:var(--text3);font-weight:400">('+g.section+')</span>':'')+'</span>'
      +'<span style="font-size:.68rem;padding:1px 6px;border-radius:8px;background:var(--bg3);color:var(--text3)">'+g.team+'</span></label>';
  }).join(''):'<div style="color:var(--text3);font-size:.8rem;padding:10px">No groups yet for this section'+(teamFilter?' &amp; team':'')+'. Create one below.</div>';
  w.innerHTML='<div style="font-weight:700;font-size:.85rem;margin:10px 0 6px">'+item.name+' &middot; '+item.section+
    (itemOpen?' <span style="font-size:.62rem;font-weight:800;padding:2px 7px;border-radius:8px;background:rgba(74,158,255,.18);color:var(--blue);vertical-align:middle">OPEN</span>':'')+
    ' <span style="font-size:.68rem;padding:2px 7px;border-radius:8px;background:rgba(155,89,182,.18);color:var(--purple)">GROUP ITEM</span></div>'
    +'<button class="btn btn-secondary" style="margin-bottom:8px" onclick="aiiCreateGroupForItem('+item.id+')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg> Create New Group</button>'
    +'<div id="aii-glist" style="max-height:280px;overflow-y:auto;background:var(--input-bg);border:1px solid var(--border);border-radius:10px;padding:8px 12px">'+rowsHtml+'</div>'
    +(groups.length?'<button class="btn btn-primary mt-10" id="aii-save-btn" onclick="aiiSaveGroups('+item.id+')">Save Assignments</button>':'')
    +'<div id="aii-preview-wrap"></div>';
  _attachDirtyListeners();
}
function aiiGroupCheckChange(cb){
  var label=document.getElementById('aii-grow-'+cb.getAttribute('data-gid'));
  if(!label) return;
  var isOrig=cb.getAttribute('data-orig')==='1';
  label.style.background = cb.checked===isOrig ? '' : 'rgba(0,210,140,.32)';
}
function aiiSaveGroups(itemId){
  var checkboxes=[].slice.call(document.querySelectorAll('#aii-glist .aii-gcb'));
  var groups=DB.groups();
  var changed=0;
  checkboxes.forEach(function(cb){
    var gid=parseInt(cb.getAttribute('data-gid'));
    var idx=groups.findIndex(function(g){return g.id===gid;});
    if(idx<0) return;
    var g=groups[idx];
    var has=(g.itemIds||[]).includes(itemId);
    if(cb.checked && !has){
      g.itemIds=(g.itemIds||[]).concat([itemId]);
      if(!g.itemId) g.itemId=itemId;
      changed++;
    } else if(!cb.checked && has){
      g.itemIds=(g.itemIds||[]).filter(function(id){return id!==itemId;});
      if(g.itemId===itemId) g.itemId=g.itemIds[0]||null;
      changed++;
    }
  });
  if(!changed) return toast('No changes to save');
  DB.saveGroups(groups);
  toast('Group assignments saved!');
  aiiLoadParticipants();
  _refreshParticipantsPageIfOpen();
}
function aiiCreateGroupForItem(itemId){
  var item=DB.items().find(function(i){return i.id===itemId;});
  if(!item) return;
  if(!DB.teams().length&&!isIndiv()) return toast('No teams yet. Add teams first!','error');
  window._lastGrpSection=item.section;
  window._aiiGroupReturnItemId=itemId;
  showModal('<div class="modal-handle"></div>'+
    '<button class="modal-close-btn" onclick="aiiCancelCreateGroup()">&times;</button>'+
    '<div class="modal-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> Register Group</div>'
    +groupFormHTML({itemIds:[itemId]})
    +'<button class="btn btn-primary mt-10" onclick="saveGroup(-1)">Register Group</button>'
    +'<button class="btn btn-secondary mt-6" onclick="aiiCancelCreateGroup()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg> Cancel</button>',
    { saveCallback: function(){ saveGroup(-1); } }
  );
}
function aiiCancelCreateGroup(){
  var itemId=window._aiiGroupReturnItemId;
  window._aiiGroupReturnItemId=null;
  if(itemId){ _aiiReopenForItem(itemId); }
  else closeModal();
}
function _aiiReopenForItem(itemId){
  var item=DB.items().find(function(i){return i.id===itemId;});
  showAssignByItem();
  if(!item) return;
  var val=_aiiItemLabel(item);
  var q=document.getElementById('aiiItem_q'), hid=document.getElementById('aiiItem_hid');
  if(q) q.value=val; if(hid) hid.value=val;
  var cbtn=document.getElementById('aiiItem_clear'); if(cbtn) cbtn.style.display='';
  aiiLoadParticipants();
}
function _aiiVirtualParticipants(itemId){
  var participants=DB.participants().map(function(p){return Object.assign({},p,{items:(p.items||[]).slice()});});
  var cbs=[].slice.call(document.querySelectorAll('#aii-list .aii-cb'));
  var byChest={};
  cbs.forEach(function(c){ byChest[c.getAttribute('data-chest')]=c.checked; });
  participants.forEach(function(p){
    if(byChest[p.chestNo]!==undefined){
      var has=(p.items||[]).includes(itemId);
      if(byChest[p.chestNo] && !has) p.items=(p.items||[]).concat([itemId]);
      else if(!byChest[p.chestNo] && has) p.items=(p.items||[]).filter(function(id){return id!==itemId;});
    }
  });
  return participants;
}
function aiiCheckChange(cb, itemId){
  var chest=cb.getAttribute('data-chest');
  var label=document.getElementById('aii-row-'+chest);
  if(!label) return;
  var isOrig=cb.getAttribute('data-orig')==='1';
  if(cb.checked===isOrig){ label.style.background=''; return; }
  if(!cb.checked){
    label.style.background='rgba(0,210,140,.32)'; // unchecking an assigned item always succeeds
    return;
  }
  var virtualParticipants=_aiiVirtualParticipants(itemId);
  var idx=virtualParticipants.findIndex(function(p){return p.chestNo==chest;});
  if(idx<0) return;
  var p=virtualParticipants[idx];
  var err=validateEventLimits(p.items||[], idx, p.team, virtualParticipants);
  if(err){
    showUiAlert(err, function(){
      cb.checked=false;
      label.style.background='';
    });
    return;
  }
  label.style.background='rgba(0,210,140,.32)';
}
function _refreshParticipantsPageIfOpen(){
  if(currentPage==='participants') renderKeepScroll('participants',{tab:window._lastPartTab||'list'});
}
function aiiSave(itemId){
  var checkboxes=[].slice.call(document.querySelectorAll('#aii-list .aii-cb'));
  var participants=DB.participants();
  var changed=0;
  checkboxes.forEach(function(cb){
    var chest=cb.getAttribute('data-chest');
    var idx=participants.findIndex(function(p){return p.chestNo==chest;});
    if(idx<0) return;
    var p=participants[idx];
    var has=(p.items||[]).includes(itemId);
    if(cb.checked && !has){ p.items=(p.items||[]).concat([itemId]); changed++; }
    else if(!cb.checked && has){ p.items=(p.items||[]).filter(function(id){return id!==itemId;}); changed++; }
  });
  if(!changed) return toast('No changes to save');
  DB.saveParticipants(participants);
  toast('Assignments saved!');
  aiiLoadParticipants();
  _refreshParticipantsPageIfOpen();
}

// ---------- Method: Grid View ----------
function showAssignGrid(){
  var sections=DB.sections();
  if(!sections.length) return toast('Add a Section first','error');
  showModal('<div class="modal-handle"></div>'+
    '<button class="modal-close-btn" onclick="closeModal()">&times;</button>'+
    '<div class="modal-title">Assign Items &middot; Grid View</div>'+
    '<div style="font-size:.78rem;color:var(--text3);margin-bottom:12px">Pick a Section &amp; optional Team, then tick any cell in the table. Best viewed on a tablet/desktop screen.</div>'+
    _sdFieldHTML('aigSec','Section','Type to search section...','')+
    '<div class="team-only">'+_sdFieldHTML('aigTeam','Team (optional)','Type to search team, leave blank for all...','')+'</div>'+
    '<button class="btn btn-primary mt-6" onclick="aigLoadGrid()">Load Grid</button>'+
    '<div id="aig-grid-wrap" style="margin-top:12px"></div>'+
    '<button class="btn btn-secondary mt-10" onclick="closeModal()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg> Done</button>',
    {saveCallback: aigSaveAndClose}
  );
}
function aigSaveAndClose(){
  var section=(document.getElementById('aigSec_hid')||{}).value||'';
  if(section && document.querySelector('#aig-grid-wrap .aig-cb')){ aigSaveGrid(); }
  _closeModalClean();
}
function aigSec_search(q){ _sdSearch('aigSec_q','aigSec_res','aigSec_hid','aigSec_clear',DB.sections(),'aigSec_select'); }
function aigSec_blur(){ _sdBlur('aigSec_q','aigSec_res','aigSec_hid',DB.sections()); }
function aigSec_select(el){ _sdSelectVal('aigSec_res','aigSec_q','aigSec_hid','aigSec_clear',el.getAttribute('data-val')); }
function aigSec_clear(){ _sdSelectVal('aigSec_res','aigSec_q','aigSec_hid','aigSec_clear',''); }
function aigTeam_search(q){ _sdSearch('aigTeam_q','aigTeam_res','aigTeam_hid','aigTeam_clear',DB.teams().map(function(t){return t.name;}),'aigTeam_select'); }
function aigTeam_blur(){ _sdBlur('aigTeam_q','aigTeam_res','aigTeam_hid',DB.teams().map(function(t){return t.name;})); }
function aigTeam_select(el){ _sdSelectVal('aigTeam_res','aigTeam_q','aigTeam_hid','aigTeam_clear',el.getAttribute('data-val')); }
function aigTeam_clear(){ _sdSelectVal('aigTeam_res','aigTeam_q','aigTeam_hid','aigTeam_clear',''); }
function aigLoadGrid(){
  var section=(document.getElementById('aigSec_hid')||{}).value||'';
  var team=(document.getElementById('aigTeam_hid')||{}).value||'';
  var w=document.getElementById('aig-grid-wrap');
  if(!section) return toast('Select a Section first','error');
  var participants=DB.participants().filter(function(p){return p.section===section && (!team||p.team===team);})
    .sort(function(a,b){return a.chestNo-b.chestNo;});
  var items=DB.items().filter(function(i){return i.type!=='group' && (i.section===section || isOpenSection(i.section));});
  if(!participants.length) return toast('No participants found for this filter','error');
  if(!items.length) return toast('No individual items in this section','error');
  var thead='<th style="position:sticky;left:0;background:var(--card);z-index:2;text-align:left;padding:8px;font-size:.72rem;min-width:150px;border-bottom:1px solid var(--border)">Participant</th>'
    +items.map(function(it){var isOpenIt=it.section!==section&&isOpenSection(it.section);return '<th title="'+it.name+(isOpenIt?' (Open — '+it.section+')':'')+'" style="padding:8px 4px 10px;font-size:.7rem;font-weight:700;width:34px;min-width:34px;max-width:34px;border-bottom:1px solid var(--border);color:'+(isOpenIt?'var(--blue)':'var(--text2)')+';writing-mode:vertical-rl;transform:rotate(180deg);text-orientation:mixed;white-space:nowrap;text-align:left">'+it.name+'</th>';}).join('');
  var rows=participants.map(function(p){
    var cells=items.map(function(it){
      var checked=(p.items||[]).includes(it.id);
      return '<td id="aig-td-'+p.chestNo+'-'+it.id+'" style="text-align:center;padding:4px;border-bottom:1px solid var(--border);transition:background .15s"><input type="checkbox" id="aig-cb-'+p.chestNo+'-'+it.id+'" class="aig-cb" data-chest="'+p.chestNo+'" data-item="'+it.id+'" data-orig="'+(checked?'1':'0')+'"'+(checked?' checked':'')+' onchange="aigCheckChange(this)" style="width:16px;height:16px;accent-color:var(--accent)"></td>';
    }).join('');
    return '<tr><td style="position:sticky;left:0;background:var(--card);padding:8px;font-size:.76rem;white-space:nowrap;border-bottom:1px solid var(--border)">#'+p.chestNo+' '+p.name+'</td>'+cells+'</tr>';
  }).join('');
  w.innerHTML='<div style="overflow-x:auto;border:1px solid var(--border);border-radius:10px"><table style="border-collapse:collapse;width:max-content"><thead><tr>'+thead+'</tr></thead><tbody>'+rows+'</tbody></table></div>'
    +'<button class="btn btn-primary mt-10" id="aig-save-btn" onclick="aigSaveGrid()">Save All</button>'
    +'<div id="aig-preview-wrap"></div>';
  window._aigItemIds=items.map(function(it){return it.id;});
  _attachDirtyListeners();
}
function _aigVirtualParticipants(){
  var participants=DB.participants().map(function(p){return Object.assign({},p,{items:(p.items||[]).slice()});});
  var gridItemIds=window._aigItemIds||[];
  var cbs=[].slice.call(document.querySelectorAll('#aig-grid-wrap .aig-cb'));
  var byChest={};
  cbs.forEach(function(c){
    var chest=c.getAttribute('data-chest');
    byChest[chest]=byChest[chest]||{};
    byChest[chest][c.getAttribute('data-item')]=c.checked;
  });
  participants.forEach(function(p){
    if(byChest[p.chestNo]!==undefined){
      var kept=(p.items||[]).filter(function(id){return gridItemIds.indexOf(id)<0;});
      var added=gridItemIds.filter(function(id){return byChest[p.chestNo][String(id)];});
      p.items=kept.concat(added);
    }
  });
  return participants;
}
function aigCheckChange(cb){
  var chest=cb.getAttribute('data-chest');
  var isOrig=cb.getAttribute('data-orig')==='1';
  var td=document.getElementById('aig-td-'+chest+'-'+cb.getAttribute('data-item'));
  if(cb.checked===isOrig){ if(td) td.style.background=''; return; }
  if(!cb.checked){ if(td) td.style.background='rgba(0,210,140,.32)'; return; } // unchecking always succeeds
  var virtualParticipants=_aigVirtualParticipants();
  var idx=virtualParticipants.findIndex(function(p){return p.chestNo==chest;});
  if(idx<0) return;
  var p=virtualParticipants[idx];
  var err=validateEventLimits(p.items||[], idx, p.team, virtualParticipants);
  if(err){
    showUiAlert(err, function(){
      cb.checked=false;
      if(td) td.style.background='';
    });
    return;
  }
  if(td) td.style.background='rgba(0,210,140,.32)';
}
function aigSaveGrid(){
  var checkboxes=[].slice.call(document.querySelectorAll('#aig-grid-wrap .aig-cb'));
  var participants=DB.participants();
  var gridItemIds=window._aigItemIds||[];
  var byChest={};
  checkboxes.forEach(function(cb){
    var chest=cb.getAttribute('data-chest');
    byChest[chest]=byChest[chest]||{};
    byChest[chest][cb.getAttribute('data-item')]=cb.checked;
  });
  var changed=0;
  Object.keys(byChest).forEach(function(chest){
    var idx=participants.findIndex(function(p){return p.chestNo==chest;});
    if(idx<0) return;
    var p=participants[idx];
    var current=(p.items||[]).slice();
    var kept=current.filter(function(id){return gridItemIds.indexOf(id)<0;});
    var added=gridItemIds.filter(function(id){return byChest[chest][String(id)];});
    var newItems=kept.concat(added);
    var currentGridSet=current.filter(function(id){return gridItemIds.indexOf(id)>=0;}).sort();
    var addedSorted=added.slice().sort();
    if(JSON.stringify(currentGridSet)===JSON.stringify(addedSorted)) return; // no change for this participant
    p.items=newItems; changed++;
  });
  if(!changed) return toast('No changes to save');
  DB.saveParticipants(participants);
  toast('Grid saved!');
  aigLoadGrid();
  _refreshParticipantsPageIfOpen();
}

// ---------- Method: Groups Grid (for Group Items) ----------
function showAssignGroupsGrid(){
  var groupSections=DB.sections().filter(function(s){return DB.items().some(function(i){return i.type==='group'&&i.section===s;});});
  if(!groupSections.length) return toast('No Group Items yet. Add a Group-type item first!','error');
  showModal('<div class="modal-handle"></div>'+
    '<button class="modal-close-btn" onclick="closeModal()">&times;</button>'+
    '<div class="modal-title">Assign Items &middot; Groups Grid</div>'+
    '<div style="font-size:.78rem;color:var(--text3);margin-bottom:12px">Pick a Section &amp; optional Team, then tick any cell to register a Group (like "Salim &amp; Party") for a Group Item.</div>'+
    _sdFieldHTML('aggSec','Section','Type to search section...','')+
    '<div class="team-only">'+_sdFieldHTML('aggTeam','Team (optional)','Type to search team, leave blank for all...','')+'</div>'+
    '<button class="btn btn-primary mt-6" onclick="aggLoadGrid()">Load Grid</button>'+
    '<div id="agg-grid-wrap" style="margin-top:12px"></div>'+
    '<button class="btn btn-secondary mt-10" onclick="closeModal()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg> Done</button>',
    {saveCallback: aggSaveAndClose}
  );
}
function _aggGroupSections(){ return DB.sections().filter(function(s){return DB.items().some(function(i){return i.type==='group'&&i.section===s;});}); }
function aggSaveAndClose(){
  var section=(document.getElementById('aggSec_hid')||{}).value||'';
  if(section && document.querySelector('#agg-grid-wrap .agg-cb')){ aggSaveGrid(); }
  _closeModalClean();
}
function aggSec_search(q){ _sdSearch('aggSec_q','aggSec_res','aggSec_hid','aggSec_clear',_aggGroupSections(),'aggSec_select'); }
function aggSec_blur(){ _sdBlur('aggSec_q','aggSec_res','aggSec_hid',_aggGroupSections()); }
function aggSec_select(el){ _sdSelectVal('aggSec_res','aggSec_q','aggSec_hid','aggSec_clear',el.getAttribute('data-val')); }
function aggSec_clear(){ _sdSelectVal('aggSec_res','aggSec_q','aggSec_hid','aggSec_clear',''); }
function aggTeam_search(q){ _sdSearch('aggTeam_q','aggTeam_res','aggTeam_hid','aggTeam_clear',DB.teams().map(function(t){return t.name;}),'aggTeam_select'); }
function aggTeam_blur(){ _sdBlur('aggTeam_q','aggTeam_res','aggTeam_hid',DB.teams().map(function(t){return t.name;})); }
function aggTeam_select(el){ _sdSelectVal('aggTeam_res','aggTeam_q','aggTeam_hid','aggTeam_clear',el.getAttribute('data-val')); }
function aggTeam_clear(){ _sdSelectVal('aggTeam_res','aggTeam_q','aggTeam_hid','aggTeam_clear',''); }
function aggLoadGrid(){
  var section=(document.getElementById('aggSec_hid')||{}).value||'';
  var team=(document.getElementById('aggTeam_hid')||{}).value||'';
  var w=document.getElementById('agg-grid-wrap');
  if(!section) return toast('Select a Section first','error');
  var groups=DB.groups().filter(function(g){return g.section===section && (!team||g.team===team);})
    .sort(function(a,b){return a.groupChestNo-b.groupChestNo;});
  var items=DB.items().filter(function(i){return i.type==='group' && (i.section===section || isOpenSection(i.section));});
  if(!items.length) return toast('No group items in this section','error');
  if(!groups.length) return toast('No groups found for this filter. Create one via By Item, or Participants \u2192 Groups tab.','error');
  var thead='<th class="team-only" style="position:sticky;left:0;background:var(--card);z-index:2;text-align:left;padding:8px;font-size:.72rem;min-width:150px;border-bottom:1px solid var(--border)">Group</th>'
    +items.map(function(it){var isOpenIt=it.section!==section&&isOpenSection(it.section);return '<th title="'+it.name+(isOpenIt?' (Open — '+it.section+')':'')+'" style="padding:8px 4px 10px;font-size:.7rem;font-weight:700;width:34px;min-width:34px;max-width:34px;border-bottom:1px solid var(--border);color:'+(isOpenIt?'var(--blue)':'var(--text2)')+';writing-mode:vertical-rl;transform:rotate(180deg);text-orientation:mixed;white-space:nowrap;text-align:left">'+it.name+'</th>';}).join('');
  var rows=groups.map(function(g){
    var cells=items.map(function(it){
      var checked=(g.itemIds||[]).includes(it.id);
      return '<td id="agg-td-'+g.id+'-'+it.id+'" style="text-align:center;padding:4px;border-bottom:1px solid var(--border);transition:background .15s"><input type="checkbox" id="agg-cb-'+g.id+'-'+it.id+'" class="agg-cb" data-gid="'+g.id+'" data-item="'+it.id+'" data-orig="'+(checked?'1':'0')+'"'+(checked?' checked':'')+' onchange="aggCheckChange(this)" style="width:16px;height:16px;accent-color:var(--accent)"></td>';
    }).join('');
    return '<tr><td style="position:sticky;left:0;background:var(--card);padding:8px;font-size:.76rem;white-space:nowrap;border-bottom:1px solid var(--border)">#'+g.groupChestNo+' '+g.name+'</td>'+cells+'</tr>';
  }).join('');
  w.innerHTML='<div style="overflow-x:auto;border:1px solid var(--border);border-radius:10px"><table style="border-collapse:collapse;width:max-content"><thead><tr>'+thead+'</tr></thead><tbody>'+rows+'</tbody></table></div>'
    +'<button class="btn btn-primary mt-10" id="agg-save-btn" onclick="aggSaveGrid()">Save All</button>'
    +'<div id="agg-preview-wrap"></div>';
  window._aggItemIds=items.map(function(it){return it.id;});
  _attachDirtyListeners();
}
function aggCheckChange(cb){
  var gid=cb.getAttribute('data-gid'), itemId=cb.getAttribute('data-item');
  var td=document.getElementById('agg-td-'+gid+'-'+itemId);
  var isOrig=cb.getAttribute('data-orig')==='1';
  if(td) td.style.background = cb.checked===isOrig ? '' : 'rgba(0,210,140,.32)';
}
function aggSaveGrid(){
  var checkboxes=[].slice.call(document.querySelectorAll('#agg-grid-wrap .agg-cb'));
  var groups=DB.groups();
  var gridItemIds=window._aggItemIds||[];
  var byGid={};
  checkboxes.forEach(function(cb){
    var gid=cb.getAttribute('data-gid');
    byGid[gid]=byGid[gid]||{};
    byGid[gid][cb.getAttribute('data-item')]=cb.checked;
  });
  var changed=0;
  Object.keys(byGid).forEach(function(gid){
    var idx=groups.findIndex(function(g){return g.id==gid;});
    if(idx<0) return;
    var g=groups[idx];
    var current=(g.itemIds||[]).slice();
    var kept=current.filter(function(id){return gridItemIds.indexOf(id)<0;});
    var added=gridItemIds.filter(function(id){return byGid[gid][String(id)];});
    var newItemIds=kept.concat(added);
    var currentGridSet=current.filter(function(id){return gridItemIds.indexOf(id)>=0;}).sort();
    var addedSorted=added.slice().sort();
    if(JSON.stringify(currentGridSet)===JSON.stringify(addedSorted)) return; // no change for this group
    g.itemIds=newItemIds;
    if(!g.itemId || (gridItemIds.indexOf(g.itemId)>=0 && newItemIds.indexOf(g.itemId)<0)) g.itemId=newItemIds[0]||null;
    changed++;
  });
  if(!changed) return toast('No changes to save');
  DB.saveGroups(groups);
  toast('Groups grid saved!');
  aggLoadGrid();
  _refreshParticipantsPageIfOpen();
}

function deleteParticipant(chestNo){
  var p=DB.participants().find(function(x){return x.chestNo==chestNo;});
  var items=DB.items(), marks=DB.marks();
  var pItems=(p&&p.items||[]).map(function(id){var it=items.find(function(x){return x.id===id;});return it?it.name:'';}).filter(Boolean);
  var pMarks=marks.filter(function(m){return m.chestNo==chestNo&&m.total>0;});
  var details='';
  if(pItems.length) details+='<div style="margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg> <b>'+pItems.length+'</b> item registration'+(pItems.length>1?'s':'')+(pItems.length<=3?' ('+pItems.join(', ')+')':'')+'</div>';
  if(pMarks.length) details+='<div style="margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7 2 14a3 3 0 0 0 6 0Z"/><path d="M19 7l-3 7a3 3 0 0 0 6 0Z"/></svg> <b>'+pMarks.length+'</b> mark record'+(pMarks.length>1?'s':'')+'</div>';
  showModal('<div style="text-align:center;padding:8px">'
    +'<div style="font-size:2.5rem;margin-bottom:10px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></div>'
    +'<div style="font-size:1rem;font-weight:800;margin-bottom:4px">Delete Participant?</div>'
    +'<div style="font-size:.88rem;color:var(--accent);font-weight:700;margin-bottom:12px">'+(p?p.name:'#'+chestNo)+'</div>'
    +(details?'<div style="background:rgba(255,71,87,.08);border:1px solid rgba(255,71,87,.3);border-radius:10px;padding:12px;text-align:left;font-size:.8rem;color:var(--text2);margin-bottom:14px">'
      +'<div style="font-weight:700;color:var(--red);margin-bottom:8px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg> The following will also be deleted:</div>'
      +details+'</div>':
      '<div style="font-size:.82rem;color:var(--text3);margin-bottom:14px">This action cannot be undone.</div>')
    +'<div style="display:flex;gap:8px">'
    +'<button class="btn btn-danger" style="flex:1" onclick="confirmDeleteParticipant('+chestNo+')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg> Delete</button>'
    +'<button class="btn btn-secondary" style="flex:1" onclick="closeModal()">Cancel</button>'
    +'</div></div>');
}
function confirmDeleteParticipant(chestNo){
  var participants=DB.participants().filter(function(p){return p.chestNo!=chestNo;});
  DB.saveParticipants(participants); _closeModalClean(); toast('Deleted!'); renderKeepScroll('participants',{tab:window._lastPartTab||'list'});
}

function filterParticipants(q,section){
  filterParticipantList(q, section||'All');
}

function renderCodes(data){
  data=data||{};
  var items=DB.items(),participants=DB.participants(),marks=DB.marks(),groups=DB.groups();
  var q=(data.q||window._codeSearch||'').toLowerCase();
  var flt=data.filter||window._codeFlt||'all';
  window._codeFlt=flt;

  function hasParticipants(item){
    return item.type==='group'?groups.some(function(g){return g.itemId===item.id;}):participants.some(function(p){return (p.items||[]).includes(item.id);});
  }
  function allAssigned(item){
    var itemP=item.type==='group'
      ?groups.filter(function(g){return g.itemId===item.id;})
      :participants.filter(function(p){return (p.items||[]).includes(item.id);});
    if(!itemP.length) return false;
    var im=marks.filter(function(m){return m.itemId===item.id;});
    return itemP.every(function(p){var cn=item.type==='group'?p.groupChestNo:p.chestNo;var m=im.find(function(mk){return mk.chestNo===cn;});return m&&m.codeLetter&&m.codeLetter!=='?';});
  }

  var baseItems=items.filter(hasParticipants);
  var assignedCnt=baseItems.filter(allAssigned).length;
  var unassignedCnt=baseItems.filter(function(i){return !allAssigned(i);}).length;

  var itemsWithP=baseItems.filter(function(item){
    if(flt==='assigned') return allAssigned(item);
    if(flt==='unassigned') return !allAssigned(item);
    return true;
  }).filter(function(item){return !q||item.name.toLowerCase().includes(q);});

  var fltBtns='<div style="display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap">'
    +'<button class="btn btn-sm '+(flt==='all'?'btn-primary':'btn-secondary')+'" onclick="render(\'codes\',{filter:\'all\'})">All ('+baseItems.length+')</button>'
    +'<button class="btn btn-sm '+(flt==='assigned'?'btn-primary':'btn-secondary')+'" onclick="render(\'codes\',{filter:\'assigned\'})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Assigned ('+assignedCnt+')</button>'
    +'<button class="btn btn-sm '+(flt==='unassigned'?'btn-primary':'btn-secondary')+'" style="color:'+(flt==='unassigned'?'':'#f0a500')+'" onclick="render(\'codes\',{filter:\'unassigned\'})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg> Missing ('+unassignedCnt+')</button>'
    +'</div>';

  var srch='<div style="display:flex;gap:8px;margin-bottom:12px;position:relative">'
    +'<input class="form-input" id="code-search-inp" style="flex:1;margin-bottom:0;padding-right:36px" placeholder="Search items..." value="'+(data.q||window._codeSearch||'')+'" oninput="window._codeSearch=this.value;filterCodesList(this.value)">'
    +'<button id="code-clear-btn" onclick="window._codeSearch=\'\';document.getElementById(\'code-search-inp\').value=\'\';filterCodesList(\'\')" style="display:'+(data.q||window._codeSearch?'':'none')+';position:absolute;right:90px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text3);font-size:1.1rem;cursor:pointer;padding:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>'
    +'<button class="btn btn-primary btn-sm" onclick="navigate(\'codeDetailed\')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg> Detail</button></div>';
  if(!itemsWithP.length) return srch+fltBtns+'<div style="text-align:center;padding:30px;color:var(--text3)">No items found</div>';
  return srch+fltBtns+'<div id="codes-list">'+itemsWithP.map(function(item){
    var itemP=item.type==='group'
      ?groups.filter(function(g){return g.itemId===item.id;}).map(function(g){return {chestNo:g.groupChestNo,name:g.name,team:g.team,section:g.section};})
      :participants.filter(function(p){return (p.items||[]).includes(item.id);});
    var im=marks.filter(function(m){return m.itemId===item.id;});
    var hasMarks=im.some(function(m){return m.total>0;});
    // allOk: true if every participant has a real code OR is marked absent ('?')
    var allOk=itemP.every(function(p){var m=im.find(function(mk){return mk.chestNo===p.chestNo;});return m&&m.codeLetter;});
    var absentCount=itemP.filter(function(p){var m=im.find(function(mk){return mk.chestNo===p.chestNo;});return m&&m.codeLetter==='?';}).length;
    return '<div class="list-item" style="flex-direction:column;align-items:stretch;padding:0;overflow:hidden;margin-bottom:8px">'
      +'<div style="display:flex;align-items:center;gap:12px;padding:10px 14px;cursor:pointer" onclick="_openCodeModal('+item.id+')">'
      +'<div class="list-avatar" style="background:'+(allOk?'var(--green)':'var(--accent)')+'22;color:'+(allOk?'var(--green)':'var(--accent)')+';font-size:.7rem;font-weight:800;flex-shrink:0">'+(item.code||'?')+'</div>'
      +'<div class="list-info" style="min-width:0"><div class="list-title" style="font-size:.85rem">'+item.name+'</div>'
      +'<div style="font-size:.7rem;color:var(--text3)">'+item.section+' &middot; '+itemP.length+' participants'+(allOk?(absentCount?' &middot; <span style="color:var(--green)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Assigned</span> &middot; <span style="color:#ff7070">'+absentCount+' absent</span>':' &middot; <span style="color:var(--green)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> All assigned</span>'):' &middot; <span style="color:#f0a500"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg> Missing</span>')+'</div></div>'
      +'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;color:var(--text3)"><polyline points="6 9 12 15 18 9"/></svg>'
      +'</div>'
      +'</div>';
  }).join('')+'</div>';
}

function filterCodesList(q){
  q=(q||'').toLowerCase().trim();
  var cb=document.getElementById('code-clear-btn');
  if(cb) cb.style.display=q?'':'none';
  var el=document.getElementById('codes-list');
  if(!el) return;
  var cards=el.children;
  for(var i=0;i<cards.length;i++){
    var titleEl=cards[i].querySelector('.list-title');
    var text=titleEl?titleEl.textContent.toLowerCase():'';
    cards[i].style.display=(!q||text.includes(q))?'':'none';
  }
}

function renderCodeDetailed(data){
  data=data||{};
  var flt=data.flt||window._cdFlt||'all';
  window._cdFlt=flt;
  var items=DB.items(), participants=DB.participants(), marks=DB.marks(), groups=DB.groups();

  function hasParticipants(item){
    return item.type==='group'
      ?groups.some(function(g){return g.itemId===item.id;})
      :participants.some(function(p){return (p.items||[]).includes(item.id);});
  }
  var allWithP=items.filter(hasParticipants);
  if(!allWithP.length) return '<div style="text-align:center;padding:30px;color:var(--text3)">No data yet</div>';

  var onStage=allWithP.filter(function(i){return i.type!=='group'&&i.isStage;});
  var offStage=allWithP.filter(function(i){return i.type!=='group'&&!i.isStage;});
  var grpItems=allWithP.filter(function(i){return i.type==='group';});

  var filteredItems=flt==='stage'?onStage:flt==='offstage'?offStage:flt==='group'?grpItems:allWithP;

  var tabs='<div class="tabs" style="margin-bottom:12px">'
    +'<div class="tab '+(flt==='all'?'active':'')+'" onclick="window._cdFlt=\'all\';navigate(\'codeDetailed\')">All ('+allWithP.length+')</div>'
    +'<div class="tab '+(flt==='stage'?'active':'')+'" onclick="window._cdFlt=\'stage\';navigate(\'codeDetailed\')">On-Stage ('+onStage.length+')</div>'
    +'<div class="tab '+(flt==='offstage'?'active':'')+'" onclick="window._cdFlt=\'offstage\';navigate(\'codeDetailed\')">Off-Stage ('+offStage.length+')</div>'
    +(grpItems.length?'<div class="tab '+(flt==='group'?'active':'')+'" onclick="window._cdFlt=\'group\';navigate(\'codeDetailed\')">Group ('+grpItems.length+')</div>':'')
    +'</div>';

  var ps=getPrintSize();
  var toolbar='<div style="display:flex;justify-content:flex-end;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap">'
    +'<div style="display:flex;gap:4px;background:var(--bg3);padding:3px;border-radius:8px">'
    +'<span onclick="setPrintSize(\'normal\')" style="padding:4px 10px;border-radius:6px;font-size:.7rem;font-weight:700;cursor:pointer;'+(ps==='normal'?'background:var(--accent);color:#fff':'color:var(--text3)')+'">Normal</span>'
    +'<span onclick="setPrintSize(\'big\')" style="padding:4px 10px;border-radius:6px;font-size:.7rem;font-weight:700;cursor:pointer;'+(ps!=='normal'?'background:var(--accent);color:#fff':'color:var(--text3)')+'">Big</span>'
    +'</div>'
    +'<button class="btn btn-primary btn-sm" onclick="printCodeDetailedFiltered()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg> Print '+(flt==='all'?'All':'Filtered')+'</button>'
    +'</div>';

  if(!filteredItems.length) return tabs+toolbar+'<div style="text-align:center;padding:30px;color:var(--text3)">No items in this category</div>';

  var cards=filteredItems.map(function(item){
    var isGrp=item.type==='group';
    var itemP=isGrp
      ?groups.filter(function(g){return g.itemId===item.id;}).map(function(g){return {chestNo:g.groupChestNo,name:g.name,team:g.team,section:g.section};})
      :participants.filter(function(p){return (p.items||[]).includes(item.id);});
    var itemMarks=marks.filter(function(m){return m.itemId===item.id;});
    var sorted=itemP.map(function(p){return {p:p,m:itemMarks.find(function(m){return m.chestNo===p.chestNo;})};})
      .sort(function(a,b){return (a.m&&a.m.codeLetter?a.m.codeLetter:'').localeCompare(b.m&&b.m.codeLetter?b.m.codeLetter:'');});
    var stagePill=isGrp
      ?'<span class="badge badge-blue" style="font-size:.6rem">Group</span>'
      :item.isStage
        ?'<span class="badge badge-orange" style="font-size:.6rem">On-Stage</span>'
        :'<span class="badge badge-green" style="font-size:.6rem">Off-Stage</span>';
    var rows=sorted.map(function(x){
      var p=x.p, m=x.m;
      return '<tr style="height:36px">'
        +'<td><b style="color:var(--accent);font-size:1.1rem">'+(m&&m.codeLetter?m.codeLetter:'?')+'</b></td>'
        +'<td style="font-weight:600">#'+p.chestNo+'</td>'
        +'<td>'+p.name+'</td>'
        +'<td class="team-only" style="font-size:.78rem">'+p.team+'</td>'
        +'<td><div style="border-bottom:1px solid var(--border);height:20px;margin:6px 10px"></div></td>'
        +'</tr>';
    }).join('');
    return '<div class="card">'
      +'<div style="margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:8px;flex-wrap:wrap">'
      +'<div><div style="font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:var(--text3);margin-bottom:3px">'+item.section+'</div>'
      +'<div style="font-weight:800;color:var(--gold);font-size:1rem">'+item.name+'</div></div>'
      +stagePill+'</div>'
      +'<div style="overflow-x:auto"><table class="code-table" style="min-width:420px">'
      +'<tr><th style="width:55px">Code</th><th style="width:85px">Chest No.</th><th>Name</th><th class="team-only">Group / Team</th><th style="width:110px;text-align:center">Signature</th></tr>'
      +rows
      +'</table></div></div>';
  }).join('');

  return tabs+toolbar+cards;
}

function printCodeDetailedFiltered(){
  var flt=window._cdFlt||'all';
  var items=DB.items(), participants=DB.participants(), marks=DB.marks(), groups=DB.groups(), cfg=DB.config();
  var PS=PSZ();

  function hasParticipants(item){
    return item.type==='group'
      ?groups.some(function(g){return g.itemId===item.id;})
      :participants.some(function(p){return (p.items||[]).includes(item.id);});
  }
  var allWithP=items.filter(hasParticipants);
  var onStage=allWithP.filter(function(i){return i.type!=='group'&&i.isStage;});
  var offStage=allWithP.filter(function(i){return i.type!=='group'&&!i.isStage;});
  var grpItems=allWithP.filter(function(i){return i.type==='group';});
  var targetItems=flt==='stage'?onStage:flt==='offstage'?offStage:flt==='group'?grpItems:allWithP;

  var titleMap={stage:'On-Stage Events',offstage:'Off-Stage Events',group:'Group Events',all:'All Events'};
  var html=printHeader(cfg)+'<h2><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg> Code List Detailed &mdash; '+titleMap[flt]+'</h2>';

  targetItems.forEach(function(item){
    var isGrp=item.type==='group';
    var itemP=isGrp
      ?groups.filter(function(g){return g.itemId===item.id;}).map(function(g){return {chestNo:g.groupChestNo,name:g.name,team:g.team,section:g.section};})
      :participants.filter(function(p){return (p.items||[]).includes(item.id);});
    var itemMarks=marks.filter(function(m){return m.itemId===item.id;});
    var rows=itemP
      .filter(function(p){var me=itemMarks.find(function(m){return m.chestNo===p.chestNo;});return !(me&&me.codeLetter==='?');})
      .map(function(p){var me=itemMarks.find(function(m){return m.chestNo===p.chestNo;});return {p:p,code:me&&me.codeLetter&&me.codeLetter!=='?'?me.codeLetter:''};})
      .sort(function(a,b){if(a.code&&!b.code)return -1;if(!a.code&&b.code)return 1;return a.code.localeCompare(b.code);});
    if(!rows.length) return;
    html+='<div style="page-break-inside:avoid;margin-bottom:'+PS.blockBottomMargin+'">'
      +'<div style="padding-bottom:7px;border-bottom:'+PS.secBorder+' solid #f0a500;margin-bottom:'+PS.secBottomMargin+'">'
      +'<div style="font-size:'+PS.sectionLbl+';font-weight:900;text-transform:uppercase;letter-spacing:1.5px;color:#f0a500;margin-bottom:2px">'+item.section+'</div>'
      +'<div style="font-size:'+PS.itemNameSm+';font-weight:900;color:#1a0d30">'+item.name+'</div>'
      +'<div style="font-size:'+PS.countLbl+';font-weight:800;color:#222;margin-top:2px">'+rows.length+' participant'+(rows.length!==1?'s':'')+(item.code?' &middot; Code: <b>'+item.code+'</b>':'')+'</div>'
      +'</div>'
      +'<table style="width:100%;border-collapse:collapse;font-size:'+PS.table+'">'
      +'<thead><tr style="background:#1a0d30;color:#fff">'
      +'<th style="padding:'+PS.hdrPad+';width:8%">Code</th>'
      +'<th style="padding:'+PS.hdrPad+';width:13%;text-align:center">Chest No.</th>'
      +'<th style="padding:'+PS.hdrPad+';width:28%">Name</th>'
      +'<th class="team-only" style="padding:'+PS.hdrPad+';width:26%">Team / Group</th>'
      +'<th style="padding:'+PS.hdrPad+';width:25%;text-align:center">Signature</th>'
      +'</tr></thead><tbody>'
      +rows.map(function(r,ri){
        return '<tr style="background:'+(ri%2===0?'#fff':'#f5f3ff')+'">'
          +'<td style="padding:'+PS.cellPad+';font-size:'+PS.codeSm+';font-weight:900;color:#000;height:'+PS.rowH+'">'+r.code+'</td>'
          +'<td style="padding:'+PS.cellPad+';text-align:center;font-weight:800;color:#222">#'+r.p.chestNo+_openSecSuffix(item,r.p.section)+'</td>'
          +'<td style="padding:'+PS.cellPad+';font-weight:800;color:#000">'+r.p.name+'</td>'
          +'<td class="team-only" style="padding:'+PS.cellPad+';font-size:'+PS.countLbl+';font-weight:800;color:#222">'+r.p.team+'</td>'
          +'<td style="padding:'+PS.cellPad+'">&nbsp;</td>'
          +'</tr>';
      }).join('')
      +'</tbody></table></div>';
  });
  openPrint(html);
}
function renderMarkSheetPage(data){
  data=data||{};
  var flt=data.flt||window._msFlt||'all';
  window._msFlt=flt;
  var items=DB.items(), participants=DB.participants(), groups=DB.groups();

  function hasParticipants(item){
    return item.type==='group'
      ?groups.some(function(g){return g.itemId===item.id;})
      :participants.some(function(p){return (p.items||[]).includes(item.id);});
  }
  var allWithP=items.filter(hasParticipants);
  if(!allWithP.length) return '<div style="text-align:center;padding:30px;color:var(--text3)">No data yet</div>';

  var onStage=allWithP.filter(function(i){return i.type!=='group'&&i.isStage;});
  var offStage=allWithP.filter(function(i){return i.type!=='group'&&!i.isStage;});
  var grpItems=allWithP.filter(function(i){return i.type==='group';});

  var filteredItems=flt==='stage'?onStage:flt==='offstage'?offStage:flt==='group'?grpItems:allWithP;

  var tabs='<div class="tabs" style="margin-bottom:12px">'
    +'<div class="tab '+(flt==='all'?'active':'')+'" onclick="window._msFlt=\'all\';navigate(\'markSheet\')">All ('+allWithP.length+')</div>'
    +'<div class="tab '+(flt==='stage'?'active':'')+'" onclick="window._msFlt=\'stage\';navigate(\'markSheet\')">On-Stage ('+onStage.length+')</div>'
    +'<div class="tab '+(flt==='offstage'?'active':'')+'" onclick="window._msFlt=\'offstage\';navigate(\'markSheet\')">Off-Stage ('+offStage.length+')</div>'
    +(grpItems.length?'<div class="tab '+(flt==='group'?'active':'')+'" onclick="window._msFlt=\'group\';navigate(\'markSheet\')">Group ('+grpItems.length+')</div>':'')
    +'</div>';

  var ps=getPrintSize();
  var toolbar='<div style="display:flex;justify-content:flex-end;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap">'
    +'<div style="display:flex;gap:4px;background:var(--bg3);padding:3px;border-radius:8px">'
    +'<span onclick="setPrintSize(\'normal\')" style="padding:4px 10px;border-radius:6px;font-size:.7rem;font-weight:700;cursor:pointer;'+(ps==='normal'?'background:var(--accent);color:#fff':'color:var(--text3)')+'">Normal</span>'
    +'<span onclick="setPrintSize(\'big\')" style="padding:4px 10px;border-radius:6px;font-size:.7rem;font-weight:700;cursor:pointer;'+(ps!=='normal'?'background:var(--accent);color:#fff':'color:var(--text3)')+'">Big</span>'
    +'</div>'
    +'<button class="btn btn-primary btn-sm" onclick="printMarkSheet()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg> Print '+(flt==='all'?'All':'Filtered')+'</button>'
    +'</div>';

  if(!filteredItems.length) return tabs+toolbar+'<div style="text-align:center;padding:30px;color:var(--text3)">No items in this category</div>';

  var cards=filteredItems.map(function(item){
    var isGrp=item.type==='group';
    var itemP=isGrp
      ?groups.filter(function(g){return g.itemId===item.id;})
      :participants.filter(function(p){return (p.items||[]).includes(item.id);});
    var stagePill=isGrp
      ?'<span class="badge badge-blue" style="font-size:.6rem">Group</span>'
      :item.isStage
        ?'<span class="badge badge-orange" style="font-size:.6rem">On-Stage</span>'
        :'<span class="badge badge-green" style="font-size:.6rem">Off-Stage</span>';
    return '<div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:10px">'
      +'<div><div style="font-size:.68rem;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:var(--text3);margin-bottom:3px">'+item.section+'</div>'
      +'<div style="font-weight:800;color:var(--gold);font-size:1rem">'+item.name+'</div>'
      +'<div style="font-size:.72rem;color:var(--text3);margin-top:2px">'+itemP.length+' participant'+(itemP.length!==1?'s':'')+'</div></div>'
      +stagePill+'</div>';
  }).join('');

  return tabs+toolbar+cards;
}

function printMarkSheet(){
  var flt=window._msFlt||'all';
  var cfg=DB.config(), participants=DB.participants(), items=DB.items(), marks=DB.marks(), groups=DB.groups();
  var nj=parseInt(cfg.maxJudges)||3;
  var PS=PSZ();
  function hasParticipants(item){
    return item.type==='group'
      ?groups.some(function(g){return g.itemId===item.id;})
      :participants.some(function(p){return (p.items||[]).includes(item.id);});
  }
  var allWithP=items.filter(hasParticipants);
  var onStage=allWithP.filter(function(i){return i.type!=='group'&&i.isStage;});
  var offStage=allWithP.filter(function(i){return i.type!=='group'&&!i.isStage;});
  var grpItems=allWithP.filter(function(i){return i.type==='group';});
  var targetItems=flt==='stage'?onStage:flt==='offstage'?offStage:flt==='group'?grpItems:allWithP;
  if(!targetItems.length){ toast('No items with participants to print','error'); return; }
  var titleMap={stage:'On-Stage Events',offstage:'Off-Stage Events',group:'Group Events',all:'All Events'};
  var html=printHeader(cfg)+'<h2><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3h12l4 4v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M8 10h8"/><path d="M8 14h8"/><path d="M8 18h5"/></svg> Mark Sheet &mdash; '+titleMap[flt]+'</h2>';
  targetItems.forEach(function(item){
    var isGrp=item.type==='group';
    var itemP=isGrp
      ?groups.filter(function(g){return g.itemId===item.id;}).map(function(g){return {chestNo:g.groupChestNo};})
      :participants.filter(function(p){return (p.items||[]).includes(item.id);});
    var itemMarks=marks.filter(function(m){return m.itemId===item.id;});
    var rows=itemP
      .filter(function(p){var me=itemMarks.find(function(m){return m.chestNo===p.chestNo;});return !(me&&me.codeLetter==='?');})
      .map(function(p){var me=itemMarks.find(function(m){return m.chestNo===p.chestNo;});return {code:me&&me.codeLetter&&me.codeLetter!=='?'?me.codeLetter:''};})
      .sort(function(a,b){if(a.code&&!b.code)return -1;if(!a.code&&b.code)return 1;return a.code.localeCompare(b.code);});
    if(!rows.length) return;
    var markColWidth=Math.max(10,Math.floor(60/nj));
    var markHead='';
    for(var ji=0;ji<nj;ji++){
      markHead+='<th style="padding:'+PS.hdrPad+';width:'+markColWidth+'%;text-align:center;font-size:'+PS.markHead+'">Mark'+(nj>1?' '+(ji+1):'')+'</th>';
    }
    var judgeSignBlock='';
    for(var jb=0;jb<nj;jb++){
      judgeSignBlock+='<div style="display:flex;gap:24px;margin-top:'+(jb===0?22:16)+'px">'
        +'<div style="flex:1;border-top:'+PS.judgeBorder+' solid #000;padding-top:6px;font-size:'+PS.judgeLbl+';font-weight:800;color:#000">'+(nj>1?'Judge '+(jb+1)+' ':'Judge ')+'Name</div>'
        +'<div style="flex:1;border-top:'+PS.judgeBorder+' solid #000;padding-top:6px;font-size:'+PS.judgeLbl+';font-weight:800;color:#000">Signature</div>'
        +'</div>';
    }
    html+='<div style="page-break-inside:avoid;margin-bottom:'+PS.blockBottomMargin+'">'
      +'<div style="padding-bottom:8px;border-bottom:'+PS.secBorder+' solid #f0a500;margin-bottom:'+PS.secBottomMargin+'">'
      +'<div style="font-size:'+PS.sectionLbl+';font-weight:900;text-transform:uppercase;letter-spacing:1.5px;color:#f0a500;margin-bottom:2px">'+item.section+'</div>'
      +'<div style="font-size:'+PS.itemNameSm+';font-weight:900;color:#1a0d30">'+item.name+(item.code?' &middot; Code: <b>'+item.code+'</b>':'')+'</div>'
      +'<div style="font-size:'+PS.countLbl+';font-weight:800;color:#222;margin-top:2px">'+rows.length+' participant'+(rows.length!==1?'s':'')+'</div>'
      +'</div>'
      +'<table style="width:100%;border-collapse:collapse;font-size:'+PS.table+'">'
      +'<thead><tr style="background:#1a0d30;color:#fff">'
      +'<th style="padding:'+PS.hdrPad+';width:'+(100-markColWidth*nj)+'%;font-size:'+PS.markHead+'">Code</th>'
      +markHead
      +'</tr></thead><tbody>'
      +rows.map(function(r,ri){
        var jCells='';
        for(var ji=0;ji<nj;ji++){ jCells+='<td style="padding:'+PS.cellPad+';text-align:center;border-left:1px solid #ddd;height:'+PS.rowH+'">&nbsp;</td>'; }
        return '<tr style="background:'+(ri%2===0?'#fff':'#f5f3ff')+'">'
          +'<td style="padding:'+PS.cellPad+';font-size:'+PS.code+';font-weight:900;color:#000">'+(r.code||'&nbsp;')+'</td>'
          +jCells
          +'</tr>';
      }).join('')
      +'</tbody></table>'
      +judgeSignBlock
      +'</div>';
  });
  openPrint(html);
}
function editCodeSafe(itemId, chestNo, hasMarks){
  if(hasMarks){
    showModal('<div style="text-align:center;padding:8px">'
      +'<div style="font-size:2rem;margin-bottom:10px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg></div>'
      +'<div style="font-weight:800;margin-bottom:8px">Marks Already Entered</div>'
      +'<div style="font-size:.82rem;color:var(--text3);margin-bottom:16px">Changing this code letter after marks are entered will cause a mismatch. The judge\'s physical paper and the app will not match.</div>'
      +'<div style="display:flex;gap:8px">'
      +'<button class="btn btn-danger" style="flex:1" onclick="closeModal();editCode('+itemId+','+chestNo+')">Change Anyway</button>'
      +'<button class="btn btn-secondary" style="flex:1" onclick="closeModal()">Cancel</button>'
      +'</div></div>');
  } else {
    editCode(itemId, chestNo);
  }
}

function assignCodesSafe(itemId, hasMarks){
  if(hasMarks){
    showModal('<div style="text-align:center;padding:8px">'
      +'<div style="font-size:2rem;margin-bottom:10px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg></div>'
      +'<div style="font-weight:800;margin-bottom:8px">Marks Already Entered</div>'
      +'<div style="font-size:.82rem;color:var(--text3);margin-bottom:16px">Re-assigning codes will shuffle them randomly. This will break the match between the judge\'s paper and the app data.</div>'
      +'<div style="display:flex;gap:8px">'
      +'<button class="btn btn-danger" style="flex:1" onclick="_closeModalClean();_openCodeModal('+itemId+');setTimeout(function(){assignCodes('+itemId+');},80)">Re-assign Anyway</button>'
      +'<button class="btn btn-secondary" style="flex:1" onclick="_closeModalClean();_openCodeModal('+itemId+')">Cancel</button>'
      +'</div></div>');
  } else {
    assignCodes(itemId);
  }
}


function editCode(itemId, chestNo){
  const marks=DB.marks();
  const existing=marks.find(m=>m.itemId===itemId&&m.chestNo===chestNo);
  showModal(`<div class="modal-handle"></div><div class="modal-title">Edit Code Letter</div>
  <div class="form-group"><label class="form-label">Code Letter</label><input class="form-input" id="edit-code" value="${(existing&&existing.codeLetter?existing.codeLetter:'')}" placeholder="e.g. A" maxlength="3"></div>
  <button class="btn btn-primary" onclick="saveCodeEdit(${itemId},${chestNo})">Save</button>`);
}
function saveCodeEdit(itemId,chestNo){
  const code=v('edit-code').trim().toUpperCase();
  if(!code) return toast('Enter code letter','error');
  const marks=DB.marks();
  // Check for duplicate code in same item (different participant)
  const dup=marks.find(function(m){return m.itemId===itemId&&m.chestNo!==chestNo&&m.codeLetter&&m.codeLetter.toUpperCase()===code;});
  if(dup){
    var participants=DB.participants(),groups=DB.groups();
    var dupP=participants.find(function(p){return p.chestNo===dup.chestNo;});
    var dupG=groups.find(function(g){return g.groupChestNo===dup.chestNo;});
    var dupName=dupP?dupP.name:(dupG?dupG.name:'#'+dup.chestNo);
    return toast('Code "'+code+'" already used by '+dupName,'error');
  }
  const idx=marks.findIndex(m=>m.itemId===itemId&&m.chestNo===chestNo);
  if(idx>=0) marks[idx].codeLetter=code;
  else marks.push({id:Date.now(),itemId,chestNo,codeLetter:code,marks:[],total:0,grade:'',rank:0});
  DB.saveMarks(marks); closeModal(); toast('Code updated!'); renderKeepScroll('codes');
}
function liveCheckCodeDup(inputEl, itemId, chestNo){
  var code=(inputEl.value||'').trim().toUpperCase();
  if(!code){
    inputEl.style.border='2px solid rgba(255,80,80,.4)';
    inputEl.style.color='#ff7070';
    inputEl.style.background='rgba(255,80,80,.08)';
    return;
  }
  // '?' = absent marker — style red, never a real duplicate
  if(code==='?'){
    inputEl.style.border='2px solid rgba(255,80,80,.6)';
    inputEl.style.color='#ff7070';
    inputEl.style.background='rgba(255,80,80,.1)';
    inputEl.title='Marked as absent';
    return;
  }
  var marks=DB.marks();
  // Check dup in saved marks (different participant, same item)
  var dupSaved=marks.find(function(m){return m.itemId===itemId&&m.chestNo!==chestNo&&m.codeLetter&&m.codeLetter.toUpperCase()===code;});
  // Check dup in other currently-open inputs for same item (unsaved)
  var allInputs=document.querySelectorAll('input[id^="cl_'+itemId+'_"]');
  var dupInput=false;
  allInputs.forEach(function(el){
    if(el===inputEl) return;
    if((el.value||'').trim().toUpperCase()===code) dupInput=true;
  });
  if(dupSaved||dupInput){
    inputEl.style.border='2px solid rgba(255,80,80,.7)';
    inputEl.style.color='#ff5050';
    inputEl.style.background='rgba(255,80,80,.12)';
    inputEl.title='Duplicate code!';
  } else {
    inputEl.style.border='2px solid var(--green)';
    inputEl.style.color='var(--green)';
    inputEl.style.background='rgba(0,200,150,0.08)';
    inputEl.title='';
  }
}
function saveItemCodes(itemId, uid, isModal){
  var items=DB.items(), participants=DB.participants(), groups=DB.groups(), marks=DB.marks();
  var item=items.find(function(i){return i.id===itemId;});
  if(!item) return;
  var itemP=item.type==='group'
    ?groups.filter(function(g){return g.itemId===itemId;}).map(function(g){return {chestNo:g.groupChestNo};})
    :participants.filter(function(p){return (p.items||[]).includes(itemId);});
  var errors=[];
  var updates=[];
  // Collect all entered codes first for duplicate check
  itemP.forEach(function(p){
    var iid='cl_'+itemId+'_'+p.chestNo;
    var el=document.getElementById(iid);
    if(!el) return;
    var code=(el.value||'').trim().toUpperCase();
    if(!code) return;
    // '?' = absent marker — allow duplicates, skip dup check
    if(code==='?'){ updates.push({chestNo:p.chestNo, code:'?', el:el}); return; }
    var dupInUpdate=updates.find(function(u){return u.code===code;});
    if(dupInUpdate){errors.push('Duplicate code "'+code+'"'); return;}
    updates.push({chestNo:p.chestNo, code:code, el:el});
  });
  if(errors.length){toast(errors[0],'error'); return;}
  // Check if any code actually changed (to decide whether to wipe marks)
  var hasMarks=marks.some(function(m){return m.itemId===itemId&&m.total>0;});
  var codeChanged=updates.some(function(u){
    var existing=marks.find(function(m){return m.itemId===itemId&&m.chestNo===u.chestNo;});
    return !existing||!existing.codeLetter||(existing.codeLetter.toUpperCase()!==u.code);
  });
  if(hasMarks&&codeChanged){
    // Wipe all mark data for this item (keep codeLetter slot but clear marks)
    marks=marks.map(function(m){
      if(m.itemId!==itemId) return m;
      // Reset to truly blank so mark inputs show empty, not "0"
      return {id:m.id,itemId:m.itemId,chestNo:m.chestNo,codeLetter:m.codeLetter,total:0,grade:'',pct:0,point:0,rank:0};
    });
    // Also undeclare the item
    var dbItems=DB.items();
    var iIdx=dbItems.findIndex(function(i){return i.id===itemId;});
    if(iIdx>=0&&dbItems[iIdx].declared){
      dbItems[iIdx].declared=false;
      DB.saveItems(dbItems);
    }
  }
  // Save all codes
  updates.forEach(function(u){
    var idx=marks.findIndex(function(m){return m.itemId===itemId&&m.chestNo===u.chestNo;});
    if(idx>=0) marks[idx].codeLetter=u.code;
    else marks.push({id:Date.now(),itemId:itemId,chestNo:u.chestNo,codeLetter:u.code,total:0,grade:'',rank:0});
    u.el.style.border='2px solid var(--green)';
    u.el.style.color='var(--green)';
    u.el.style.background='rgba(0,200,150,0.1)';
  });
  DB.saveMarks(marks);
  var msg='Codes saved!';
  if(hasMarks&&codeChanged) msg='Codes saved. Marks cleared & undeclared.';
  toast(msg);
  _setPageUnsaved(false);
  if(isModal){
    _pageUnsaved=false;
    _closeCodeModalClean();
    renderKeepScroll('codes',{filter:window._codeFlt||'all',q:window._codeSearch||''});
  } else {
    renderKeepScroll('codes',{filter:window._codeFlt||'all',q:window._codeSearch||''},uid);
  }
}
function inlineCodeSave(itemId,chestNo,inputEl){
  var code=(inputEl.value||'').trim().toUpperCase();
  if(!code) return; // allow empty (clearing code)
  var marks=DB.marks();
  // Duplicate check within same item
  var dup=marks.find(function(m){return m.itemId===itemId&&m.chestNo!==chestNo&&m.codeLetter&&m.codeLetter.toUpperCase()===code;});
  if(dup){
    var participants=DB.participants(),groups=DB.groups();
    var dupP=participants.find(function(p){return p.chestNo===dup.chestNo;});
    var dupG=groups.find(function(g){return g.groupChestNo===dup.chestNo;});
    var dupName=dupP?dupP.name:(dupG?dupG.name:'#'+dup.chestNo);
    toast('Code "'+code+'" already used by '+dupName,'error');
    inputEl.value=''; // clear the bad entry
    inputEl.style.border='2px solid rgba(255,80,80,.7)';
    inputEl.style.color='#ff7070';
    inputEl.focus();
    return;
  }
  var idx=marks.findIndex(function(m){return m.itemId===itemId&&m.chestNo===chestNo;});
  if(idx>=0) marks[idx].codeLetter=code;
  else marks.push({id:Date.now(),itemId,chestNo,codeLetter:code,marks:[],total:0,grade:'',rank:0});
  DB.saveMarks(marks);
  // Visual feedback — turn green briefly
  inputEl.style.border='2px solid var(--green)';
  inputEl.style.color='var(--green)';
  inputEl.style.background='rgba(0,200,150,0.1)';
  setTimeout(function(){
    inputEl.style.border='2px solid var(--accent)44';
    inputEl.style.color='var(--accent)';
    inputEl.style.background='var(--accent)11';
  }, 800);
}
function assignCodes(itemId){
  const item=DB.items().find(i=>i.id===itemId);
  const allEntries=item&&item.type==='group'
    ? DB.groups().filter(g=>g.itemId===itemId).map(g=>g.groupChestNo)
    : DB.participants().filter(p=>(p.items||[]).includes(itemId)).map(p=>p.chestNo);
  const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  // NEVER auto-assign to participants already marked absent ('?') — skip them
  const savedMarks=DB.marks().filter(m=>m.itemId===itemId);
  const entries=allEntries.filter(chestNo=>{
    const el=document.getElementById('cl_'+itemId+'_'+chestNo);
    // Skip if current input value is '?' (set manually) OR saved mark is '?'
    const inputVal=(el?el.value:'').trim().toUpperCase();
    const savedCode=(savedMarks.find(m=>m.chestNo===chestNo)||{}).codeLetter||'';
    return inputVal!=='?' && savedCode!=='?';
  });
  const shuffled=[...entries].sort(()=>Math.random()-.5);
  // Only fill the input fields — don't save to DB (user must click Save Codes)
  shuffled.forEach((chestNo,idx)=>{
    const code=idx<26?letters[idx]:letters[Math.floor(idx/26)-1]+letters[idx%26];
    const el=document.getElementById('cl_'+itemId+'_'+chestNo);
    if(el){
      el.value=code;
      el.style.border='2px solid var(--accent)44';
      el.style.color='var(--accent)';
      el.style.background='var(--accent)11';
    }
  });
  const skipped=allEntries.length-entries.length;
  var inModal=!!window._activeCodeModalItemId;
  window._tempSaveCB = function(){ saveItemCodes(itemId, inModal?null:'cblock-'+itemId, inModal); };
  _setPageUnsaved(true, 'Code Letters');
  toast('Codes filled!'+(skipped?' ('+skipped+' absent skipped)':'')+' Press Save Codes to confirm.');
}

function liveMarkUpdate(itemId, chestNo, numJudges, maxPerJudge){
  var cfg=DB.config();
  var item=DB.items().find(function(i){return i.id===itemId;});
  var isGrp=item&&item.type==='group';
  var vals=[];
  for(var ji=0;ji<numJudges;ji++){
    var el=document.getElementById('im-'+itemId+'-'+chestNo+'-'+ji);
    var v=el?parseFloat(el.value)||0:0;
    if(v>maxPerJudge){
      if(el){el.value=''; el.style.border='2px solid rgba(255,80,80,.7)'; el.style.color='#ff5050';}
      toast('Max mark is '+maxPerJudge,'error');
      v=0;
    } else if(el&&el.style.border.includes('255,80,80')){
      el.style.border=''; el.style.color='';
    }
    if(v<0){v=0; if(el) el.value=0;}
    vals.push(v);
  }
  var total=vals.reduce(function(a,b){return a+b;},0);
  var maximum=numJudges*maxPerJudge;
  var pct=maximum>0?Math.min(100,(total/maximum)*100):0;
  var grade=calcGrade(pct);
  var pts=isGrp?calcGrpGradePoints(grade,cfg):calcIndvGradePoints(grade,cfg);
  var fb=document.getElementById('imfb-'+itemId+'-'+chestNo);
  if(fb){
    if(total>0){
      fb.style.display='flex';
      fb.innerHTML='<span style="font-size:.82rem;font-weight:800;color:var(--green)">'+grade+'</span>'
        +'<span style="font-size:.75rem;color:var(--text2)">'+Math.round(pct)+'%</span>'
        +'<span style="font-size:.82rem;font-weight:800;color:var(--accent)">'+pts+' pts</span>';
    } else {
      fb.style.display='none';
    }
  }
  // Auto-undeclare if item was declared
  var items=DB.items();
  var iIdx=items.findIndex(function(i){return i.id===itemId;});
  if(iIdx>=0&&items[iIdx].declared){
    items[iIdx].declared=false;
    DB.saveItems(items);
  }
}
function renderInlineMarkEntry(item, im, nj, mj, isModal){
  var participants=DB.participants(), groups=DB.groups(), cfg=DB.config();
  var isGrp=item.type==='group';
  var itemP=isGrp
    ?groups.filter(function(g){return g.itemId===item.id;}).map(function(g){return {chestNo:g.groupChestNo,name:g.name,team:g.team,section:g.section};})
    :participants.filter(function(p){return (p.items||[]).includes(item.id);});
  // Exclude absent participants (code='?') from mark entry
  var activeP=itemP.filter(function(p){
    var me=im.find(function(m){return m.chestNo===p.chestNo;});
    return !(me&&me.codeLetter==='?');
  });
  var sortedP=activeP.slice().sort(function(a,b){
    var ma=im.find(function(m){return m.chestNo===a.chestNo;});
    var mb=im.find(function(m){return m.chestNo===b.chestNo;});
    return (ma?ma.codeLetter||'':'').localeCompare(mb?mb.codeLetter||'':'');
  });
  var html=isModal?'':'<div style="padding:8px 12px">';
  if(!isModal) html+='<div style="font-size:.68rem;color:var(--text3);margin-bottom:6px">'+nj+' judge'+(nj>1?'s':'')+' &middot; max '+mj+' each</div>';
  var cfgJudges=cfg.judges||[];
  if(cfgJudges.length){
    var judgeIds=item.judgeIds||[];
    html+='<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px;padding:6px 8px;background:var(--bg3);border-radius:8px">'
      +'<span style="font-size:.66rem;color:var(--text3);font-weight:700;text-transform:uppercase;letter-spacing:.4px">Judges:</span>';
    for(var jsi=0;jsi<nj;jsi++){
      var curJid=judgeIds[jsi]||'';
      var jopts='<option value="">J'+(jsi+1)+' &ndash; unnamed</option>'+cfgJudges.map(function(j){
        return '<option value="'+j.id+'"'+(String(curJid)===String(j.id)?' selected':'')+'>'+j.name+'</option>';
      }).join('');
      html+='<select class="form-select" style="width:auto;font-size:.72rem;padding:3px 6px" onchange="setItemJudge('+item.id+','+jsi+',this.value)">'+jopts+'</select>';
    }
    html+='</div>';
  }
  sortedP.forEach(function(p){
    var me=im.find(function(m){return m.chestNo===p.chestNo;})||{};
    var code=me.codeLetter||'?';
    var hasMark=me.total>0;
    // One compact row per participant
    html+='<div style="display:flex;align-items:center;gap:6px;padding:5px 0;border-bottom:1px solid var(--border)">';
    // Code badge
    html+='<div style="width:28px;height:28px;border-radius:50%;background:var(--accent)22;color:var(--accent);font-weight:900;display:flex;align-items:center;justify-content:center;font-size:.85rem;flex-shrink:0">'+code+'</div>';
    // Judge inputs inline
    html+='<div style="display:flex;gap:4px;flex:1">';
    for(var ji=0;ji<nj;ji++){
      var val=me['mark'+(ji+1)]; val=(val!==undefined&&val!=='')? val:'';
      html+='<input class="mark-input" id="im-'+item.id+'-'+p.chestNo+'-'+ji+'"';
	html+=' type="number" min="0" max="'+mj+'"';
	html+=' value="'+val+'" placeholder="J'+(ji+1)+'"';
	html+=' style="width:46px;padding:4px 3px;font-size:.85rem;text-align:center"';
	html+=' oninput="liveMarkUpdate('+item.id+','+p.chestNo+','+nj+','+mj+');window._tempSaveCB=function(){saveInlineMarks('+item.id+','+nj+','+mj+',\'mi-'+item.id+'\');};_setPageUnsaved(true,\'Mark Entry\')"';
	html+='>';
    }
    html+='</div>';
    // Live feedback
    html+='<div id="imfb-'+item.id+'-'+p.chestNo+'" style="'+(hasMark?'display:flex':'display:none')+';gap:5px;align-items:center;flex-shrink:0;min-width:90px">';
    if(hasMark) html+='<span style="font-size:.75rem;font-weight:800;color:var(--green)">'+me.grade+'</span><span style="font-size:.7rem;color:var(--text2)">'+Math.round(me.pct||0)+'%</span><span style="font-size:.75rem;font-weight:800;color:var(--accent)">'+(me.point||0)+'pt</span>';
    html+='</div>';
    html+='</div>';
  });
  var allSaved=sortedP.every(function(p){var me=im.find(function(m){return m.chestNo===p.chestNo;});return me&&me.total>0;})&&sortedP.length>0;
  if(!isModal){
    html+='<div style="display:flex;gap:8px;margin-top:4px">';
    html+='<button class="btn btn-primary" style="flex:1" id="savebtn-'+item.id+'" onclick="saveInlineMarks('+item.id+','+nj+','+mj+',&quot;mi-'+item.id+'&quot;,false)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h6"/></svg> Save All</button>';
    var declStyle=allSaved?'flex:1':'flex:1;opacity:.45;pointer-events:none';
    var declClick=allSaved?'onclick="toggleDeclareInline('+item.id+',false)"':'';
    html+='<button class="btn '+(item.declared?'btn-warning':'btn-success')+'" style="'+declStyle+'" '+declClick+'>'+(item.declared?'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Undeclare':'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a1 1 0 0 0 1 1h1l3 6h2l-2-6h5l7 4V6l-7 4H4a1 1 0 0 0-1 1Z"/></svg> Declare')+'</button>';
    html+='</div>';
    html+='</div>';
  }
  return html;
  }   // <-- Add this missing brace

function setItemJudge(itemId, slotIdx, judgeId){
  var items=DB.items();
  var item=items.find(function(i){return i.id===itemId;});
  if(!item) return;
  if(!item.judgeIds) item.judgeIds=[];
  item.judgeIds[slotIdx]=judgeId||'';
  DB.saveItems(items);
}
function saveInlineMarks(itemId, numJudges, maxPerJudge, uid, isModal){
  var allMarks=DB.marks(), cfg=DB.config();
  var item=DB.items().find(function(i){return i.id===itemId;});
  var isGrp=item&&item.type==='group';
  var groups=DB.groups(), participants=DB.participants();
  var itemP=isGrp
    ?groups.filter(function(g){return g.itemId===itemId;}).map(function(g){return {chestNo:g.groupChestNo};})
    :participants.filter(function(p){return (p.items||[]).includes(itemId);});
  var saved=0;
  itemP.forEach(function(p){
    var vals=[];
    for(var ji=0;ji<numJudges;ji++){
      var el=document.getElementById('im-'+itemId+'-'+p.chestNo+'-'+ji);
      if(!el||el.value===''){vals.push(0);continue;}
      var v=parseFloat(el.value)||0;
      if(v>maxPerJudge){
        toast('Mark exceeds max ('+maxPerJudge+')','error');
        el.value='';
        return;
      }
      if(v<0) v=0;
      vals.push(v);
    }
    var hasAny=vals.some(function(v){return v>0;});
    if(!hasAny) return;
    var total=vals.reduce(function(a,b){return a+b;},0);
    var maximum=numJudges*maxPerJudge;
    var pct=maximum>0?Math.min(100,(total/maximum)*100):0;
    var grade=calcGrade(pct);
    var pts=isGrp?calcGrpGradePoints(grade,cfg):calcIndvGradePoints(grade,cfg);
    var rec={chestNo:p.chestNo,itemId:itemId,mark1:vals[0]||0,mark2:vals[1]||0,mark3:vals[2]||0,
             total:total,maximum:maximum,pct:Math.round(pct*10)/10,grade:grade,point:pts,rank:0};
    var ex=allMarks.findIndex(function(m){return m.chestNo===p.chestNo&&m.itemId===itemId;});
    if(ex>=0){rec.codeLetter=allMarks[ex].codeLetter||''; allMarks[ex]=Object.assign({},allMarks[ex],rec);}
    else allMarks.push(rec);
    saved++;
  });
  DB.saveMarks(allMarks);
  _setPageUnsaved(false);
  // Auto-undeclare if item was declared
  if(saved>0){
    var dbItems=DB.items();
    var iIdx=dbItems.findIndex(function(i){return i.id===itemId;});
    if(iIdx>=0&&dbItems[iIdx].declared){
      dbItems[iIdx].declared=false;
      DB.saveItems(dbItems);
      toast('Saved '+saved+' entries! (Auto-undeclared)');
    } else {
      toast('Saved '+saved+' entries!');
    }
  } else {
    toast('No marks entered');
  }
  if(isModal){
    _pageUnsaved=false;
    _closeMarkModalClean();
  } else {
    var d=document.getElementById(uid);
    if(d) d.style.display='none';
  }
  renderKeepScroll('marks',{filter:window._markFlt||'all',q:window._markQ||''});
}

// =============================================
// MARKS
// =============================================
function presentCount(item){
  var marks=DB.marks(),groups=DB.groups(),participants=DB.participants();
  var im=marks.filter(function(m){return m.itemId===item.id;});
  var itemP=item.type==='group'?groups.filter(function(g){return g.itemId===item.id;}):participants.filter(function(p){return (p.items||[]).includes(item.id);});
  return itemP.filter(function(p){var cn=item.type==='group'?p.groupChestNo:p.chestNo;var m=im.find(function(mk){return mk.chestNo===cn;});return !(m&&m.codeLetter==='?');}).length;
}
function filterMarkList(q, sec, flt){
  var items=DB.items(),participants=DB.participants(),marks=DB.marks(),groups=DB.groups();
  q=(q||'').toLowerCase(); flt=flt||'all';
  var cb=document.getElementById('m-clear-btn'); if(cb) cb.style.display=q?'':'none';
  var hasP=function(item){return item.type==='group'?groups.some(function(g){return g.itemId===item.id;}):participants.some(function(p){return (p.items||[]).includes(item.id);});};
  var allCodes=function(item){
    var itemP=item.type==='group'?groups.filter(function(g){return g.itemId===item.id;}):participants.filter(function(p){return (p.items||[]).includes(item.id);});
    if(!itemP.length) return false;
    var im=marks.filter(function(m){return m.itemId===item.id;});
    return itemP.every(function(p){var cn=item.type==='group'?p.groupChestNo:p.chestNo;var m=im.find(function(mk){return mk.chestNo===cn;});return m&&m.codeLetter&&m.codeLetter!=='?';});
  };
  // Base = only code-assigned items
  var base=(sec==='All'?items:items.filter(function(i){return i.section===sec;})).filter(function(i){return hasP(i)&&allCodes(i);});
  var list=base.filter(function(item){
    var im=marks.filter(function(m){return m.itemId===item.id;});
    var total=presentCount(item);
    var entered=im.filter(function(m){return m.total>0;}).length;
    if(flt==='marked') return entered>0;
    if(flt==='pending') return entered<total;
    return true;
  }).filter(function(item){return !q||item.name.toLowerCase().includes(q);});
  var el=document.getElementById('m-list');
  if(!el) return;
  el.innerHTML=!list.length
    ?'<div style="text-align:center;padding:30px;color:var(--text3)">No items found</div>'
    :list.map(function(item){
      var im=marks.filter(function(m){return m.itemId===item.id;});
      var total=presentCount(item);
      var entered=im.filter(function(m){return m.total>0;}).length;
      var done=entered===total&&total>0;
      var uid='mi-'+item.id;
      var statusBadge=done?'<span class="badge badge-green" style="font-size:.62rem">Done</span>':entered>0?'<span class="badge badge-blue" style="font-size:.62rem">Partial</span>':'<span class="badge badge-red" style="font-size:.62rem">Pending</span>';
      var declBadge=item.declared?'<span class="badge badge-green" style="font-size:.62rem"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Declared</span>':'<span class="badge badge-orange" style="font-size:.62rem">Not Declared</span>';
      return '<div class="list-item" style="flex-direction:column;align-items:stretch;padding:0;overflow:hidden">'
        +'<div style="display:flex;align-items:center;gap:12px;padding:10px 14px;cursor:pointer" onclick="_openMarkModal('+item.id+')">'
        +'<div class="list-avatar" style="background:'+(done?'var(--green)':'var(--accent)')+'22;color:'+(done?'var(--green)':'var(--accent)')+';font-size:.7rem;font-weight:800;flex-shrink:0">'+(item.code||'?')+'</div>'
        +'<div class="list-info" style="min-width:0"><div class="list-title" style="font-size:.85rem">'+item.name+'</div>'
        +'<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:3px">'+statusBadge+declBadge+'</div></div>'
        +'<div style="text-align:right;flex-shrink:0"><div style="font-size:.68rem;color:var(--text3)">'+item.section+'</div><div style="font-size:.65rem;color:var(--text3)">'+entered+'/'+total+'</div></div>'
        +'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;color:var(--text3)"><polyline points="6 9 12 15 18 9"/></svg>'
        +'</div></div>';
    }).join('');
}


function renderMarks(data){
  data=data||{};
  var items=DB.items(),participants=DB.participants(),marks=DB.marks(),sections=DB.sections(),groups=DB.groups(),cfg=DB.config();
  var nj=parseInt(cfg.maxJudges)||3, mj=parseInt(cfg.maxMarks)||100;
  var sec='All', flt=data.filter||'all', q=(data.q||'').toLowerCase();
  window._markFlt=flt; window._markQ=q;

  var hasParticipants=function(item){
    return item.type==='group'?groups.some(function(g){return g.itemId===item.id;}):participants.some(function(p){return (p.items||[]).includes(item.id);});
  };
  var allCodesAssigned=function(item){
    var itemP=item.type==='group'
      ?groups.filter(function(g){return g.itemId===item.id;})
      :participants.filter(function(p){return (p.items||[]).includes(item.id);});
    if(!itemP.length) return false;
    var im=marks.filter(function(m){return m.itemId===item.id;});
    // An absent participant ('?') is considered "handled" — excluded from mark entry.
    // Item is ready for marks when every non-absent participant has a real code.
    var presentP=itemP.filter(function(p){
      var cn=item.type==='group'?p.groupChestNo:p.chestNo;
      var m=im.find(function(mk){return mk.chestNo===cn;});
      return !(m&&m.codeLetter==='?'); // not absent
    });
    if(!presentP.length) return false; // all absent — nothing to mark
    return presentP.every(function(p){
      var cn=item.type==='group'?p.groupChestNo:p.chestNo;
      var m=im.find(function(mk){return mk.chestNo===cn;});
      return m&&m.codeLetter&&m.codeLetter!=='?';
    });
  };

  // Base = only items with ALL codes assigned
  var base=(sec==='All'?items:items.filter(function(i){return i.section===sec;}))
    .filter(function(i){return hasParticipants(i)&&allCodesAssigned(i);});

  // presentCount is now a global helper (defined above renderMarks)
  var markedCnt=base.filter(function(item){
    var im=marks.filter(function(m){return m.itemId===item.id;});
    return im.filter(function(m){return m.total>0;}).length>0;
  }).length;
  var pendingCnt=base.filter(function(item){
    var im=marks.filter(function(m){return m.itemId===item.id;});
    var total=presentCount(item);
    return im.filter(function(m){return m.total>0;}).length<total;
  }).length;
  var allCnt=base.length;

  var list=base.filter(function(item){
    var im=marks.filter(function(m){return m.itemId===item.id;});
    var total=item.type==='group'?groups.filter(function(g){return g.itemId===item.id;}).length:participants.filter(function(p){return (p.items||[]).includes(item.id);}).length;
    var entered=im.filter(function(m){return m.total>0;}).length;
    if(flt==='marked') return entered>0;
    if(flt==='pending') return entered<total;
    return true;
  }).filter(function(item){return !q||item.name.toLowerCase().includes(q);});

  var secTabs='';// section tabs removed per request

  var fltBtns='<div style="display:flex;gap:6px;margin-bottom:10px">'
    +'<button class="btn btn-sm '+(flt==='all'?'btn-primary':'btn-secondary')+'" onclick="render(\'marks\',{filter:\'all\'})">All ('+allCnt+')</button>'
    +'<button class="btn btn-sm '+(flt==='marked'?'btn-primary':'btn-secondary')+'" style="color:'+(flt==='marked'?'':'var(--green)')+'" onclick="render(\'marks\',{filter:\'marked\'})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Marked ('+markedCnt+')</button>'
    +'<button class="btn btn-sm '+(flt==='pending'?'btn-primary':'btn-secondary')+'" style="color:'+(flt==='pending'?'':'#f0a500')+'" onclick="render(\'marks\',{filter:\'pending\'})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/></svg> Not Marked ('+pendingCnt+')</button>'
    +'</div>';

  var listHtml=!list.length
    ?'<div style="text-align:center;padding:30px;color:var(--text3)">'+(base.length===0?'No items with all codes assigned yet. Go to Code Letters to assign codes.':'No items found')+'</div>'
    :list.map(function(item){
      var im=marks.filter(function(m){return m.itemId===item.id;});
      var total=item.type==='group'?groups.filter(function(g){return g.itemId===item.id;}).length:participants.filter(function(p){return (p.items||[]).includes(item.id);}).length;
      var entered=im.filter(function(m){return m.total>0;}).length;
      var done=entered===total&&total>0;
      var statusBadge=done?'<span class="badge badge-green" style="font-size:.62rem">Done</span>':entered>0?'<span class="badge badge-blue" style="font-size:.62rem">Partial</span>':'<span class="badge badge-red" style="font-size:.62rem">Pending</span>';
      var declBadge=item.declared?'<span class="badge badge-green" style="font-size:.62rem"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Declared</span>':'<span class="badge badge-orange" style="font-size:.62rem">Not Declared</span>';
      return '<div class="list-item" style="flex-direction:column;align-items:stretch;padding:0;overflow:hidden">'
        +'<div style="display:flex;align-items:center;gap:12px;padding:10px 14px;cursor:pointer" onclick="_openMarkModal('+item.id+')">'
        +'<div class="list-avatar" style="background:'+(done?'var(--green)':'var(--accent)')+'22;color:'+(done?'var(--green)':'var(--accent)')+';font-size:.7rem;font-weight:800;flex-shrink:0">'+(item.code||'?')+'</div>'
        +'<div class="list-info" style="min-width:0">'
        +'<div class="list-title" style="font-size:.85rem">'+item.name+'</div>'
        +'<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:3px">'+statusBadge+declBadge+'</div>'
        +'</div>'
        +'<div style="text-align:right;flex-shrink:0"><div style="font-size:.68rem;color:var(--text3)">'+item.section+'</div>'
        +'<div style="font-size:.65rem;color:var(--text3)">'+entered+'/'+total+'</div></div>'
        +'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;color:var(--text3)"><polyline points="6 9 12 15 18 9"/></svg>'
        +'</div>'
        +'</div>';
    }).join('');

  return secTabs+fltBtns
    +'<div style="margin-bottom:10px;position:relative">'
    +'<input class="form-input" style="margin-bottom:0;padding-right:36px" id="m-search" placeholder="Search items..." value="'+(data.q||'')+'"'
    +' oninput="filterMarkList(this.value,\'All\',\''+flt+'\')">'
    +'<button id="m-clear-btn" onclick="document.getElementById(\'m-search\').value=\'\';filterMarkList(\'\',\'All\',\''+flt+'\')" style="display:'+(data.q?'':'none')+';position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text3);font-size:1.1rem;cursor:pointer;padding:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>'
    +'</div>'
    +'<div id="m-list">'+listHtml+'</div>';
}

function renderMarkEntry(data){
  data=data||{};
  var itemId=data.itemId;
  var items=DB.items(),participants=DB.participants(),allMarks=DB.marks(),cfg=DB.config(),groups=DB.groups();
  var item=items.find(function(i){return i.id===itemId;});
  if(!item) return '<div style="text-align:center;padding:30px;color:var(--text3)">Item not found</div>';
  var isGrp=item.type==='group';
  var itemP=isGrp
    ?groups.filter(function(g){return g.itemId===itemId;}).map(function(g){return {chestNo:g.groupChestNo,name:g.name,team:g.team,section:g.section};})
    :participants.filter(function(p){return (p.items||[]).includes(itemId);});
  var itemMarks=allMarks.filter(function(m){return m.itemId===itemId;});
  var nj=parseInt(cfg.maxJudges)||3, mj=parseInt(cfg.maxMarks)||100;

  var missingCodes=itemP.filter(function(p){
    var me=itemMarks.find(function(m){return m.chestNo===p.chestNo;});
    return !me||!me.codeLetter||me.codeLetter==='?';
  });
  var allCodesOk=missingCodes.length===0&&itemP.length>0;

  var hdr='<div class="card" style="margin-bottom:14px">'
    +'<div style="font-size:1rem;font-weight:800;color:var(--gold)">'+item.name+'</div>'
    +'<div style="font-size:.78rem;color:var(--text2);margin-top:4px">'+item.section
    +' &middot; '+nj+' judge'+(nj>1?'s':'')+' &middot; Max '+(mj*nj)
    +(isGrp?' &middot; <span style="color:#4a9eff">Group</span>':'')+'</div>'
    +(item.declared?'<div style="margin-top:8px;padding:6px 10px;background:rgba(0,200,100,.1);border-radius:8px;font-size:.78rem;color:var(--green)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Results Declared</div>':'')
    +'</div>';

  if(!itemP.length) return hdr
    +'<div style="text-align:center;padding:24px;color:var(--text3)">No participants registered.</div>'
    +'<button class="btn '+(item.declared?'btn-warning':'btn-success')+'" style="width:100%" onclick="toggleDeclare('+itemId+')">'
    +(item.declared?'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Un-declare':'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a1 1 0 0 0 1 1h1l3 6h2l-2-6h5l7 4V6l-7 4H4a1 1 0 0 0-1 1Z"/></svg> Declare')+'</button>';

  if(!allCodesOk){
    return hdr+'<div style="background:rgba(255,100,0,.1);border:1.5px solid rgba(255,140,0,.4);border-radius:12px;padding:18px;text-align:center">'
      +'<div style="font-size:2rem;margin-bottom:8px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg></div>'
      +'<div style="font-weight:800;color:#f0a500;margin-bottom:6px">Code Letters Required</div>'
      +'<div style="font-size:.82rem;color:var(--text2);margin-bottom:14px">Assign code letters to all participants before entering marks.</div>'
      +'<div style="text-align:left;font-size:.8rem;background:var(--bg3);border-radius:8px;padding:10px;margin-bottom:14px">'
      +'<div style="font-weight:700;color:var(--text3);margin-bottom:4px">Missing ('+missingCodes.length+'):</div>'
      +'<ul style="padding-left:16px;margin:0">'
      +missingCodes.map(function(p){return '<li>'+p.name+'</li>';}).join('')
      +'</ul></div>'
      +'<button class="btn btn-primary" style="width:100%" onclick="navigate(\'codes\')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg> Assign Code Letters</button>'
      +'</div>';
  }

  var sortedP=itemP.slice().sort(function(a,b){
    var ma=itemMarks.find(function(m){return m.chestNo===a.chestNo;});
    var mb=itemMarks.find(function(m){return m.chestNo===b.chestNo;});
    return (ma?ma.codeLetter||'?':'?').localeCompare(mb?mb.codeLetter||'?':'?');
  });

  var cards=sortedP.map(function(p){
    var me=itemMarks.find(function(m){return m.chestNo===p.chestNo;})||{};
    var code=me.codeLetter||'?';
    var hasMark=me.total>0;
    var judgeRows='';
    for(var ji=0;ji<nj;ji++){
      var val=me['mark'+(ji+1)]; val=(val!==undefined&&val!=='')? val:'';
      judgeRows+='<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">'
        +'<div style="width:65px;font-size:.78rem;color:var(--text2);font-weight:600">Judge '+(ji+1)+'</div>'
        +'<input class="mark-input" id="m-'+p.chestNo+'-'+ji+'" type="number" min="0" max="'+mj+'"'
        +' value="'+val+'" placeholder="0-'+mj+'"'
        +' oninput="window._tempSaveCB=function(){saveAllMarks('+itemId+','+nj+','+mj+');};_setPageUnsaved(true,\'Mark Entry\')"'
        +' onkeydown="if(event.key===\'Enter\'){var nx=document.getElementById(\'m-'+p.chestNo+'-'+(ji+1)+'\');if(nx)nx.focus();else this.blur();}">'
        +'<div style="font-size:.72rem;color:var(--text3)">/ '+mj+'</div></div>';
    }
    var fb='<div id="saved-'+p.chestNo+'" style="'+(hasMark?'display:flex;justify-content:space-between;align-items:center;padding:6px 12px;background:var(--bg3);border-radius:8px;margin-top:8px':'height:28px;margin-top:4px')+'">'
      +(hasMark?'<span style="font-size:.85rem;font-weight:800;color:var(--green)">'+(me.grade||'')+'</span>'
        +'<span style="font-size:.78rem;color:var(--text2)">'+Math.round(me.pct||0)+'%</span>'
        +'<span style="font-size:.85rem;font-weight:800;color:var(--accent)">'+(me.point||0)+' pts</span>':'')+'</div>';
    return '<div class="mark-entry-card card" data-code="'+code.toLowerCase()+'" data-chest="'+p.chestNo+'" data-name="'+(p.name||'').toLowerCase()+'" style="margin-bottom:12px">'
      +'<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">'
      +'<div style="width:52px;height:52px;border-radius:50%;background:var(--accent)22;color:var(--accent);font-weight:900;display:flex;align-items:center;justify-content:center;font-size:1.4rem;flex-shrink:0">'+code+'</div>'
      +'<div><div style="font-size:1rem;font-weight:800">Code: <span style="color:var(--accent)">'+code+'</span></div>'
      +(hasMark?'<div style="font-size:.8rem;font-weight:700;color:var(--accent)">'+(me.point||0)+' pts</div>':'<div style="font-size:.75rem;color:var(--text3)">No marks yet</div>')
      +'</div></div>'
      +judgeRows+fb+'</div>';
  }).join('');

  var searchBar='<div style="position:relative;margin-bottom:12px">'
    +'<input class="form-input" id="mark-search" style="margin-bottom:0;padding-right:36px" placeholder="Search by code, chest no or name..." oninput="filterMarkEntryCards(this.value)">'
    +'<button id="mark-clear-btn" onclick="document.getElementById(\'mark-search\').value=\'\';filterMarkEntryCards(\'\')" style="display:none;position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text3);font-size:1.1rem;cursor:pointer;padding:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>'
    +'</div>';

  return hdr+searchBar+'<div id="mark-cards-wrap">'+cards+'</div><div class="divider">'
    +'</div><div style="display:flex;gap:8px">'
    +'<button class="btn btn-primary" style="flex:1" onclick="saveAllMarks('+itemId+','+nj+','+mj+')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h6"/></svg> Save All</button>'
    +'<button class="btn '+(item.declared?'btn-warning':'btn-success')+'" style="flex:1" onclick="toggleDeclare('+itemId+')">'
    +(item.declared?'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Un-declare':'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a1 1 0 0 0 1 1h1l3 6h2l-2-6h5l7 4V6l-7 4H4a1 1 0 0 0-1 1Z"/></svg> Declare')+'</button>'
    +'</div>';
}

function filterMarkEntryCards(q){
  q=(q||'').toLowerCase().trim();
  var msCb=document.getElementById('mark-clear-btn');
  if(msCb) msCb.style.display=q?'':'none';
  var wrap=document.getElementById('mark-cards-wrap');
  if(!wrap) return;
  var cards=Array.prototype.slice.call(wrap.querySelectorAll('.mark-entry-card'));
  for(var i=0;i<cards.length;i++){
    var code=cards[i].getAttribute('data-code')||'';
    var chest=cards[i].getAttribute('data-chest')||'';
    var name=cards[i].getAttribute('data-name')||'';
    var match=!q||code.includes(q)||chest.includes(q)||name.includes(q);
    cards[i].style.display=match?'':'none';
  }
}

function calcGrade(pct){
  if(pct>=90) return 'A+';
  if(pct>=80) return 'A';
  if(pct>=70) return 'B+';
  if(pct>=60) return 'B';
  if(pct>=50) return 'C';
  return '';
}
function calcPoints(grade, cfg, isGroup){
  if(isGroup) return calcGrpGradePoints(grade,cfg);
  return calcIndvGradePoints(grade,cfg);
}
// ── Dense (non-skipping) rank assignment: ties share a rank, next distinct
// score gets the very next integer (1,1,2,3...) instead of skip-ranking (1,1,3,4...).
// Assumes `im` is already sorted descending by total marks.
function applyDenseRank(im){
  var rank=0, prevTotal=null;
  im.forEach(function(m){
    if(prevTotal===null||m.total!==prevTotal) rank++;
    m._rank=rank;
    prevTotal=m.total;
  });
  return im;
}


function calcPercent(m1,m2,m3,m4,maximum){
  if(maximum<=0) return 0;
  return Math.min(100,((m1+m2+m3)/maximum)*100);
}
function calcIndvGradePoints(grade,cfg){
  if(grade==='A+') return parseInt(cfg.indvAp)||10;
  if(grade==='A')  return parseInt(cfg.indvA)||8;
  if(grade==='B+') return parseInt(cfg.indvBp)||6;
  if(grade==='B')  return parseInt(cfg.indvB)||4;
  if(grade==='C')  return parseInt(cfg.indvC)||2;
  return 0;
}
function calcGrpGradePoints(grade,cfg){
  if(grade==='A+') return parseInt(cfg.grpAp)||15;
  if(grade==='A')  return parseInt(cfg.grpA)||12;
  if(grade==='B+') return parseInt(cfg.grpBp)||9;
  if(grade==='B')  return parseInt(cfg.grpB)||6;
  if(grade==='C')  return parseInt(cfg.grpC)||3;
  return 0;
}

function saveMark(chestNo,itemId,numJudges,maxPerJudge){
  var marks=DB.marks(), cfg=DB.config();
  var m1=parseFloat(document.getElementById('m-j1')?document.getElementById('m-j1').value:0)||0;
  var m2=numJudges>=2?(parseFloat(document.getElementById('m-j2')?document.getElementById('m-j2').value:0)||0):0;
  var m3=numJudges>=3?(parseFloat(document.getElementById('m-j3')?document.getElementById('m-j3').value:0)||0):0;
  var m4=parseFloat(document.getElementById('m-grace')?document.getElementById('m-grace').value:0)||0;
  var maximum=numJudges*maxPerJudge;
  var pct=calcPercent(m1,m2,m3,m4,maximum);
  var grade=calcGrade(pct);
  var item=DB.items().find(function(i){return i.id===itemId;});
  var isGroup=item&&item.type==='group';
  var pts=isGroup?calcGrpGradePoints(grade,cfg):calcIndvGradePoints(grade,cfg);
  var total=m1+m2+m3+m4;
  var existing=marks.findIndex(function(m){return m.chestNo===chestNo&&m.itemId===itemId;});
  var rec={chestNo:chestNo,itemId:itemId,mark1:m1,mark2:m2,mark3:m3,mark4:m4,total:total,maximum:maximum,pct:Math.round(pct*10)/10,grade:grade,point:pts,rank:0};
  if(existing>=0){rec.codeLetter=marks[existing].codeLetter||'';marks[existing]=Object.assign({},marks[existing],rec);}
  else marks.push(rec);
  DB.saveMarks(marks);
  toast('Saved!');
}
function autoSaveMark(chestNo,itemId,numJudges,maxPerJudge){
  var j1=document.getElementById('m-'+chestNo+'-0');
  if(!j1||j1.value==='') return;
  var allMarks=DB.marks(), cfg=DB.config();
  var vals=[];
  for(var ji=0;ji<numJudges;ji++){
    var el=document.getElementById('m-'+chestNo+'-'+ji);
    if(!el||el.value===''){vals.push(0);continue;}
    var v=parseFloat(el.value)||0;
    if(v>maxPerJudge){ v=maxPerJudge; el.value=maxPerJudge; toast('Max mark is '+maxPerJudge,'error'); }
    if(v<0){ v=0; el.value=0; }
    vals.push(v);
  }
  var total=vals.reduce(function(a,b){return a+b;},0);
  var maximum=numJudges*maxPerJudge;
  var pct=maximum>0?Math.min(100,(total/maximum)*100):0;
  var grade=calcGrade(pct);
  var item=DB.items().find(function(i){return i.id===itemId;});
  var isGrp=item&&item.type==='group';
  var pts=isGrp?calcGrpGradePoints(grade,cfg):calcIndvGradePoints(grade,cfg);
  var rec={chestNo:chestNo,itemId:itemId,mark1:vals[0]||0,mark2:vals[1]||0,mark3:vals[2]||0,
           total:total,maximum:maximum,pct:Math.round(pct*10)/10,grade:grade,point:pts,rank:0};
  var ex=allMarks.findIndex(function(m){return m.chestNo===chestNo&&m.itemId===itemId;});
  if(ex>=0){rec.codeLetter=allMarks[ex].codeLetter||''; allMarks[ex]=Object.assign({},allMarks[ex],rec);}
  else allMarks.push(rec);
  DB.saveMarks(allMarks);
  _setPageUnsaved(false); // auto-saved, clear dirty flag
  var el2=document.getElementById('saved-'+chestNo);
  if(el2){
    el2.innerHTML='<span style="font-size:.85rem;font-weight:800;color:var(--green)">'+grade+'</span>'
      +'<span style="font-size:.78rem;color:var(--text2)">'+Math.round(pct)+'%</span>'
      +'<span style="font-size:.85rem;font-weight:800;color:var(--accent)">'+pts+' pts</span>';
    el2.style.cssText='display:flex;justify-content:space-between;align-items:center;padding:6px 12px;background:var(--bg3);border-radius:8px;margin-top:8px';
  }
}

function saveAllMarks(itemId, numJudges, maxPerJudge){
  var allMarks=DB.marks(), cfg=DB.config();
  var item=DB.items().find(function(i){return i.id===itemId;});
  var isGrp=item&&item.type==='group';
  var groups=DB.groups(), participants=DB.participants();
  var itemP=isGrp
    ?groups.filter(function(g){return g.itemId===itemId;}).map(function(g){return {chestNo:g.groupChestNo};})
    :participants.filter(function(p){return (p.items||[]).includes(itemId);});
  var saved=0;
  itemP.forEach(function(p){
    var j1=document.getElementById('m-'+p.chestNo+'-0');
    if(!j1||j1.value==='') return;
    var vals=[];
    for(var ji=0;ji<numJudges;ji++){
      var el=document.getElementById('m-'+p.chestNo+'-'+ji);
      var v=el&&el.value!==''?parseFloat(el.value)||0:0;
      if(v>maxPerJudge) v=maxPerJudge;
      if(v<0) v=0;
      vals.push(v);
    }
    var total=vals.reduce(function(a,b){return a+b;},0);
    var maximum=numJudges*maxPerJudge;
    var pct=maximum>0?Math.min(100,(total/maximum)*100):0;
    var grade=calcGrade(pct);
    var pts=isGrp?calcGrpGradePoints(grade,cfg):calcIndvGradePoints(grade,cfg);
    var rec={chestNo:p.chestNo,itemId:itemId,mark1:vals[0]||0,mark2:vals[1]||0,mark3:vals[2]||0,
             total:total,maximum:maximum,pct:Math.round(pct*10)/10,grade:grade,point:pts,rank:0};
    var ex=allMarks.findIndex(function(m){return m.chestNo===p.chestNo&&m.itemId===itemId;});
    if(ex>=0){rec.codeLetter=allMarks[ex].codeLetter||''; allMarks[ex]=Object.assign({},allMarks[ex],rec);}
    else allMarks.push(rec);
    saved++;
  });
  DB.saveMarks(allMarks);
  _setPageUnsaved(false);
  toast('Saved '+saved+' entries!');
}

function assignRanks(itemId){
  var marks=DB.marks(), cfg=DB.config(), items=DB.items();
  var item=items.find(function(i){return i.id===itemId;});
  var isGroup=!!(item&&item.type==='group');
  var itemMarks=marks.filter(function(m){return m.itemId===itemId&&m.total>0;});
  itemMarks.sort(function(a,b){return b.total-a.total;});
  // Dense (non-skipping) ranking: ties share a rank, next distinct score gets
  // the very next integer. e.g. scores 90,80,80,70 → ranks 1,2,2,3 (not 1,2,2,4).
  applyDenseRank(itemMarks);
  // Total Points = Grade Points + Rank Bonus (bonus decided strictly by mark-based
  // rank, never by grade — recomputed fresh each declare so it never double-counts).
  itemMarks.forEach(function(m){
    var gradePts=isGroup?calcGrpGradePoints(m.grade,cfg):calcIndvGradePoints(m.grade,cfg);
    var b1=parseInt(isGroup?cfg.grpRank1:cfg.indvRank1)||0;
    var b2=parseInt(isGroup?cfg.grpRank2:cfg.indvRank2)||0;
    var b3=parseInt(isGroup?cfg.grpRank3:cfg.indvRank3)||0;
    var bonus=m._rank===1?b1:m._rank===2?b2:m._rank===3?b3:0;
    m.rank=m._rank;
    m.point=gradePts+bonus;
  });
  itemMarks.forEach(function(ranked){
    var mi=marks.findIndex(function(m){return m.chestNo===ranked.chestNo&&m.itemId===ranked.itemId;});
    if(mi>=0) marks[mi]=Object.assign({},marks[mi],{rank:ranked.rank,point:ranked.point});
  });
  DB.saveMarks(marks);
}

function toggleDeclareInline(itemId, isModal){
  var items=DB.items();
  var idx=items.findIndex(function(i){return i.id===itemId;});
  if(idx<0) return;
  items[idx].declared=!items[idx].declared;
  DB.saveItems(items);
  if(items[idx].declared) assignRanks(itemId);
  toast(items[idx].declared?'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Declared!':'Results Un-declared');
  if(isModal){
    _pageUnsaved=false;
    _closeMarkModalClean();
  } else {
    // Collapse the item block and re-render marks list
    var d=document.getElementById('mi-'+itemId);
    if(d) d.style.display='none';
  }
  renderKeepScroll('marks',{filter:window._markFlt||'all',q:window._markQ||''});
}
function toggleDeclare(itemId){
  const items=DB.items();
  const idx=items.findIndex(i=>i.id===itemId);
  if(idx<0) return;
  items[idx].declared=!items[idx].declared;
  DB.saveItems(items);
  if(items[idx].declared) assignRanks(itemId);
  toast(items[idx].declared?'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Results Declared!':'Results Un-declared');
  // Collapse & stay on marks page
  var d=document.getElementById('mi-'+itemId);
  if(d) d.style.display='none';
  renderKeepScroll('marks',{filter:window._markFlt||'all',q:window._markQ||''});
}

// =============================================
// POINTS CALCULATION (only declared items count)
// =============================================
function calcTeamPoints(){
  var items=DB.items(),pts2=DB.participants(),marks=DB.marks(),teams=DB.teams(),cfg=DB.config(),groups=DB.groups();
  var tp={};
  teams.forEach(function(t){ tp[t.name]={total:0,aplus:0,r1:0,r2:0,r3:0,sections:{}}; });
  items.filter(function(i){return i.declared;}).forEach(function(item){
    // For this item, find top 3 by total marks (dense/non-skipping rank,
    // decided strictly by Total Marks — never by Grade)
    var itemMarks=marks.filter(function(m){return m.itemId===item.id&&m.grade&&m.total>0;}).sort(function(a,b){return b.total-a.total;});
    applyDenseRank(itemMarks);
    var rankMap={};
    itemMarks.forEach(function(m){ rankMap[m.chestNo]=m._rank; });
    itemMarks.forEach(function(m){
      var tn=null;
      var countsIndiv=true;
      if(item.type==='group'){
        var g=groups.find(function(g){return g.groupChestNo==m.chestNo&&g.itemId===item.id;});
        tn=g?g.team:null;
      } else {
        var p=pts2.find(function(p){return p.chestNo===m.chestNo;}); tn=p?p.team:null;
      }
      if(!tn||!tp[tn]) return;
      // Total Points = Grade Points + Rank Bonus (already computed & persisted on
      // m.point at declare time by assignRanks — falls back to a fresh calc if absent)
      var pts=(m.point!=null)?m.point:(item.type==='group'?calcGrpGradePoints(m.grade,cfg):calcIndvGradePoints(m.grade,cfg));
      tp[tn].total+=pts;
      if(m.grade==='A+') tp[tn].aplus++;
      var rank=rankMap[m.chestNo]||0;
      if(rank===1) tp[tn].r1++; else if(rank===2) tp[tn].r2++; else if(rank===3) tp[tn].r3++;
      if(!tp[tn].sections[item.section]) tp[tn].sections[item.section]={total:0,r1:0,r2:0,r3:0};
      tp[tn].sections[item.section].total+=pts;
      if(rank===1) tp[tn].sections[item.section].r1++; else if(rank===2) tp[tn].sections[item.section].r2++; else if(rank===3) tp[tn].sections[item.section].r3++;
    });
  });
  return tp;
}

function filterResultList(q, sec, flt){
  var items=DB.items(),participants=DB.participants(),marks=DB.marks(),groups=DB.groups();
  q=(q||'').toLowerCase(); flt=flt||'all';
  var cb=document.getElementById('r-clear-btn'); if(cb) cb.style.display=q?'':'none';
  var base=(sec==='All'?items:items.filter(function(i){return i.section===sec;}))
    .filter(function(item){return marks.some(function(m){return m.itemId===item.id&&m.total>0;})&&(!q||item.name.toLowerCase().includes(q));});
  var list=base.filter(function(item){
    if(flt==='declared') return item.declared;
    if(flt==='pending') return !item.declared;
    return true;
  });
  var el=document.getElementById('r-list');
  if(!el) return;
  el.innerHTML=!list.length
    ?'<div style="text-align:center;padding:30px;color:var(--text3)">No results found</div>'
    :list.map(function(item){
      var im=marks.filter(function(m){return m.itemId===item.id&&m.total>0;}).sort(function(a,b){return b.total-a.total;});
      applyDenseRank(im);
      var rows=im.slice(0,5).map(function(m){
        var grp=item.type==='group'?groups.find(function(g){return g.groupChestNo===m.chestNo&&g.itemId===item.id;}):null;
        var p=participants.find(function(pt){return pt.chestNo===m.chestNo;});
        var name=grp?grp.name:(p?p.name:'#'+m.chestNo), team=teamOf(grp?grp.team:(p?p.team:''));
        var rk=m._rank||'-';
        var col=rk===1?'var(--gold)':rk===2?'#c0c0c0':rk===3?'#cd7f32':'var(--text)';
        return '<div style="display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--border)">'
          +'<div class="rank-badge rank-'+(rk<=3?rk:'other')+'" style="flex-shrink:0">'+rk+'</div>'
          +'<div style="flex:1"><div style="font-size:.85rem;font-weight:700">'+name+'</div>'
          +'<div style="font-size:.7rem;color:var(--text3)">'+team+'</div></div>'
          +'<div style="text-align:right"><div style="font-size:.9rem;font-weight:800;color:'+col+'">'+(m.point||0)+' pts</div>'
          +'<div style="font-size:.7rem;color:var(--text3)">'+m.grade+'</div></div></div>';
      }).join('');
      var uid='rb-'+item.id+'-f';
      return '<div class="list-item" style="flex-direction:column;align-items:stretch;padding:0;overflow:hidden">'
        +'<div style="display:flex;align-items:center;gap:12px;padding:10px 14px;cursor:pointer" onclick="_openResultModal('+item.id+',\''+sec+'\',\''+flt+'\')">'
        +'<div class="list-avatar" style="background:var(--bg3);font-size:.7rem;font-weight:800;flex-shrink:0;color:var(--accent)">'+(item.code||'?')+'</div>'
        +'<div class="list-info" style="min-width:0"><div class="list-title" style="font-size:.85rem">'+item.name+'</div>'
        +'<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:2px">'
        +(item.declared?'<span class="badge badge-green" style="font-size:.6rem"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Declared</span>':'<span class="badge badge-orange" style="font-size:.6rem">Pending</span>')
        +'<span style="font-size:.68rem;color:var(--text3);padding:3px 0">'+item.section+'</span></div></div>'
        +'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;color:var(--text3)"><polyline points="6 9 12 15 18 9"/></svg>'
        +'</div></div>';
    }).join('');
}


function renderResults(data){
  data=data||{};
  var items=DB.items(),participants=DB.participants(),marks=DB.marks(),sections=DB.sections(),groups=DB.groups();
  var sec='All', q=(data.q||'').toLowerCase(), flt=data.filter||'all';
  window._resultsSection=sec;
  var base=items
    .filter(function(item){return marks.some(function(m){return m.itemId===item.id&&m.total>0;});})
    .filter(function(item){return !q||item.name.toLowerCase().includes(q);});
  var declaredCnt=base.filter(function(i){return i.declared;}).length;
  var pendingCnt=base.filter(function(i){return !i.declared;}).length;
  var filtered=base.filter(function(item){
    if(flt==='declared') return item.declared;
    if(flt==='pending') return !item.declared;
    return true;
  });
  var tabs='';// section tabs removed
  var fltBtns='<div style="display:flex;gap:6px;margin-bottom:10px">'
    +'<button class="btn btn-sm '+(flt==='all'?'btn-primary':'btn-secondary')+'" onclick="render(\'results\',{filter:\'all\'})">All ('+base.length+')</button>'
    +'<button class="btn btn-sm '+(flt==='declared'?'btn-primary':'btn-secondary')+'" style="color:'+(flt==='declared'?'':'var(--green)')+'" onclick="render(\'results\',{filter:\'declared\'})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Declared ('+declaredCnt+')</button>'
    +'<button class="btn btn-sm '+(flt==='pending'?'btn-primary':'btn-secondary')+'" style="color:'+(flt==='pending'?'':'#f0a500')+'" onclick="render(\'results\',{filter:\'pending\'})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/></svg> Pending ('+pendingCnt+')</button>'
    +'</div>';
  var resHtml=!filtered.length
    ?'<div style="text-align:center;padding:30px;color:var(--text3)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M5 4H3v2a4 4 0 0 0 4 4"/><path d="M19 4h2v2a4 4 0 0 1-4 4"/></svg> No results yet</div>'
    :filtered.map(function(item){
      var uid='rb-'+item.id;
      return '<div class="list-item" style="flex-direction:column;align-items:stretch;padding:0;overflow:hidden">'
        +'<div style="display:flex;align-items:center;gap:12px;padding:10px 14px;cursor:pointer" onclick="_openResultModal('+item.id+',\''+sec+'\',\''+flt+'\')">'
        +'<div class="list-avatar" style="background:var(--bg3);font-size:.7rem;font-weight:800;flex-shrink:0;color:var(--accent)">'+(item.code||'?')+'</div>'
        +'<div class="list-info" style="min-width:0"><div class="list-title" style="font-size:.85rem">'+item.name+'</div>'
        +'<div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:2px">'
        +(item.declared?'<span class="badge badge-green" style="font-size:.6rem"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Declared</span>':'<span class="badge badge-orange" style="font-size:.6rem">Pending</span>')
        +'<span style="font-size:.68rem;color:var(--text3);padding:3px 0">'+item.section+'</span>'
        +'</div></div>'
        +'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;color:var(--text3)"><polyline points="6 9 12 15 18 9"/></svg>'
        +'</div></div>';
    }).join('');
  return tabs+fltBtns
    +'<div style="margin-bottom:10px;position:relative">'
    +'<input class="form-input" style="margin-bottom:0;padding-right:36px" id="r-search" placeholder="Search items..." value="'+(data.q||'')+'"'
    +' oninput="filterResultList(this.value,\'All\',\''+flt+'\')">'
    +'<button id="r-clear-btn" onclick="document.getElementById(\'r-search\').value=\'\';filterResultList(\'\',\'All\',\''+flt+'\')" style="display:'+(data.q?'':'none')+';position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text3);font-size:1.1rem;cursor:pointer;padding:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>'
    +'</div>'
    +'<div id="r-list">'+resHtml+'</div>';
}

function toggleDeclareFromResults(itemId, sec, flt){
  const items=DB.items(), idx=items.findIndex(i=>i.id===itemId);
  if(idx<0) return;
  items[idx].declared=!items[idx].declared;
  DB.saveItems(items);
  if(items[idx].declared) assignRanks(itemId);
  toast(items[idx].declared?'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Declared! Points updated.':'Un-declared');
  renderKeepScroll('results',{section:sec||window._resultsSection||'All', filter:flt||'all'});
}

// =============================================
// MARKS MODAL
// =============================================
function _openMarkModal(itemId){
  var item=DB.items().find(function(i){return i.id===itemId;});
  if(!item) return;
  var marks=DB.marks(), cfg=DB.config();
  var nj=parseInt(cfg.maxJudges)||3, mj=parseInt(cfg.maxMarks)||100;
  var im=marks.filter(function(m){return m.itemId===itemId;});
  var groups=DB.groups(), participants2=DB.participants();
  var itemP2=item.type==='group'
    ?groups.filter(function(g){return g.itemId===item.id;})
    :participants2.filter(function(p){return (p.items||[]).includes(item.id);});
  var activeP2=itemP2.filter(function(p){var me=im.find(function(m){return m.chestNo===(item.type==='group'?p.groupChestNo:p.chestNo);});return !(me&&me.codeLetter==='?');});
  var allSaved2=activeP2.length>0&&activeP2.every(function(p){var me=im.find(function(m){return m.chestNo===(item.type==='group'?p.groupChestNo:p.chestNo);});return me&&me.total>0;});
  var declStyle2=allSaved2?'flex:1':'flex:1;opacity:.45;pointer-events:none';
  var declClick2=allSaved2?'onclick="toggleDeclareInline('+item.id+',true)"':'';
  var html='<div class="modal-handle"></div>'
    +'<button class="modal-close-btn" onclick="_closeMarkModal()">&times;</button>'
    +'<div class="modal-title" style="padding-right:44px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg> '+item.name+'</div>'
    +'<div style="font-size:.72rem;color:var(--text2);margin-bottom:6px">'+item.section
    +(item.code?'&nbsp;·&nbsp;Code <b style="color:var(--accent)">'+item.code+'</b>':'')+'</div>'
    +'<div style="font-size:.68rem;color:var(--text3);margin-bottom:10px">'+nj+' judge'+(nj>1?'s':'')+' &middot; max '+mj+' each</div>'
    +'<div style="max-height:50vh;overflow-y:auto;padding-right:2px;border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding-top:4px;margin-bottom:12px">'
    +renderInlineMarkEntry(item, im, nj, mj, true)
    +'</div>'
    +'<div style="display:flex;gap:8px;margin-bottom:10px">'
    +'<button class="btn btn-primary" style="flex:1" id="savebtn-'+item.id+'" onclick="saveInlineMarks('+item.id+','+nj+','+mj+',null,true)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h6"/></svg> Save All</button>'
    +'<button class="btn '+(item.declared?'btn-warning':'btn-success')+'" style="'+declStyle2+'" '+declClick2+'>'+(item.declared?'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Undeclare':'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a1 1 0 0 0 1 1h1l3 6h2l-2-6h5l7 4V6l-7 4H4a1 1 0 0 0-1 1Z"/></svg> Declare')+'</button>'
    +'</div>'
    +'<button class="btn btn-secondary" style="width:100%" onclick="_closeMarkModal()">Close</button>';
  showModal(html, {noDirtyGuard:true});
  window._activeMarkModalItemId=itemId;
}

function _closeMarkModal(){
  if(_pageUnsaved){
    var itemId=window._activeMarkModalItemId;
    var cfg=DB.config();
    var nj=parseInt(cfg.maxJudges)||3, mj=parseInt(cfg.maxMarks)||100;
    _showInModalUnsavedConfirm(
      function(){ // Save & Continue — inputs still in DOM
        saveInlineMarks(itemId, nj, mj, null, true);
      },
      function(){ // Don't Save
        _pageUnsaved=false;
        _closeMarkModalClean();
      }
    );
    return;
  }
  _closeMarkModalClean();
}

function _closeMarkModalClean(){
  _pageUnsaved=false;
  window._activeMarkModalItemId=null;
  _closeModalClean();
}

// =============================================
// RESULTS MODAL
// =============================================
function _openResultModal(itemId, sec, flt){
  var items=DB.items(), marks=DB.marks(), groups=DB.groups(), participants=DB.participants();
  var item=items.find(function(i){return i.id===itemId;});
  if(!item) return;
  sec=sec||'All'; flt=flt||'all';
  var im=marks.filter(function(m){return m.itemId===itemId&&m.total>0;})
    .sort(function(a,b){return b.total-a.total;});
  applyDenseRank(im);
  var rows=im.map(function(m){
    var grp=item.type==='group'?groups.find(function(g){return g.groupChestNo===m.chestNo&&g.itemId===itemId;}):null;
    var p=participants.find(function(pt){return pt.chestNo===m.chestNo;});
    var name=grp?grp.name:(p?p.name:'#'+m.chestNo);
    var team=teamOf(grp?grp.team:(p?p.team:''));
    var rk=m._rank||'-';
    var col=rk===1?'var(--gold)':rk===2?'#c0c0c0':rk===3?'#cd7f32':'var(--text)';
    return '<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">'
      +'<div class="rank-badge rank-'+(rk<=3?rk:'other')+'" style="flex-shrink:0">'+rk+'</div>'
      +'<div style="flex:1;min-width:0"><div style="font-size:.88rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+name+'</div>'
      +'<div style="font-size:.72rem;color:var(--text3)">'+team+'</div></div>'
      +'<div style="text-align:right;flex-shrink:0"><div style="font-size:.92rem;font-weight:800;color:'+col+'">'+(m.point||0)+' pts</div>'
      +'<div style="font-size:.7rem;color:var(--text3)">'+m.grade+'&nbsp;·&nbsp;'+Math.round(m.pct||0)+'%</div></div></div>';
  }).join('');
  var declBtn='<button class="btn '+(item.declared?'btn-warning':'btn-success')+'" style="flex:1" onclick="_toggleDeclareModal('+itemId+',\''+sec+'\',\''+flt+'\')">'
    +(item.declared?'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Undeclare':'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a1 1 0 0 0 1 1h1l3 6h2l-2-6h5l7 4V6l-7 4H4a1 1 0 0 0-1 1Z"/></svg> Declare')+'</button>';
  var shareBtn=item.declared
    ?'<button class="btn btn-secondary" style="flex:1" onclick="shareResultImage('+itemId+')"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg> Share</button>'
    :'';
  var html='<div class="modal-handle"></div>'
    +'<button class="modal-close-btn" onclick="closeModal()">&times;</button>'
    +'<div class="modal-title" style="padding-right:44px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M5 4H3v2a4 4 0 0 0 4 4"/><path d="M19 4h2v2a4 4 0 0 1-4 4"/></svg> '+item.name+'</div>'
    +'<div style="display:flex;align-items:center;gap:8px;margin-bottom:14px">'
    +'<span style="font-size:.72rem;color:var(--text2)">'+item.section+(item.code?'&nbsp;·&nbsp;Code <b style="color:var(--accent)">'+item.code+'</b>':'')+'</span>'
    +(item.declared?'<span class="badge badge-green" style="font-size:.62rem"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Declared</span>':'<span class="badge badge-orange" style="font-size:.62rem">Pending</span>')
    +'</div>'
    +(rows?'<div style="max-height:55vh;overflow-y:auto;padding-right:2px">'+rows+'</div>'
      :'<div style="text-align:center;padding:20px;color:var(--text3)">No marks available</div>')
    +'<div style="display:flex;gap:8px;margin-top:14px">'+declBtn+shareBtn+'</div>'
    +'<div class="divider" style="margin:10px 0"></div>'
    +'<button class="btn btn-secondary" style="width:100%" onclick="closeModal()">Close</button>';
  window._resultModalCtx={itemId:itemId, sec:sec, flt:flt};
  showModal(html, {noDirtyGuard:true});
}

function _toggleDeclareModal(itemId, sec, flt){
  var items=DB.items();
  var idx=items.findIndex(function(i){return i.id===itemId;});
  if(idx<0) return;
  items[idx].declared=!items[idx].declared;
  DB.saveItems(items);
  if(items[idx].declared) assignRanks(itemId);
  toast(items[idx].declared?'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Declared! Points updated.':'Un-declared');
  // Refresh modal with updated state
  _openResultModal(itemId, sec, flt);
  // Also refresh the background results list
  renderKeepScroll('results',{filter:flt||'all'});
}

// =============================================
// CODES MODAL
// =============================================
function _openCodeModal(itemId){
  var items=DB.items(), participants=DB.participants(), marks=DB.marks(), groups=DB.groups();
  var item=items.find(function(i){return i.id===itemId;});
  if(!item) return;
  var itemP=item.type==='group'
    ?groups.filter(function(g){return g.itemId===item.id;}).map(function(g){return {chestNo:g.groupChestNo,name:g.name,team:g.team,section:g.section};})
    :participants.filter(function(p){return (p.items||[]).includes(item.id);});
  var im=marks.filter(function(m){return m.itemId===item.id;});
  var hasMarks=im.some(function(m){return m.total>0;});
  var rows=itemP.map(function(p){
    var m=im.find(function(mk){return mk.chestNo===p.chestNo;});
    var code=m&&m.codeLetter?m.codeLetter:'';
    var isAbsent=code==='?';
    var miss=!code;
    var iid='cl_'+item.id+'_'+p.chestNo;
    if(isAbsent){
      return '<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border);opacity:.65">'
        +'<div style="flex:1;min-width:0">'
        +'<div style="font-size:.88rem;font-weight:600;text-decoration:line-through;color:var(--text3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+(item.type==='group'?getGroupDisplayName(item.id,p.name):p.name)+'</div>'
        +'<div style="font-size:.72rem;color:var(--text3)">#'+p.chestNo+teamDot(p.team)+' · <span style="color:#ff7070;font-weight:700">Absent</span></div>'
        +'</div>'
        +'<input id="'+iid+'" type="text" maxlength="3" value="?" placeholder="?"'
        +' style="width:58px;text-align:center;font-weight:800;font-size:1rem;border:2px solid rgba(255,80,80,.5);border-radius:8px;background:rgba(255,80,80,.1);color:#ff7070;padding:6px 4px;outline:none;text-transform:uppercase;flex-shrink:0"'
        +' oninput="this.value=this.value.toUpperCase();liveCheckCodeDup(this,'+item.id+','+p.chestNo+');window._tempSaveCB=function(){saveItemCodes('+item.id+',null,true);};_setPageUnsaved(true,\'Code Letters\')"'
        +'></div>';
    }
    return '<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)">'
      +'<div style="flex:1;min-width:0"><div style="font-size:.88rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+(item.type==='group'?getGroupDisplayName(item.id,p.name):p.name)+'</div>'
      +'<div style="font-size:.72rem;color:var(--text3)">#'+p.chestNo+teamDot(p.team)+'</div></div>'
      +'<input id="'+iid+'" type="text" maxlength="3" value="'+code+'" placeholder="—"'
      +' style="width:58px;text-align:center;font-weight:800;font-size:1rem;border:2px solid '+(miss?'rgba(255,80,80,.4)':'var(--accent)44')+';border-radius:8px;background:'+(miss?'rgba(255,80,80,.08)':'var(--accent)11')+';color:'+(miss?'#ff7070':'var(--accent)')+';padding:6px 4px;outline:none;text-transform:uppercase;flex-shrink:0"'
      +' oninput="this.value=this.value.toUpperCase();liveCheckCodeDup(this,'+item.id+','+p.chestNo+');window._tempSaveCB=function(){saveItemCodes('+item.id+',null,true);};_setPageUnsaved(true,\'Code Letters\')"'
      +'></div>';
  }).join('');
  var html='<div class="modal-handle"></div>'
    +'<button class="modal-close-btn" onclick="_closeCodeModal()">&times;</button>'
    +'<div class="modal-title" style="padding-right:44px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3h12l4 4v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M8 10h8"/><path d="M8 14h8"/><path d="M8 18h5"/></svg> '+item.name+'</div>'
    +'<div style="font-size:.72rem;color:var(--text2);margin-bottom:12px">'+item.section
    +(item.code?'&nbsp;·&nbsp;Item Code <b style="color:var(--accent)">'+item.code+'</b>':'')
    +'&nbsp;·&nbsp;'+itemP.length+' participants</div>'
    +(hasMarks?'<div style="font-size:.72rem;color:#f0a500;background:rgba(240,165,0,.08);border:1px solid rgba(240,165,0,.25);border-radius:8px;padding:8px 10px;margin-bottom:10px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg> Marks already entered — changing codes will clear all mark data for this item.</div>':'')
    +'<div style="display:flex;gap:8px;margin-bottom:10px">'
    +(hasMarks
      ?'<button class="btn btn-warning btn-sm" style="flex:1" onclick="assignCodesSafe('+item.id+',true)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18h1.4a3 3 0 0 0 2.5-1.3l5.4-8.4a3 3 0 0 1 2.5-1.3H19"/><path d="M16 3h5v5"/><path d="M2 6h1.4a3 3 0 0 1 2.5 1.3l.5.7"/><path d="M14.5 15l.5.7a3 3 0 0 0 2.5 1.3H19"/><path d="M16 21h5v-5"/></svg> Re-assign Codes</button>'
      :'<button class="btn btn-primary btn-sm" style="flex:1" onclick="assignCodes('+item.id+')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18h1.4a3 3 0 0 0 2.5-1.3l5.4-8.4a3 3 0 0 1 2.5-1.3H19"/><path d="M16 3h5v5"/><path d="M2 6h1.4a3 3 0 0 1 2.5 1.3l.5.7"/><path d="M14.5 15l.5.7a3 3 0 0 0 2.5 1.3H19"/><path d="M16 21h5v-5"/></svg> Auto Assign</button>')
    +'</div>'
    +'<div style="font-size:.7rem;color:var(--text3);background:var(--bg2);border-radius:6px;padding:6px 10px;margin-bottom:10px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-5"/><path d="M12 8h.01"/></svg> Enter <b>?</b> to mark a participant as <b>absent</b> — excluded from mark entry.</div>'
    +'<div style="max-height:48vh;overflow-y:auto;padding-right:2px">'+rows+'</div>'
    +'<div style="display:flex;gap:8px;margin-top:14px">'
    +'<button class="btn btn-success" style="flex:1" onclick="saveItemCodes('+item.id+',null,true)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h6"/></svg> Save Codes</button>'
    +'<button class="btn btn-secondary" style="flex:1" onclick="_closeCodeModal()">Close</button>'
    +'</div>';
  showModal(html, {noDirtyGuard:true});
  window._activeCodeModalItemId=itemId;
}

function _closeCodeModal(){
  if(_pageUnsaved){
    var itemId=window._activeCodeModalItemId;
    _showInModalUnsavedConfirm(
      function(){ // Save & Continue — inputs still in DOM
        saveItemCodes(itemId, null, true);
      },
      function(){ // Don't Save
        _pageUnsaved=false;
        _closeCodeModalClean();
      }
    );
    return;
  }
  _closeCodeModalClean();
}

function _closeCodeModalClean(){
  _pageUnsaved=false;
  window._activeCodeModalItemId=null;
  _closeModalClean();
}

// =============================================
// IN-MODAL UNSAVED CONFIRM OVERLAY
// Shows a semi-transparent confirm on TOP of existing modal content
// so inputs remain in DOM and can be read by the save callback.
// =============================================
function _showInModalUnsavedConfirm(onSave, onDiscard){
  var mc=document.getElementById('modalContent');
  if(!mc) return;
  // Make sure parent is positioned so absolute overlay works
  mc.style.position='relative';
  var ov=document.createElement('div');
  ov.id='_imcOverlay';
  ov.style.cssText='position:absolute;inset:0;background:rgba(15,15,20,0.93);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:50;border-radius:16px;padding:28px;text-align:center;backdrop-filter:blur(2px)';
  ov.innerHTML='<div style="font-size:2.2rem;margin-bottom:10px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg>️</div>'
    +'<div style="font-size:1rem;font-weight:800;margin-bottom:6px;color:var(--gold)">Unsaved Changes</div>'
    +'<div style="font-size:.85rem;color:var(--text2);margin-bottom:22px">You have unsaved changes.<br>What would you like to do?</div>'
    +'<div style="display:flex;flex-direction:column;gap:10px;width:100%">'
    +'<button class="btn btn-primary" id="_imcSaveBtn"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h6"/></svg> Save &amp; Continue</button>'
    +'<button class="btn btn-danger"   id="_imcDiscardBtn"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v18"/><path d="M4 21V5a2 2 0 0 1 2-2h8v18H6a2 2 0 0 1-2-2Z"/><path d="M14 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><circle cx="9" cy="12" r="0.5" fill="currentColor"/></svg> Don\'t Save</button>'
    +'<button class="btn btn-secondary" id="_imcCancelBtn"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg> Cancel</button>'
    +'</div>';
  mc.appendChild(ov);
  document.getElementById('_imcSaveBtn').onclick=function(){
    ov.remove();
    if(onSave) onSave();
  };
  document.getElementById('_imcDiscardBtn').onclick=function(){
    ov.remove();
    if(onDiscard) onDiscard();
  };
  document.getElementById('_imcCancelBtn').onclick=function(){
    ov.remove();
  };
}
// =============================================
function renderTeamPoints(data){
  data=data||{};
  var showRanks=data.showRanks||false;
  var showSection=data.showSection||'';
  const tp=calcTeamPoints();
  const sorted=Object.entries(tp).sort((a,b)=>b[1].total-a[1].total);
  const declared=DB.items().filter(i=>i.declared).length;
  const sections=DB.sections();

  // Section contribution breakdown for a team
  function sectionBreakdown(pts){
    var rows=Object.entries(pts.sections).filter(([s,d])=>d.total>0).sort((a,b)=>b[1].total-a[1].total);
    if(!rows.length) return '<div style="font-size:.75rem;color:var(--text3);padding:8px">No points yet</div>';
    return '<table class="pts-table" style="margin-top:8px"><tr><th>Section</th><th>Pts</th><th><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg></th><th><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg></th><th><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg></th></tr>'
      +rows.map(([sec,d])=>'<tr><td style="font-size:.78rem">'+sec+'</td><td style="font-weight:700;color:var(--accent)">'+d.total+'</td><td style="color:var(--gold)">'+(d.r1||0)+'</td><td style="color:#c0c0c0">'+(d.r2||0)+'</td><td style="color:#cd7f32">'+(d.r3||0)+'</td></tr>').join('')
      +'</table>';
  }

  return `
  <div class="card" style="background:rgba(240,165,0,.05);border-color:rgba(240,165,0,.2);margin-bottom:12px">
    <div style="font-size:.78rem;color:var(--text2)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg> Only <b style="color:var(--accent)">${declared} declared</b> events count towards points.</div>
  </div>
  ${sorted.length>0&&sorted[0][1].total>0?`
  <div class="card" style="background:linear-gradient(135deg,rgba(255,215,0,.12),rgba(240,165,0,.12));border-color:rgba(255,215,0,.4);margin-bottom:12px">
    <div style="text-align:center;padding:8px 0">
      <div style="font-size:2.4rem"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M5 4H3v2a4 4 0 0 0 4 4"/><path d="M19 4h2v2a4 4 0 0 1-4 4"/></svg></div>
      <div style="font-size:.7rem;font-weight:700;color:var(--text2);text-transform:uppercase;letter-spacing:2px;margin-top:4px">Overall Champion</div>
      <div style="font-size:1.5rem;font-weight:900;color:var(--gold);margin-top:6px">${sorted[0][0]}</div>
      <div style="font-size:1.1rem;font-weight:800;color:var(--accent);margin-top:2px">${sorted[0][1].total} Points</div>
    </div>
  </div>`:''}
  <div class="card" style="overflow-x:auto">
    <div class="card-header">
      <div class="card-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M5 4H3v2a4 4 0 0 0 4 4"/><path d="M19 4h2v2a4 4 0 0 1-4 4"/></svg> Overall Team Standings</div>
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
        <button class="btn btn-sm ${showRanks?'btn-primary':'btn-secondary'}" onclick="render('teamPoints',{showRanks:${!showRanks}})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg> ${showRanks?'Hide':'Show'} Ranks</button>
        <button class="btn btn-secondary btn-sm" onclick="shareTeamPointsImage()" title="Share"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg></button>
        <div style="display:flex;gap:3px;background:var(--bg3);padding:3px;border-radius:8px">
          <span onclick="setPrintSize('normal')" style="padding:4px 8px;border-radius:6px;font-size:.66rem;font-weight:700;cursor:pointer;${getPrintSize()==='normal'?'background:var(--accent);color:#fff':'color:var(--text3)'}">N</span>
          <span onclick="setPrintSize('big')" style="padding:4px 8px;border-radius:6px;font-size:.66rem;font-weight:700;cursor:pointer;${getPrintSize()!=='normal'?'background:var(--accent);color:#fff':'color:var(--text3)'}">B</span>
        </div>
        <button class="btn btn-primary btn-sm" onclick="printTeamPoints()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg></button>
      </div>
    </div>
    <table class="pts-table">
      <tr><th>#</th><th class="team-only">Team</th>${showRanks?'<th><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg></th><th><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg></th><th><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg></th><th>A+</th>':''}<th>Points</th></tr>
      ${sorted.map(([name,pts],idx)=>`
      <tr>
        <td><div class="rank-badge rank-${idx<3?idx+1:'other'}" style="width:24px;height:24px;font-size:.72rem">${idx+1}</div></td>
        <td style="font-weight:700;font-size:.85rem">${name}</td>
        ${showRanks?`<td style="color:var(--gold)">${pts.r1||0}</td><td style="color:#c0c0c0">${pts.r2||0}</td><td style="color:#cd7f32">${pts.r3||0}</td><td style="color:var(--purple)">${pts.aplus||0}</td>`:''}
        <td style="font-weight:800;color:var(--accent);font-size:1rem">${pts.total}</td>
      </tr>`).join('')}
    </table>
  </div>`;
}

// =============================================
// SECTION-WISE POINTS
// =============================================
function renderSectionPoints(){
  const tp=calcTeamPoints(), sections=DB.sections(), teams=DB.teams();
  const declared=DB.items().filter(i=>i.declared).length;
  return `
  <div class="card" style="background:rgba(240,165,0,.05);border-color:rgba(240,165,0,.2);margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
    <div style="font-size:.78rem;color:var(--text2)">Based on <b style="color:var(--accent)">${declared} declared</b> events</div>
    <div style="display:flex;gap:3px;background:var(--bg3);padding:3px;border-radius:8px">
      <span onclick="setPrintSize('normal')" style="padding:4px 10px;border-radius:6px;font-size:.7rem;font-weight:700;cursor:pointer;${getPrintSize()==='normal'?'background:var(--accent);color:#fff':'color:var(--text3)'}">Normal</span>
      <span onclick="setPrintSize('big')" style="padding:4px 10px;border-radius:6px;font-size:.7rem;font-weight:700;cursor:pointer;${getPrintSize()!=='normal'?'background:var(--accent);color:#fff':'color:var(--text3)'}">Big</span>
    </div>
  </div>
  ${sections.map(section=>{
    const sectionData=Object.entries(tp).map(([name,pts])=>({name,pts:pts.sections[section]||{total:0,r1:0,r2:0,r3:0}})).filter(x=>x.pts.total>0||x.pts.r1>0||x.pts.r2>0).sort((a,b)=>b.pts.total-a.pts.total);
    if(sectionData.length===0) return '';
    return `
    <div class="card" style="overflow-x:auto;margin-bottom:12px">
      <div class="card-header"><div class="card-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h6l2 3h8a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/></svg> ${section}</div><button class="btn btn-primary btn-sm" onclick="printSectionPoints('${section}')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg></button></div>
      <table class="pts-table">
        <tr><th>#</th><th class="team-only">Team</th><th><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg></th><th><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg></th><th><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg></th><th>Pts</th></tr>
        ${sectionData.map((d,idx)=>`
        <tr>
          <td><div class="rank-badge rank-${idx<3?idx+1:'other'}" style="width:22px;height:22px;font-size:.68rem">${idx+1}</div></td>
          <td style="font-size:.82rem;font-weight:600;max-width:120px;overflow:hidden;text-overflow:ellipsis">${d.name}</td>
          <td style="color:var(--gold)">${d.pts.r1||0}</td><td style="color:#c0c0c0">${d.pts.r2||0}</td><td style="color:#cd7f32">${d.pts.r3||0}</td>
          <td style="font-weight:800;color:var(--accent)">${d.pts.total}</td>
        </tr>`).join('')}
      </table>
    </div>`;
  }).join('')||'<div style="text-align:center;padding:30px;color:var(--text3)">No declared results yet</div>'}`;
}

// =============================================
// POINTS TAB (2-column menu)
// =============================================
function renderPoints(){
  const svgTeamPts=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`;
  const svgResult=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`;
  const svgWinner=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>`;
  const svgCert=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`;
  const svgIndv=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
  const svgDetail=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`;
  const svgSection=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`;
  const declared=DB.items().filter(i=>i.declared).length;
  return `
  <div class="card" style="background:rgba(240,165,0,.05);border-color:rgba(240,165,0,.2);margin-bottom:12px">
    <div style="font-size:.78rem;color:var(--text2)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg>️ Points are based on <b style="color:var(--accent)">${declared} declared</b> events.</div>
  </div>
  <div class="menu-grid">
    <div class="menu-card team-only" onclick="navigate('teamPoints')">
      <div class="mc-icon">${svgTeamPts}</div>
      <div class="mc-title">Team Points</div><div class="mc-sub">Overall standings</div>
    </div>
    <div class="menu-card" onclick="navigate('winnerList')">
      <div class="mc-icon">${svgWinner}</div>
      <div class="mc-title">Winner List</div><div class="mc-sub">All declared winners</div>
    </div>
    <div class="menu-card" onclick="navigate('certificates')">
      <div class="mc-icon">${svgCert}</div>
      <div class="mc-title">Certificate</div><div class="mc-sub">Generate certs</div>
    </div>
    <div class="menu-card team-only" onclick="navigate('sectionPoints')">
      <div class="mc-icon">${svgSection}</div>
      <div class="mc-title">Section Wise</div><div class="mc-sub">Points by section</div>
    </div>
    <div class="menu-card" onclick="navigate('individualDetailed')">
      <div class="mc-icon">${svgDetail}</div>
      <div class="mc-title">Indv. Detailed</div><div class="mc-sub">Item-wise breakdown</div>
    </div>
    <div class="menu-card" onclick="navigate('individualPoints')">
      <div class="mc-icon">${svgIndv}</div>
      <div class="mc-title">Individual Point</div><div class="mc-sub">Student summary</div>
    </div>
  </div>`;
}


function calcIndvPoints(p,declaredItems,marks,cfg){
  var total=0,stage=0,offStage=0,r1=0,r2=0,r3=0,aplus=0;
  declaredItems.forEach(function(item){
    if(item.type==='group') return; // group items excluded from individual champion
    if(!_itemCountsIndiv(item)) return; // excluded from individual championship (Open Section item setting)
    var m=marks.find(function(mk){return mk.chestNo===p.chestNo&&mk.itemId===item.id&&mk.grade;});
    if(!m) return;
    var pts=(m.point!=null)?m.point:calcIndvGradePoints(m.grade,cfg);
    if(pts>0){
      total+=pts;
      if(item.isStage) stage+=pts; else offStage+=pts;
    }
    if(m.grade==='A+') aplus++;
    if(m.rank===1) r1++; else if(m.rank===2) r2++; else if(m.rank===3) r3++;
  });
  return {total,stage,offStage,r1,r2,r3,aplus};
}

function renderIndividualPoints(data){
  data=data||{};
  const participants=DB.participants(), marks=DB.marks(), items=DB.items(), cfg=DB.config();
  const sections=DB.sections(), activeSection=data.section||'All';
  const activeTab=data.tab||'overall';
  const declaredItems=items.filter(i=>i.declared);
  const filtered=activeSection==='All'?participants:participants.filter(p=>p.section===activeSection);
  const indvPoints=filtered.map(p=>({p,...calcIndvPoints(p,declaredItems,marks,cfg)})).filter(x=>x.total>0||x.r1>0);
  const sorted={
    overall:[...indvPoints].sort((a,b)=>b.total-a.total),
    stage:[...indvPoints].filter(x=>x.stage>0).sort((a,b)=>b.stage-a.stage),
    offstage:[...indvPoints].filter(x=>x.offStage>0).sort((a,b)=>b.offStage-a.offStage),
  };
  const current=sorted[activeTab]||sorted.overall;
  const ptKey=activeTab==='stage'?'stage':activeTab==='offstage'?'offStage':'total';
  return `
  <div class="tabs">
    <div class="tab ${activeSection==='All'?'active':''}" onclick="render('individualPoints',{section:'All',tab:'${activeTab}'})">All</div>
    ${sections.map(s=>`<div class="tab ${activeSection===s?'active':''}" onclick="render('individualPoints',{section:'${s}',tab:'${activeTab}'})">${s}</div>`).join('')}
  </div>
  <div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap">
    <button class="btn ${activeTab==='overall'?'btn-primary':'btn-secondary'} btn-sm" onclick="render('individualPoints',{section:'${activeSection}',tab:'overall'})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M5 4H3v2a4 4 0 0 0 4 4"/><path d="M19 4h2v2a4 4 0 0 1-4 4"/></svg> Overall</button>
    <button class="btn ${activeTab==='stage'?'btn-primary':'btn-secondary'} btn-sm" onclick="render('individualPoints',{section:'${activeSection}',tab:'stage'})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v5"/><path d="M8 22h8"/></svg> Stage Champion</button>
    <button class="btn ${activeTab==='offstage'?'btn-primary':'btn-secondary'} btn-sm" onclick="render('individualPoints',{section:'${activeSection}',tab:'offstage'})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>️ Off-Stage Champion</button>
    <button class="btn btn-secondary btn-sm" style="margin-left:auto" onclick="printIndvPoints('${activeSection}','${activeTab}')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg> Print</button>
    <div style="display:flex;gap:3px;background:var(--bg3);padding:3px;border-radius:8px">
      <span onclick="setPrintSize('normal')" style="padding:4px 10px;border-radius:6px;font-size:.7rem;font-weight:700;cursor:pointer;${getPrintSize()==='normal'?'background:var(--accent);color:#fff':'color:var(--text3)'}">Normal</span>
      <span onclick="setPrintSize('big')" style="padding:4px 10px;border-radius:6px;font-size:.7rem;font-weight:700;cursor:pointer;${getPrintSize()!=='normal'?'background:var(--accent);color:#fff':'color:var(--text3)'}">Big</span>
    </div>
  </div>
  ${current.length>0&&current[0][ptKey]>0?`
  <div class="card" style="background:linear-gradient(135deg,rgba(255,215,0,.1),rgba(240,165,0,.1));border-color:rgba(255,215,0,.3);margin-bottom:12px">
    <div style="display:flex;align-items:center;gap:12px">
      <div style="font-size:2rem"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M5 4H3v2a4 4 0 0 0 4 4"/><path d="M19 4h2v2a4 4 0 0 1-4 4"/></svg></div>
      <div style="flex:1"><div style="font-size:.68rem;color:var(--text2);text-transform:uppercase;letter-spacing:1px">${activeTab==='stage'?'On-Stage Champion':activeTab==='offstage'?'Off-Stage Champion':'Overall Individual Champion'}</div>
      <div style="font-size:1.1rem;font-weight:800;color:var(--gold)">${current[0].p.name}</div>
      <div style="font-size:.75rem;color:var(--text2)">${isIndiv()?'':current[0].p.team+' · '}${current[0].p.section} · ${current[0][ptKey]} pts</div></div>
      <button class="btn btn-secondary btn-sm btn-icon" onclick="shareIndvChampionPoster('${activeSection}','${activeTab}')" title="Share Champion Poster"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg></button>
    </div>
  </div>`:''}
  ${current.length===0?'<div style="text-align:center;padding:30px;color:var(--text3)">No points yet — declare results first</div>':
    `<div class="card" style="overflow-x:auto">
    <table class="pts-table">
      <tr><th>#</th><th>Name</th><th class="team-only">Group</th><th><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg></th><th><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg></th><th><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg></th><th>Pts</th></tr>
      ${current.map((x,idx)=>`
      <tr>
        <td><div class="rank-badge rank-${idx<3?idx+1:'other'}" style="width:22px;height:22px;font-size:.68rem">${idx+1}</div></td>
        <td style="font-size:.82rem;font-weight:700">${x.p.name}<div style="font-size:.68rem;color:var(--text3)">#${x.p.chestNo} · ${x.p.section}</div></td>
        <td class="team-only" style="font-size:.75rem">${x.p.team}</td>
        <td style="color:var(--gold)">${x.r1}</td><td style="color:#c0c0c0">${x.r2}</td><td style="color:#cd7f32">${x.r3}</td>
        <td style="font-weight:800;color:var(--accent)">${x[ptKey]}</td>
      </tr>`).join('')}
    </table></div>`}`;
}

// =============================================
// INDIVIDUAL DETAILED POINTS
// =============================================
function renderIndividualDetailed(data){
  data=data||{};
  var cfg=DB.config(),participants=DB.participants(),marks=DB.marks(),items=DB.items(),sections=DB.sections();
  var sec=data.section||'All';
  var sortBy=data.sort||'name'; // 'name' or 'marks'
  var decl=items.filter(function(i){return i.declared&&i.type!=='group';});
  var filtered=sec==='All'?participants:participants.filter(function(p){return p.section===sec;});
  var tabs='<div class="tabs"><div class="tab '+(sec==='All'?'active':'')+'" onclick="render(\'individualDetailed\',{section:\'All\',sort:\''+sortBy+'\'})">All</div>'
    +sections.map(function(s){return '<div class="tab '+(sec===s?'active':'')+'" onclick="render(\'individualDetailed\',{section:\''+s+'\',sort:\''+sortBy+'\'})">'+s+'</div>';}).join('')+'</div>';
  // Build with totals for sorting
  var withTotals=filtered.map(function(p){
    var pItems=decl.filter(function(item){return (p.items||[]).includes(item.id);});
    var total=0;
    pItems.forEach(function(item){
      var m=marks.find(function(mk){return mk.itemId===item.id&&mk.chestNo===p.chestNo;});
      if(m&&m.grade&&_itemCountsIndiv(item)) total+=((m.point!=null)?m.point:calcIndvGradePoints(m.grade,cfg));
    });
    return {p,pItems,total};
  }).filter(function(x){return x.pItems.length>0;});
  // Always sort by marks (highest first)
  withTotals.sort(function(a,b){return b.total-a.total;});
  var sortBtns='<div style="display:flex;gap:8px;align-items:center;margin-bottom:12px;flex-wrap:wrap">'
    +'<div style="position:relative;flex:1;min-width:140px">'
    +'<input class="form-input" style="margin-bottom:0;padding-right:36px" id="indv-det-search" placeholder="Search by name or team..." oninput="filterIndvDetailed(this.value)">'
    +'<button id="indv-det-clear" onclick="filterIndvDetailed(\'\');document.getElementById(\'indv-det-search\').value=\'\'" style="display:none;position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--text3);font-size:1.1rem;cursor:pointer;padding:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>'
    +'</div>'
    +'<div style="display:flex;gap:3px;background:var(--bg3);padding:3px;border-radius:8px">'
    +'<span onclick="setPrintSize(\'normal\')" style="padding:4px 10px;border-radius:6px;font-size:.7rem;font-weight:700;cursor:pointer;'+(getPrintSize()==='normal'?'background:var(--accent);color:#fff':'color:var(--text3)')+'">Normal</span>'
    +'<span onclick="setPrintSize(\'big\')" style="padding:4px 10px;border-radius:6px;font-size:.7rem;font-weight:700;cursor:pointer;'+(getPrintSize()!=='normal'?'background:var(--accent);color:#fff':'color:var(--text3)')+'">Big</span>'
    +'</div>'
    +'<button class="btn btn-secondary btn-sm" onclick="printIndvDetailed(\''+sec+'\')">'+'<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg> Print</button>'
    +'</div>';
  var cards=withTotals.map(function(x){
    var p=x.p, pItems=x.pItems, total=x.total;
    var rows=pItems.map(function(item){
      var m=marks.find(function(mk){return mk.itemId===item.id&&mk.chestNo===p.chestNo;});
      var pts=m&&m.grade?((m.point!=null)?m.point:calcIndvGradePoints(m.grade,cfg)):0;
      var hasM=m&&m.total>0;
      return '<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid var(--border)">'
        +'<div style="font-size:.82rem">'+item.name+'</div>'
        +'<div style="display:flex;gap:10px;align-items:center">'
        +(hasM?'<span style="font-size:.72rem;color:var(--text3)">'+m.grade+' &middot; '+Math.round(m.pct||0)+'%</span>':'')
        +'<span style="font-weight:800;color:var(--accent)">'+(pts>0?pts+' pts':'-')+'</span>'
        +'</div></div>';
    }).join('');
    if(!rows||total===0) return '';
    return '<div class="card indv-det-card" data-name="'+p.name.toLowerCase()+'" data-team="'+(p.team||'').toLowerCase()+'"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">'
      +'<div><div style="font-weight:700">'+p.name+'</div><div style="font-size:.72rem;color:var(--text3)">#'+p.chestNo+teamDot(p.team)+'</div></div>'
      +'<div style="font-size:1.1rem;font-weight:900;color:var(--accent)">'+total+' pts</div></div>'+rows+'</div>';
  }).filter(Boolean).join('');
  return tabs+sortBtns+'<div id="indv-det-list">'+(cards||'<div style="text-align:center;padding:30px;color:var(--text3)">No individual points yet</div>')+'</div>';
}

function filterIndvDetailed(q){
  q=(q||'').toLowerCase().trim();
  var cb=document.getElementById('indv-det-clear');
  if(cb) cb.style.display=q?'':'none';
  var wrap=document.getElementById('indv-det-list');
  if(!wrap) return;
  var cards=Array.prototype.slice.call(wrap.querySelectorAll('.indv-det-card'));
  for(var i=0;i<cards.length;i++){
    var name=cards[i].getAttribute('data-name')||'';
    var team=cards[i].getAttribute('data-team')||'';
    cards[i].style.display=(!q||name.includes(q)||team.includes(q))?'':'none';
  }
}

function renderWinnerList(data){
  data=data||{};
  var items=DB.items(),participants=DB.participants(),marks=DB.marks(),sections=DB.sections(),groups=DB.groups();
  var sec=data.section||'All', firstOnly=data.firstOnly||false;
  var list=(sec==='All'?items:items.filter(function(i){return i.section===sec;}))
    .filter(function(i){return i.declared&&marks.some(function(m){return m.itemId===i.id&&m.total>0;});});
  var tabs='<div class="tabs"><div class="tab '+(sec==='All'?'active':'')+'" onclick="render(\'winnerList\',{section:\'All\',firstOnly:'+firstOnly+'})">All</div>'
    +sections.map(function(s){return '<div class="tab '+(sec===s?'active':'')+'" onclick="render(\'winnerList\',{section:\''+s+'\',firstOnly:'+firstOnly+'})">'+s+'</div>';}).join('')+'</div>';
  var toolbar='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:8px;flex-wrap:wrap">'
    +'<button class="btn '+(firstOnly?'btn-primary':'btn-secondary')+' btn-sm" onclick="render(\'winnerList\',{section:\''+sec+'\',firstOnly:'+(firstOnly?'false':'true')+'})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg> '+(firstOnly?'Show All Ranks':'1st Place Only')+'</button>'
    +'<div style="display:flex;gap:8px;align-items:center">'
    +'<div style="display:flex;gap:3px;background:var(--bg3);padding:3px;border-radius:8px">'
    +'<span onclick="setPrintSize(\'normal\')" style="padding:4px 10px;border-radius:6px;font-size:.7rem;font-weight:700;cursor:pointer;'+(getPrintSize()==='normal'?'background:var(--accent);color:#fff':'color:var(--text3)')+'">Normal</span>'
    +'<span onclick="setPrintSize(\'big\')" style="padding:4px 10px;border-radius:6px;font-size:.7rem;font-weight:700;cursor:pointer;'+(getPrintSize()!=='normal'?'background:var(--accent);color:#fff':'color:var(--text3)')+'">Big</span>'
    +'</div>'
    +'<button class="btn btn-secondary btn-sm" onclick="printWinnerList(\''+sec+'\','+firstOnly+')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg> Print</button></div></div>';
  if(!list.length) return tabs+toolbar+'<div style="text-align:center;padding:30px;color:var(--text3)">No declared results yet</div>';
  return tabs+toolbar+list.map(function(item){
    // Sort by total desc; re-apply competition ranks in case not stored yet
    var im=marks.filter(function(m){return m.itemId===item.id&&m.total>0;}).sort(function(a,b){return b.total-a.total;});
    applyDenseRank(im);
    im.forEach(function(m){ m._r=m._rank; });
    // firstOnly → only rank-1; else → ranks 1,2,3 (all ties included)
    var show=firstOnly ? im.filter(function(m){return m._r===1;}) : im.filter(function(m){return m._r<=3;});
    var rankLabel={1:'1st',2:'2nd',3:'3rd'};
    var rankCol={1:'var(--gold)',2:'#c0c0c0',3:'#cd7f32'};
    var rankCls={1:'rank-1',2:'rank-2',3:'rank-3'};
    var rows=show.map(function(m,idx){
      var rk=m._r;
      var col=rankCol[rk]||'var(--text)';
      var grp=item.type==='group'?groups.find(function(g){return g.groupChestNo===m.chestNo&&g.itemId===item.id;}):null;
      var p=participants.find(function(pt){return pt.chestNo===m.chestNo;});
      var name=grp?grp.name:(p?p.name:'#'+m.chestNo);
      var team=teamOf(grp?grp.team:(p?p.team:''));
      return '<div style="display:flex;align-items:center;gap:10px;padding:6px 0'+(idx<show.length-1?';border-bottom:1px solid rgba(255,215,0,.1)':'')+'">'
        +'<div class="rank-badge '+(rankCls[rk]||'rank-other')+'" style="width:28px;height:28px;font-size:.72rem">'+(rankLabel[rk]||rk+'th')+'</div>'
        +'<div style="flex:1"><div style="font-size:.88rem;font-weight:700;color:'+col+'">'+name+'</div>'
        +'<div style="font-size:.7rem;color:var(--text3)">'+team+'</div></div>'
        +'<div style="text-align:right"><div style="font-weight:800;color:'+col+'">'+(m.point||0)+' pts</div>'
        +'<div style="font-size:.68rem;color:var(--text3)">'+m.grade+'</div></div></div>';
    }).join('');
    return '<div class="winner-card"><div class="winner-item-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.5" cy="10.5" r="5.5"/><circle cx="15.5" cy="13.5" r="5.5"/><path d="M7 9h.01"/><path d="M10 9h.01"/><path d="M14 13h.01"/><path d="M17 13h.01"/></svg> '+item.name+' <span style="font-size:.72rem;color:var(--text3)">('+item.section+')</span></div>'+rows+'</div>';
  }).join('');
}

function renderReports(){
  var ri=[
    ['Participants List','All students with chest numbers'],
    ['Code List Detailed','Full details with names & codes'],
    ['Schedule','Item timetable'],
    ['ID Cards','Print CR80 participant ID cards'],   // ← NEW
    ['Mark Sheet','Blank sheets for judges to score on paper'],
  ];
  var icons=['<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>','<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>','<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>','<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/></svg>','<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3h12l4 4v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M8 10h8"/><path d="M8 14h8"/><path d="M8 18h5"/></svg>'];   // ← Added printer icon
  var ps=getPrintSize();
  var html='<div class="card" style="margin-bottom:14px">'
    +'<div style="font-size:.78rem;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:.5px;margin-bottom:8px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2Z"/></svg> Print Size</div>'
    +'<div style="display:flex;gap:8px">'
    +'<button type="button" class="btn '+(ps==='normal'?'btn-primary':'btn-secondary')+'" style="flex:1" onclick="setPrintSize(\'normal\')">Normal<div style="font-size:.62rem;font-weight:500;opacity:.75;margin-top:1px">Compact &middot; fewer pages</div></button>'
    +'<button type="button" class="btn '+(ps!=='normal'?'btn-primary':'btn-secondary')+'" style="flex:1" onclick="setPrintSize(\'big\')">Big<div style="font-size:.62rem;font-weight:500;opacity:.75;margin-top:1px">Larger &middot; easier to read</div></button>'
    +'</div></div>'
    +'<div class="card-title mb-10"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/></svg> Print Reports</div>';
  for(var i=0;i<ri.length;i++){
    html+='<div class="list-item" onclick="repAction('+i+')" style="cursor:pointer">'
      +'<div class="list-avatar" style="background:var(--bg3);font-size:1.3rem">'+icons[i]+'</div>'
      +'<div class="list-info"><div class="list-title">'+ri[i][0]+'</div>'
      +'<div class="list-sub">'+ri[i][1]+'</div></div>'
      +'<span style="color:var(--text3)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></span></div>';
  }
  return html;
}

function repAction(i){
  if(i===0) printReport('participants');
  else if(i===1) navigate('codeDetailed');
  else if(i===2) navigate('schedule');
  else if(i===3) printIDCards();   // ← NEW
  else if(i===4) navigate('markSheet');
}
// =============================================
// ID CARD GENERATION — with Page Layout Picker
// =============================================

// Page layout definitions: per size, how many CR80 cards (85.6×54mm) fit
// with a small gap, accounting for browser/PDF margins
var ID_CARD_LAYOUTS = {
  'A4P': { label:'A4 Portrait',   size:'A4 portrait',   cols:2, rows:4, perPage:8,  w:'85.6mm', h:'54mm', gapC:'3mm', gapR:'4mm', marginHmm:10, marginVmm:10 },
  'A4L': { label:'A4 Landscape',  size:'A4 landscape',  cols:4, rows:2, perPage:8,  w:'85.6mm', h:'54mm', gapC:'3mm', gapR:'5mm', marginHmm:10, marginVmm:12 },
  'A5P': { label:'A5 Portrait',   size:'A5 portrait',   cols:1, rows:4, perPage:4,  w:'85.6mm', h:'54mm', gapC:'0',   gapR:'4mm', marginHmm:8,  marginVmm:8  },
  'A5L': { label:'A5 Landscape',  size:'A5 landscape',  cols:2, rows:2, perPage:4,  w:'85.6mm', h:'54mm', gapC:'3mm', gapR:'4mm', marginHmm:8,  marginVmm:8  },
  'LTR': { label:'Letter Portrait',size:'letter portrait',cols:2,rows:4, perPage:8,  w:'85.6mm', h:'54mm', gapC:'5mm', gapR:'4mm', marginHmm:12, marginVmm:10 },
};

function _pickIDLayout(btn){
  var k = btn && btn.getAttribute ? btn.getAttribute('data-lk') : btn;
  printIDCardsWithLayout(k);
}

function printIDCards(){
  var participants = DB.participants();
  var groups = DB.groups();
  var cfg = DB.config();

  if(!participants.length && !groups.length){
    toast('No participants or groups to print','error'); return;
  }

  var totalCount = participants.length + groups.length;

  // Show picker modal
  // Build picker buttons safely via DOM-string with layout key encoded
  var opts = Object.keys(ID_CARD_LAYOUTS).map(function(k){
    var L = ID_CARD_LAYOUTS[k];
    var pages = Math.ceil(totalCount / L.perPage);
    var safeK = k.replace(/[^A-Z0-9]/gi,'');
    return '<button class="btn btn-secondary" style="text-align:left;padding:12px 14px;display:flex;align-items:center;gap:12px;margin-bottom:8px" data-lk="'+safeK+'" onclick="_pickIDLayout(this)">'
      +'<div style="font-size:1.4rem"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg></div>'
      +'<div><div style="font-weight:700;font-size:.9rem">'+L.label+'</div>'
      +'<div style="font-size:.72rem;color:var(--text3)">'+L.cols+'×'+L.rows+' per page · '+L.perPage+'/page · '+pages+' page'+(pages!==1?'s':'')+'</div>'
      +'</div></button>';
  }).join('');

  showModal('<div>'
    +'<div class="modal-handle"></div>'
    +'<div style="font-size:1rem;font-weight:800;margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5 17c.5-1.5 1.8-2.5 3-2.5s2.5 1 3 2.5"/><path d="M14 10h5"/><path d="M14 14h5"/></svg> Print ID Cards</div>'
    +'<div style="font-size:.75rem;color:var(--text3);margin-bottom:14px">'+totalCount+' card'+(totalCount!==1?'s':'')+' · CR80 format (85.6×54mm) · Choose page size:</div>'
    +opts
    +'<button class="btn btn-secondary" style="width:100%;margin-top:4px" onclick="closeModal()">Cancel</button>'
    +'</div>',{noDirtyGuard:true});
}

function printIDCardsWithLayout(layoutKey){
  _closeModalClean();
  var L = ID_CARD_LAYOUTS[layoutKey];
  if(!L) return;
  var participants = DB.participants();
  var groups = DB.groups();
  var items = DB.items();
  var cfg = DB.config();

  var festName  = cfg.festName || 'Winzera';
  var festYear  = cfg.year || '';
  var institution = cfg.institution || '';
  var venue = cfg.venue || '';
  var date  = cfg.date  || '';

  var logoHtml = cfg.logo
    ? '<img src="'+cfg.logo+'" class="card-logo">'
    : '<div class="card-logo" style="background:rgba(255,215,0,.15);border:0.3mm solid rgba(255,215,0,.4);display:flex;align-items:center;justify-content:center;font-size:7pt"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M5 4H3v2a4 4 0 0 0 4 4"/><path d="M19 4h2v2a4 4 0 0 1-4 4"/></svg></div>';

  function buildCard(bgGrad, chestBadge, avatarInner, name, team, sec, eventLabel, eventsStr, extraRows, footerStr){
    return '<div class="idc" style="background:'+bgGrad+'">'
      // shimmer overlay
      +'<div class="idc-shimmer"></div>'
      // header row
      +'<div class="idc-h">'
      +logoHtml
      +'<div class="idc-ht"><div class="idc-hf">'+festName+(festYear?' '+festYear:'')+'</div>'
      +(institution?'<div class="idc-hi">'+institution+'</div>':'')
      +'</div>'
      +chestBadge
      +'</div>'
      // body
      +'<div class="idc-b">'
      +avatarInner
      +'<div class="idc-bi">'
      +'<div class="idc-bn">'+name+'</div>'
      +'<div class="idc-bt">'+team+'</div>'
      +'<div class="idc-bs">'+sec+'</div>'
      +'<div class="idc-bl">'+eventLabel+'</div>'
      +'<div class="idc-be">'+eventsStr+'</div>'
      +extraRows
      +'</div></div>'
      // footer
      +'<div class="idc-f">'+footerStr+'</div>'
      +'</div>';
  }

  function buildParticipantCard(p){
    var pItems = (p.items||[]).map(function(id){
      var it = items.find(function(x){return x.id===id;}); return it?it.name:'';
    }).filter(Boolean);
    var eventsStr = pItems.join(', ') || '—';
    var footer = venue||date ? (venue+(venue&&date?' · ':'')+date) : festName+' '+festYear;

    // Avatar: photo or initials
    var photoHtml;
    if(p.photo){
      photoHtml = '<img src="'+p.photo+'" class="idc-photo">';
    } else {
      var col = _AVATAR_COLORS[(parseInt(p.chestNo)||0)%_AVATAR_COLORS.length];
      var initials = _getInitials(p.name||'');
      photoHtml = '<div class="idc-photo idc-initials" style="background:'+col+'">'+initials+'</div>';
    }
    var chestBadge = '<div class="idc-hc">#'+p.chestNo+'</div>';
    return buildCard(
      'linear-gradient(150deg,#1a0d30 0%,#2d1060 100%)',
      chestBadge, photoHtml,
      p.name, teamOf(p.team), p.section,
      'Events', eventsStr, '', footer
    );
  }

  function buildGroupCard(g){
    var gItems = (g.itemIds||(g.itemId?[g.itemId]:[])).map(function(id){
      var it=items.find(function(x){return x.id===id;}); return it?it.name:'';
    }).filter(Boolean);
    var eventsStr = gItems.join(', ')||'—';
    var membersList = g.members&&g.members.length
      ? g.members.map(function(m){return m.name;})
      : (g.captainChestNo ? (function(){
          var c=participants.find(function(p){return p.chestNo===g.captainChestNo;});
          return c?[c.name]:[];
        })() : []);
    var membersStr = membersList.join(', ')||'—';
    var footer = venue||date ? (venue+(venue&&date?' · ':'')+date) : festName+' '+festYear;
    var photoHtml = '<div class="idc-photo" style="background:rgba(74,158,255,.18);display:flex;align-items:center;justify-content:center;font-size:10pt;color:#4a9eff;font-weight:900;border:0.4mm solid rgba(74,158,255,.4)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>';
    var chestBadge = '<div class="idc-hc" style="background:linear-gradient(135deg,#4a9eff,#2a6ecc)">#'+g.groupChestNo+' <span style="font-size:4.5pt;opacity:.8">GRP</span></div>';
    var extra = '<div class="idc-bl" style="margin-top:0.8mm">Members</div><div class="idc-be">'+membersStr+'</div>';
    return buildCard(
      'linear-gradient(150deg,#0e1f38 0%,#1a2f5a 100%)',
      chestBadge, photoHtml,
      g.name, teamOf(g.team), g.section,
      'Items', eventsStr, extra, footer
    );
  }

  // Build all card HTML strings
  var allCardHtmls = [];
  participants.forEach(function(p){ allCardHtmls.push(buildParticipantCard(p)); });
  groups.forEach(function(g){ allCardHtmls.push(buildGroupCard(g)); });

  // Chunk into pages based on layout
  var perPage = L.perPage;
  var pages = [];
  for(var i=0;i<allCardHtmls.length;i+=perPage){
    pages.push(allCardHtmls.slice(i,i+perPage));
  }

  // Generate page HTML — each page is a flex grid of exactly cols columns
  var pagesHtml = pages.map(function(pageCards, pi){
    // Fill remainder with invisible placeholders so grid stays aligned
    var filled = pageCards.slice();
    while(filled.length % L.cols !== 0) filled.push('<div class="idc idc-ghost"></div>');
    return '<div class="idc-page"'+(pi<pages.length-1?' style="page-break-after:always;break-after:page;"':'')+'>'+filled.join('')+'</div>';
  }).join('');

  // CSS — precise, uses exact mm measurements
  var css = ''
    +'*{box-sizing:border-box;margin:0;padding:0}'
    +'body{background:#f0eef8;font-family:"Segoe UI",Arial,sans-serif}'
    +'@page{size:'+L.size+';margin:'+L.marginVmm+'mm '+L.marginHmm+'mm}'
    +'.idc-page{'
    +'  display:grid;'
    +'  grid-template-columns:repeat('+L.cols+','+L.w+');'
    +'  grid-auto-rows:'+L.h+';'
    +'  gap:'+L.gapR+' '+L.gapC+';'
    +'  width:fit-content;'
    +'  margin:0 auto;'
    +'  page-break-inside:avoid;break-inside:avoid'
    +'}'
    +'.idc{'
    +'  width:'+L.w+';height:'+L.h+';'
    +'  border-radius:2.5mm;overflow:hidden;'
    +'  display:flex;flex-direction:column;'
    +'  position:relative;'
    +'  border:0.5mm solid rgba(255,215,0,0.35);'
    +'  page-break-inside:avoid;break-inside:avoid'
    +'}'
    +'.idc-ghost{border:none!important;background:transparent!important;visibility:hidden}'
    +'.idc-shimmer{'
    +'  position:absolute;inset:0;pointer-events:none;z-index:1;'
    +'  background-image:repeating-linear-gradient(45deg,rgba(255,215,0,.03) 0,rgba(255,215,0,.03) 2px,transparent 2px,transparent 8px)'
    +'}'
    // Header
    +'.idc-h{background:rgba(0,0,0,.4);border-bottom:0.3mm solid rgba(255,215,0,.25);padding:1.5mm 2mm;display:flex;align-items:center;gap:1.5mm;position:relative;z-index:2}'
    +'.card-logo{width:16px;height:16px;border-radius:50%;object-fit:cover;flex-shrink:0}'
    +'.idc-ht{flex:1;min-width:0}'
    +'.idc-hf{font-size:6.5pt;font-weight:800;color:#ffd700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    +'.idc-hi{font-size:4.8pt;color:rgba(255,255,255,.5);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    +'.idc-hc{background:linear-gradient(135deg,#f0a500,#e05c00);color:#000;font-size:7pt;font-weight:900;padding:0.8mm 2mm;border-radius:1.5mm;white-space:nowrap;flex-shrink:0;letter-spacing:0.2mm;z-index:2}'
    // Body
    +'.idc-b{flex:1;display:flex;gap:2mm;padding:1.8mm 2mm;align-items:flex-start;overflow:hidden;position:relative;z-index:2}'
    +'.idc-photo{width:16mm;height:16mm;border-radius:1.5mm;object-fit:cover;border:0.4mm solid rgba(255,215,0,.5);flex-shrink:0}'
    +'.idc-initials{display:flex;align-items:center;justify-content:center;font-size:12pt;font-weight:800;color:#fff;letter-spacing:.5px}'
    +'.idc-bi{flex:1;min-width:0;display:flex;flex-direction:column;gap:0.5mm}'
    +'.idc-bn{font-size:8.5pt;font-weight:800;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    +'.idc-bt{font-size:6.5pt;font-weight:700;color:#f0a500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    +'.idc-bs{font-size:5.5pt;color:rgba(200,185,255,.8);margin-bottom:0.8mm}'
    +'.idc-bl{font-size:4.8pt;color:rgba(160,140,200,.65);text-transform:uppercase;letter-spacing:.4mm;font-weight:700}'
    +'.idc-be{font-size:5.5pt;color:rgba(255,255,255,.85);line-height:1.45;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical}'
    // Footer
    +'.idc-f{background:rgba(0,0,0,.35);border-top:0.3mm solid rgba(255,255,255,.07);padding:0.8mm 2mm;font-size:4.8pt;color:rgba(255,255,255,.3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;position:relative;z-index:2}'
    // Screen preview helpers
    +'@media screen{'
    +'.idc-page{margin:8mm auto;background:#e0ddef;padding:'+L.marginVmm+'mm '+L.marginHmm+'mm;display:inline-grid}'
    +'body{padding:6mm;display:flex;flex-direction:column;align-items:center}'
    +'}'
    +'@media print{'
    +'.idc{border:0.4mm solid rgba(200,180,255,.4);outline:0.25mm dashed rgba(180,160,220,.3)}'
    +'.idc-page{background:transparent!important;padding:0!important}'
    +'}';

  var header = '<div style="font-family:Arial,sans-serif;margin-bottom:8mm;color:#333;display:none" class="screen-header">'
    +'<b><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5 17c.5-1.5 1.8-2.5 3-2.5s2.5 1 3 2.5"/><path d="M14 10h5"/><path d="M14 14h5"/></svg> ID Cards</b> &nbsp;·&nbsp; '+allCardHtmls.length+' card'+(allCardHtmls.length!==1?'s':'')+' &nbsp;·&nbsp; '+L.label
    +' &nbsp;·&nbsp; '+L.perPage+'/page &nbsp;·&nbsp; '+pages.length+' page'+(pages.length!==1?'s':'')
    +'</div>';

  var screenHeaderCss = '@media screen{.screen-header{display:block!important}}';

  openPrint('<style>'+css+screenHeaderCss+'</style>'+header+pagesHtml);
}

function triggerImport(){
  // Try native file picker first; if unavailable (MIT WebView), show paste modal
  var inp=document.getElementById('importFile');
  if(inp && typeof inp.click==='function'){
    try { inp.click(); } catch(e){ showImportModal(); }
  } else { showImportModal(); }
}

function renderSchedule(){
  const items=DB.items();
  const withTime=items.filter(i=>i.time).sort((a,b)=>a.time.localeCompare(b.time));
  const withoutTime=items.filter(i=>!i.time);
  return `
  <div style="display:flex;justify-content:flex-end;margin-bottom:12px">
    <button class="btn btn-primary btn-sm" onclick="printReport('schedule')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg> Print</button>
  </div>
  ${withTime.length===0&&withoutTime.length===0?'<div style="text-align:center;padding:30px;color:var(--text3)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg> Add items with times</div>':''}
  ${withTime.length>0?'<div class="card-title mb-10">⏰ Scheduled Events</div>':''}
  ${withTime.map(item=>`<div class="schedule-item"><div style="font-size:.72rem;color:var(--accent);font-weight:700">⏰ ${item.time} · Stage ${item.stage}</div><div style="font-size:.9rem;font-weight:700;margin-top:2px">${item.name}</div><div style="font-size:.72rem;color:var(--text3)">${item.section}</div></div>`).join('')}
  ${withoutTime.length>0?'<div class="card-title mt-16 mb-10"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg> Unscheduled Events</div>':''}
  ${withoutTime.map(item=>`<div class="list-item"><div class="list-avatar" style="background:var(--bg3);font-size:.7rem;color:var(--text3)">${item.code}</div><div class="list-info"><div class="list-title">${item.name}</div><div class="list-sub">${item.section}</div></div></div>`).join('')}`;
}

// =============================================
// CERTIFICATES
// =============================================
function renderCertificates(){
  const items=DB.items().filter(i=>i.declared), participants=DB.participants(), marks=DB.marks();
  const winners=[];
  items.forEach(item=>{
    marks.filter(m=>m.itemId===item.id&&m.total>0&&m.rank>=1&&m.rank<=3).sort((a,b)=>a.rank-b.rank).forEach(m=>{
      const p=participants.find(pt=>pt.chestNo===m.chestNo);
      if(p) winners.push({participant:p,item,rank:m.rank,marks:m});
    });
  });
  return `
  <div class="card" style="background:rgba(255,215,0,.05);border-color:rgba(255,215,0,.2);margin-bottom:12px">
    <div style="font-size:.82rem;color:var(--text2)">Certificates are generated for <b>declared</b> event winners. Declare results first.</div>
  </div>
  ${winners.length===0?'<div style="text-align:center;padding:30px;color:var(--text3)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/></svg> Declare results to generate certificates</div>':
    winners.map((w,i)=>`
    <div class="list-item" onclick="showCertificate(${i})" style="cursor:pointer">
      <div class="rank-badge rank-${w.rank<=3?w.rank:'other'}">${w.rank}</div>
      <div class="list-info"><div class="list-title">${w.participant.name}</div><div class="list-sub">${w.item.name} · ${w.item.section}${teamDot(w.participant.team)}</div></div>
      <span style="color:var(--text3)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg></span>
    </div>`).join('')}`;
}
function showCertificate(idx){
  const items=DB.items().filter(i=>i.declared), participants=DB.participants(), marks=DB.marks(), cfg=DB.config();
  const winners=[];
  items.forEach(item=>{ marks.filter(m=>m.itemId===item.id&&m.total>0&&m.rank>=1&&m.rank<=3).sort((a,b)=>a.rank-b.rank).forEach(m=>{ const p=participants.find(pt=>pt.chestNo===m.chestNo); if(p) winners.push({participant:p,item,rank:m.rank,marks:m}); }); });
  const w=winners[idx]; if(!w) return;
  const ranks=['First','Second','Third'];
  showModal(`<div class="modal-handle"></div><div class="modal-title">Certificate Preview</div>
  <div class="cert-preview">
    <div style="font-size:.75rem;letter-spacing:3px;color:#8b0000;margin-bottom:4px">CERTIFICATE OF ACHIEVEMENT</div>
    <h1 style="font-size:1.3rem;color:#1a0d30;font-family:Amiri,serif">${cfg.festName} ${cfg.year}</h1>
    <div style="font-size:.78rem;color:#555;margin-bottom:16px">${cfg.institution}</div>
    <p style="color:#333">This is to certify that</p>
    <div class="cert-name">${w.participant.name}</div>
    <p class="team-only" style="color:#333">representing <b>${w.participant.team}</b></p>
    <p style="color:#333;margin-top:8px">has won <b>${ranks[w.rank-1]||w.rank+'th'} Place</b> in</p>
    <p style="font-size:1.1rem;font-weight:700;color:#1a0d30;margin:6px 0">${w.item.name}</p>
    <p style="font-size:.78rem;color:#666">${w.item.section} · Marks: ${w.marks.total} · Grade: ${w.marks.grade}</p>
    <div style="margin-top:16px;font-size:.7rem;color:#888;border-top:1px solid #ddd;padding-top:8px">${cfg.venue||''} · ${cfg.date||''}</div>
  </div>
  <button class="btn btn-primary mt-10" onclick="printCertificate(${idx})"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/></svg> Print Certificate</button>
  <button class="btn btn-secondary mt-10" onclick="closeModal()">Close</button>`);
}
function printCertificate(idx){
  const items=DB.items().filter(i=>i.declared), participants=DB.participants(), marks=DB.marks(), cfg=DB.config();
  const winners=[];
  items.forEach(item=>{ marks.filter(m=>m.itemId===item.id&&m.total>0&&m.rank>=1&&m.rank<=3).sort((a,b)=>a.rank-b.rank).forEach(m=>{ const p=participants.find(pt=>pt.chestNo===m.chestNo); if(p) winners.push({participant:p,item,rank:m.rank,marks:m}); }); });
  const w=winners[idx]; if(!w) return;
  const ranks=['First','Second','Third'];
  const win=window.open('','_blank');
  win.document.write(`<html><head><style>body{font-family:'Times New Roman',serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#f5f0e8}.cert{background:linear-gradient(135deg,#fff9e6,#fff3cc);border:8px double gold;padding:50px;max-width:600px;text-align:center}.name{font-size:1.8rem;font-weight:bold;color:#1a0d30;border-bottom:2px solid gold;display:inline-block;padding:0 30px;margin:12px 0}.event{font-size:1.3rem;font-weight:bold;color:#1a0d30}@media print{body{background:white}}</style></head><body>
  <div class="cert">
    <div style="font-size:.9rem;letter-spacing:4px;color:#8b0000">CERTIFICATE OF ACHIEVEMENT</div>
    <h1 style="color:#8b0000;font-size:1.6rem;margin:8px 0">${cfg.festName} ${cfg.year}</h1>
    <p style="color:#555;font-size:.9rem">${cfg.institution}</p><hr style="border-color:gold;margin:16px 0">
    <p style="color:#333">This is to certify that</p>
    <div class="name">${w.participant.name}</div>
    <p class="team-only" style="color:#333">representing <b>${w.participant.team}</b></p>
    <p style="margin-top:10px;color:#333">has won <b>${ranks[w.rank-1]||w.rank+'th'} Place</b> in</p>
    <div class="event">${w.item.name}</div>
    <p style="font-size:.85rem;color:#555">${w.item.section} Category</p>
    <p style="margin-top:8px;font-size:.82rem">Total Marks: <b>${w.marks.total}</b> | Grade: <b>${w.marks.grade}</b></p>
    <div style="display:flex;justify-content:space-between;margin-top:40px">
      <div>_________________<br><small>Jury Secretary</small></div>
      <div>_________________<br><small>Organising Secretary</small></div>
    </div>
    <p style="margin-top:10px;font-size:.75rem;color:#888">${cfg.venue||''} · ${cfg.date||''}</p>
  </div></body></html>`);
  win.document.close(); win.print();
}

// =============================================
// PRINT FUNCTIONS
// =============================================
function printHeader(cfg){
  var logoHtml=cfg.logo
    ?'<img src="'+cfg.logo+'" style="width:38px;height:38px;flex-shrink:0;border-radius:50%;object-fit:cover;border:1.5px solid rgba(255,215,0,.5)">'
    :'<div style="width:38px;height:38px;flex-shrink:0;background:rgba(255,215,0,.12);border:1.5px solid rgba(255,215,0,.3);border-radius:50%;display:flex;align-items:center;justify-content:center">'
      +'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffd700" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>'
      +'</div>';
  return '<div style="background:#1a0d30;color:#fff;border-radius:7px;padding:11px 13px;margin-bottom:14px;display:flex;align-items:center;gap:12px">'
    +logoHtml
    +'<div style="flex:1;min-width:0;overflow:hidden">'
    +'<div style="font-size:.95rem;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+(cfg.festName||'Winzera')+' <span style="color:#ffd700">'+(cfg.year||'')+'</span></div>'
    +'<div style="font-size:.7rem;color:rgba(255,255,255,.6);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+(cfg.institution||'')+'</div>'
    +((cfg.venue||cfg.date)?'<div style="font-size:.62rem;color:rgba(255,255,255,.35);margin-top:1px">'+(cfg.venue||'')+(cfg.date?' · '+cfg.date:'')+'</div>':'')
    +'</div></div>';
}
function getPrintSize(){ return localStorage.getItem('winzera_print_size')||'big'; }
function setPrintSize(v){
  localStorage.setItem('winzera_print_size', v);
  navigate(currentPage||'reports', {}, false);
}
// Central size tokens used by every print report — switches between the
// compact "Normal" layout (fewer pages) and the larger "Big" layout (easier to read).
function PSZ(){
  var big = getPrintSize()!=='normal';
  return big ? {
    htmlScreen:18, htmlPrint:17,
    h2:'1.3rem', h3:'1.12rem',
    table:'1.15rem', th:'1.05rem', thPad:'10px 12px', tdPad:'10px 12px',
    code:'1.55rem', codeSm:'1.45rem', itemName:'1.4rem', itemNameSm:'1.35rem',
    sectionLbl:'.92rem', countLbl:'.95rem', teamName:'1.35rem',
    judgeLbl:'1.05rem', judgeBorder:'3px', rowH:'38px', rowHSm:'34px',
    cutHere:'.78rem', markHead:'1.15rem', secBorder:'4px', cellPad:'8px 8px', hdrPad:'10px 8px',
    secBottomMargin:'11px', blockBottomMargin:'20px'
  } : {
    htmlScreen:13, htmlPrint:12,
    h2:'.85rem', h3:'.78rem',
    table:'.76rem', th:'.7rem', thPad:'5px 7px', tdPad:'4px 7px',
    code:'.9rem', codeSm:'.85rem', itemName:'.9rem', itemNameSm:'.85rem',
    sectionLbl:'.6rem', countLbl:'.64rem', teamName:'.92rem',
    judgeLbl:'.68rem', judgeBorder:'1px', rowH:'22px', rowHSm:'20px',
    cutHere:'.55rem', markHead:'.72rem', secBorder:'2px', cellPad:'3px 6px', hdrPad:'5px 6px',
    secBottomMargin:'6px', blockBottomMargin:'10px'
  };
}
function openPrint(html){
  var cfg=DB.config();
  var PS=PSZ();
  var prSvg='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>';
  var logoSvg='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffd700" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>';

  var css=''
    +'@page{size:A4 portrait;margin:10mm}'
    +'*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}'
    +'html{font-size:'+PS.htmlScreen+'px}'
    +'body{font-family:Arial,Helvetica,"Segoe UI",sans-serif;margin:0;padding:0;color:#000;background:#d8d5e4;overflow-x:hidden}'
    +'h2{background:#1a0d30;color:#fff;padding:10px 13px;font-size:'+PS.h2+';border-radius:5px;margin:0 0 12px;font-weight:900}'
    +'h3{background:rgba(26,13,48,.08);color:#1a0d30;padding:8px 12px;font-size:'+PS.h3+';border-radius:4px;margin:12px 0 6px;font-weight:900}'
    /* Natural table — auto layout, columns size to content, text wraps in wide columns */
    +'table{width:100%;border-collapse:collapse;font-size:'+PS.table+'}'
    +'th{background:#1a0d30;color:#fff;padding:'+PS.thPad+';text-align:left;font-weight:900;font-size:'+PS.th+';white-space:nowrap}'
    +'td{padding:'+PS.tdPad+';border-bottom:1px solid #ddd;vertical-align:middle;word-break:break-word;font-weight:800;color:#000}'
    +'tr:nth-child(even) td{background:#f2f0fb}'
    +'tr:last-child td{border-bottom:none}'
    /* Short-value columns stay on one line */
    +'td.col-code,th.col-code{width:9%;white-space:nowrap}'
    +'td.col-chest,th.col-chest{width:14%;white-space:nowrap;text-align:center}'
    +'td.col-grade,th.col-grade{width:12%;white-space:nowrap}'
    +'td.col-pct,th.col-pct{width:10%;white-space:nowrap}'
    +'td.col-pts,th.col-pts{width:12%;white-space:nowrap}'
    +'td.col-sig,th.col-sig{width:18%;}'
    /* Name and team columns share remaining space and wrap */
    +'td.col-name,th.col-name{width:30%}'
    +'td.col-team,th.col-team{width:25%}'
    +'p{margin:4px 0;font-weight:800}'
    /* Toolbar */
    +'.ptbar{position:sticky;top:0;z-index:200;background:#1a0d30;display:flex;align-items:center;padding:0 11px;height:46px;gap:7px;box-shadow:0 2px 10px rgba(0,0,0,.4)}'
    +'.ptbar-ico{width:28px;height:28px;flex-shrink:0;background:rgba(255,215,0,.12);border:1.5px solid rgba(255,215,0,.32);border-radius:6px;display:flex;align-items:center;justify-content:center}'
    +'.ptbar-lbl{flex:1;min-width:0;overflow:hidden}'
    +'.ptbar-lbl em{display:block;font-style:normal;font-size:.58rem;color:rgba(255,255,255,.38);line-height:1.1}'
    +'.ptbar-lbl b{display:block;font-size:.76rem;color:#ffd700;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    +'.ptbtn{display:inline-flex;align-items:center;gap:4px;padding:6px 12px;border:none;border-radius:6px;font-weight:700;font-size:.76rem;cursor:pointer;flex-shrink:0;white-space:nowrap;font-family:inherit}'
    +'.ptbtn-p{background:#f0a500;color:#1a0d30}'
    +'.ptbtn-c{background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.18)}'
    +'.pgwrap{padding:10px 0 20px}'
    +'.pgcard{background:#fff;width:100%;padding:12px 11px}'
    +'@media print{'
    +'.ptbar{display:none!important}'
    +'body{background:#fff!important}'
    +'.pgwrap{padding:0!important}'
    +'.pgcard{padding:0!important}'
    +'html{font-size:'+PS.htmlPrint+'px}'
    +'tr{page-break-inside:avoid}'
    +'}';

  var tbHtml=''
    +'<div class="ptbar">'
    +'<div class="ptbar-ico">'+logoSvg+'</div>'
    +'<div class="ptbar-lbl"><em>Winzera</em><b>'+(cfg.festName||'Winzera')+' '+(cfg.year||'')+'</b></div>'
    +'<button class="ptbtn ptbtn-p" onclick="window.print()">'+prSvg+' Print</button>'
    +'<button class="ptbtn ptbtn-c" onclick="window.close()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg> Close</button>'
    +'</div>';

  if(isIndiv()) css+='.team-only,.col-team{display:none!important}';
  var fullHtml='<!DOCTYPE html><html><head><meta charset="utf-8">'
    +'<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">'
    +'<style>'+css+'</style>'
    +'</head><body>'
    +tbHtml
    +'<div class="pgwrap"><div class="pgcard">'+html+'</div></div>'
    +'</body></html>';

  try{
    var win=window.open('','_blank');
    if(win&&!win.closed){ win.document.write(fullHtml); win.document.close(); return; }
  }catch(e){}

  var prev=document.getElementById('print-overlay'); if(prev) prev.remove();
  var ov=document.createElement('div');
  ov.id='print-overlay';
  ov.style.cssText='position:fixed;inset:0;z-index:9999;overflow:auto;background:#d8d5e4;font-family:"Segoe UI",Arial,sans-serif;color:#111;font-size:12px';
  var st=document.createElement('style'); st.textContent=css; ov.appendChild(st);
  var bar=document.createElement('div'); bar.className='ptbar';
  bar.innerHTML='<div class="ptbar-ico">'+logoSvg+'</div>'
    +'<div class="ptbar-lbl"><em>Winzera</em><b>'+(cfg.festName||'Winzera')+' '+(cfg.year||'')+'</b></div>'
    +'<button class="ptbtn ptbtn-p" id="ov-pr">'+prSvg+' Print</button>'
    +'<button class="ptbtn ptbtn-c" id="ov-cl"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg> Close</button>';
  ov.appendChild(bar);
  var wrap=document.createElement('div'); wrap.className='pgwrap';
  var card=document.createElement('div'); card.className='pgcard'; card.innerHTML=html;
  wrap.appendChild(card); ov.appendChild(wrap);
  document.body.appendChild(ov);
  document.getElementById('ov-cl').onclick=function(){ ov.remove(); };
  document.getElementById('ov-pr').onclick=function(){ ov.style.display='none'; window.print(); setTimeout(function(){ ov.style.display=''; },400); };
}

function printReport(type){
  var cfg=DB.config(),participants=DB.participants(),items=DB.items(),marks=DB.marks(),groups=DB.groups();
  var PS=PSZ();
  var html=printHeader(cfg);
  if(type==='participants'){
    var teams=isIndiv()?DB.sections().map(function(s){return {name:s};}):DB.teams();
    var ptFirst=true;
    teams.forEach(function(team){
      var tp=participants.filter(function(p){return (isIndiv()?p.section:p.team)===team.name;}).sort(function(a,b){return a.chestNo-b.chestNo;});
      if(!tp.length) return;
      // Each team always starts on its own page
      html+='<div style="'+(ptFirst?'':'page-break-before:always;')+'padding-top:2px">';
      ptFirst=false;
      html+='<div style="display:flex;align-items:center;gap:12px;padding-bottom:10px;border-bottom:'+PS.secBorder+' solid #f0a500;margin-bottom:14px">'
        +'<div style="width:38px;height:38px;border-radius:50%;background:' + (function(t){
  var colors = ['#f0a500','#00c896','#4a9eff','#ff4757','#9b59b6','#e74c3c','#27ae60','#2980b9'];
  var idx = DB.teams().findIndex(function(tt){return tt.name===t.name;});
  return colors[idx % colors.length] + '22';
})(team) + ';color:' + (function(t){
  var colors = ['#f0a500','#00c896','#4a9eff','#ff4757','#9b59b6','#e74c3c','#27ae60','#2980b9'];
  var idx = DB.teams().findIndex(function(tt){return tt.name===t.name;});
  return colors[idx % colors.length];
})(team) + ';display:flex;align-items:center;justify-content:center;font-size:.9rem;font-weight:900;flex-shrink:0;letter-spacing:-.5px">' + (team.shortName||team.name||'?').replace(/[^A-Za-z0-9]/g,'').slice(0,2).toUpperCase() + '</div>'
        +'<div><div style="font-size:'+PS.teamName+';font-weight:900;color:#1a0d30">'+team.name+'</div>'
        +'<div style="font-size:'+PS.countLbl+';font-weight:800;color:#222">'+tp.length+' participant'+(tp.length!==1?'s':'')+'</div></div>'
        +'</div>'
        +'<table style="width:100%;border-collapse:collapse;font-size:'+PS.table+'">'
        +'<thead><tr style="background:#1a0d30;color:#fff">'
        +'<th style="padding:'+PS.hdrPad+';width:48px;text-align:center;white-space:nowrap">#</th>'
        +'<th style="padding:'+PS.hdrPad+';width:95px;text-align:center">Chest No</th>'
        +'<th style="padding:'+PS.hdrPad+'">Name</th>'
        +'<th style="padding:'+PS.hdrPad+';width:110px">Section</th>'
        +'<th style="padding:'+PS.hdrPad+'">Events</th>'
        +'</tr></thead><tbody>'
        +tp.map(function(p,i){
          var pItems=(p.items||[]).map(function(id){var it=items.find(function(x){return x.id===id;});return it?it.name:'';}).filter(Boolean).join(', ');
          return '<tr style="background:'+(i%2===0?'#fff':'#f7f4ff')+'">'
            +'<td style="padding:'+PS.cellPad+';text-align:center;font-weight:900;color:#333;white-space:nowrap">'+(i+1)+'</td>'
            +'<td style="padding:'+PS.cellPad+';text-align:center;font-weight:900;color:#000">#'+p.chestNo+'</td>'
            +'<td style="padding:'+PS.cellPad+';font-weight:800;color:#000">'+p.name+'</td>'
            +'<td style="padding:'+PS.cellPad+';font-size:'+PS.countLbl+';font-weight:800;color:#222">'+p.section+'</td>'
            +'<td style="padding:'+PS.cellPad+';font-size:'+PS.countLbl+';font-weight:800;color:#222">'+pItems+'</td>'
            +'</tr>';
        }).join('')+'</tbody></table>'
        +'<div style="text-align:right;font-size:'+PS.countLbl+';font-weight:900;color:#333;margin-top:6px">'+tp.length+' total</div>'
        +'</div>';
    });
  } else if(type==='codelist'){
    // Show all items that have any participants registered
    var clItems=items.filter(function(item){
      return item.type==='group'
        ?groups.some(function(g){return g.itemId===item.id;})
        :participants.some(function(p){return (p.items||[]).includes(item.id);});
    });
    var clFirst=true;
    clItems.forEach(function(item){
      var itemP=item.type==='group'
        ?groups.filter(function(g){return g.itemId===item.id;}).map(function(g){return {chestNo:g.groupChestNo,name:g.name,team:g.team,section:g.section};})
        :participants.filter(function(p){return (p.items||[]).includes(item.id);});
      var im=marks.filter(function(m){return m.itemId===item.id;});
      // Exclude absent ('?'), sort real codes first then blank
      var rows=itemP.filter(function(p){
        var me=im.find(function(m){return m.chestNo===p.chestNo;});
        return !(me&&me.codeLetter==='?');
      }).map(function(p){
        var me=im.find(function(m){return m.chestNo===p.chestNo;});
        var code=me&&me.codeLetter&&me.codeLetter!=='?'?me.codeLetter:''; // blank if not yet assigned
        var pName=item.type==='group'?p.name:(participants.find(function(pt){return pt.chestNo===p.chestNo;})||{}).name||'';
        var pTeam=item.type==='group'?p.team:(participants.find(function(pt){return pt.chestNo===p.chestNo;})||{}).team||'';
        return {code:code,name:pName,chestNo:p.chestNo,team:pTeam};
      }).sort(function(a,b){
        if(a.code&&!b.code) return -1; if(!a.code&&b.code) return 1;
        return a.code.localeCompare(b.code);
      });
      if(!rows.length) return;
      html+='<div style="'+(clFirst?'':'page-break-before:always;')+'padding-top:2px">';
      clFirst=false;
      html+='<div style="padding-bottom:11px;border-bottom:'+PS.secBorder+' solid #f0a500;margin-bottom:'+PS.secBottomMargin+'">'
        +'<div style="font-size:'+PS.sectionLbl+';font-weight:900;text-transform:uppercase;letter-spacing:1.5px;color:#f0a500;margin-bottom:2px">'+item.section+'</div>'
        +'<div style="font-size:'+PS.itemNameSm+';font-weight:900;color:#1a0d30">'+item.name+'</div>'
        +'<div style="font-size:'+PS.countLbl+';font-weight:800;color:#222;margin-top:2px">'+rows.length+' participant'+(rows.length!==1?'s':'')+(item.code?' &middot; Item code: <b>'+item.code+'</b>':'')+'</div>'
        +'</div>'
        +'<table style="width:100%;border-collapse:collapse;font-size:'+PS.table+'">'
        +'<thead><tr style="background:#1a0d30;color:#fff">'
        +'<th style="padding:'+PS.hdrPad+';width:80px">Code</th>'
        +'<th style="padding:'+PS.hdrPad+'">Name</th>'
        +'<th style="padding:'+PS.hdrPad+';width:105px;text-align:center">Chest No</th>'
        +'<th class="team-only" style="padding:'+PS.hdrPad+'">Team</th>'
        +'<th style="padding:'+PS.hdrPad+';width:130px;text-align:center">Signature</th>'
        +'</tr></thead><tbody>'
        +rows.map(function(r,ri){
          return '<tr style="background:'+(ri%2===0?'#fff':'#f7f4ff')+';height:'+PS.rowH+'">'
            +'<td style="padding:'+PS.cellPad+';font-size:'+PS.code+';font-weight:900;color:#000">'+r.code+'</td>'
            +'<td style="padding:'+PS.cellPad+';font-weight:800;color:#000">'+r.name+'</td>'
            +'<td style="padding:'+PS.cellPad+';text-align:center;font-weight:900;color:#222">#'+r.chestNo+'</td>'
            +'<td class="team-only" style="padding:'+PS.cellPad+';font-size:'+PS.countLbl+';font-weight:800;color:#222">'+r.team+'</td>'
            +'<td style="padding:'+PS.cellPad+';border-bottom:1px solid #ddd">&nbsp;</td>'
            +'</tr>';
        }).join('')+'</tbody></table></div>';
    });
  } else if(type==='results'){
    html+='<h2><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M5 4H3v2a4 4 0 0 0 4 4"/><path d="M19 4h2v2a4 4 0 0 1-4 4"/></svg> Results</h2>';
    DB.sections().forEach(function(section){
      var si=items.filter(function(i){return i.section===section&&marks.some(function(m){return m.itemId===i.id&&m.total>0;});});
      if(!si.length) return;
      html+='<h3 style="background:#1a0d30;color:#ffd700;padding:6px 12px;margin-top:16px;border-radius:6px">'+section+'</h3>';
      si.forEach(function(item){
        var im=marks.filter(function(m){return m.itemId===item.id&&m.total>0;}).sort(function(a,b){return b.total-a.total;});
        applyDenseRank(im);
        html+='<p style="font-weight:700;margin-top:10px">'+item.name+(item.declared?' <svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>':'')+'</p>'
          +'<table><tr><th>Rank</th><th>Name</th><th class="team-only">Team</th><th>Points</th><th>Grade</th></tr>'
          +im.filter(function(m){return m._rank<=3;}).map(function(m){
            var grp=item.type==='group'?groups.find(function(g){return g.groupChestNo===m.chestNo&&g.itemId===item.id;}):null;
            var p=participants.find(function(pt){return pt.chestNo===m.chestNo;});
            return '<tr><td>'+m._rank+'</td><td>'+(grp?grp.name:(p?p.name:'?'))+'</td><td class="team-only">'+(grp?grp.team:(p?p.team:'?'))+'</td><td>'+(m.point||0)+'</td><td>'+m.grade+'</td></tr>';
          }).join('')+'</table>';
      });
    });
  }
  openPrint(html);
}

function printTeamPoints(){
  const cfg=DB.config(), tp=calcTeamPoints(), sorted=Object.entries(tp).sort((a,b)=>b[1].total-a[1].total);
  let html=printHeader(cfg)+`<h2><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg> Team Points - Overall Standings</h2><table><tr><th>Rank</th><th class="team-only">Team</th><th>1st</th><th>2nd</th><th>3rd</th><th>A+</th><th>Total</th></tr>
  ${sorted.map(([name,pts],i)=>`<tr><td>${i+1}</td><td><b>${name}</b></td><td>${pts.r1}</td><td>${pts.r2}</td><td>${pts.r3}</td><td>${pts.aplus}</td><td><b>${pts.total}</b></td></tr>`).join('')}</table>`;
  openPrint(html);
}
function printSectionPoints(section){
  const cfg=DB.config(), tp=calcTeamPoints();
  const data=Object.entries(tp).map(([name,pts])=>({name,pts:pts.sections[section]||{total:0,r1:0,r2:0,r3:0}})).sort((a,b)=>b.pts.total-a.pts.total);
  let html=printHeader(cfg)+`<h2><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h6l2 3h8a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/></svg> ${section} - Section Points</h2><table><tr><th>Rank</th><th class="team-only">Team</th><th>1st</th><th>2nd</th><th>3rd</th><th>Total</th></tr>
  ${data.map((d,i)=>`<tr><td>${i+1}</td><td><b>${d.name}</b></td><td>${d.pts.r1}</td><td>${d.pts.r2}</td><td>${d.pts.r3}</td><td><b>${d.pts.total}</b></td></tr>`).join('')}</table>`;
  openPrint(html);
}
function printIndvPoints(section){
  var cfg=DB.config(),participants=DB.participants(),marks=DB.marks(),items=DB.items();
  var decl=items.filter(function(i){return i.declared&&i.type!=='group';});
  var filtered=section==='All'?participants:participants.filter(function(p){return p.section===section;});
  var data=filtered.map(function(p){
    var total=0,ap=0,a=0,bp=0,b=0,cc=0;
    decl.forEach(function(item){
      if(!_itemCountsIndiv(item)) return;
      var m=marks.find(function(mk){return mk.itemId===item.id&&mk.chestNo===p.chestNo&&mk.grade;});
      if(!m) return;
      var pts=(m.point!=null)?m.point:calcIndvGradePoints(m.grade,cfg);
      total+=pts;
      if(m.grade==='A+') ap++; else if(m.grade==='A') a++;
      else if(m.grade==='B+') bp++; else if(m.grade==='B') b++; else if(m.grade==='C') cc++;
    });
    return {p:p,total:total,ap:ap,a:a,bp:bp,b:b,c:cc};
  }).filter(function(x){return x.total>0;}).sort(function(a,b){return b.total-a.total;});
  var html=printHeader(DB.config())+'<h2><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Individual Points'+(section!=='All'?' - '+section:'')+'</h2>'
    +'<table><tr><th>Rank</th><th>Name</th><th class="team-only">Team</th><th>A+</th><th>A</th><th>B+</th><th>B</th><th>C</th><th>Total</th></tr>'
    +data.map(function(x,i){return '<tr><td>'+(i+1)+'</td><td>'+x.p.name+'</td><td class="team-only">'+x.p.team+'</td><td>'+x.ap+'</td><td>'+x.a+'</td><td>'+x.bp+'</td><td>'+x.b+'</td><td>'+x.c+'</td><td><b>'+x.total+'</b></td></tr>';}).join('')
    +'</table>';
  openPrint(html);
}

function printIndvDetailed(section){
  var cfg=DB.config(),participants=DB.participants(),marks=DB.marks(),items=DB.items();
  var decl=items.filter(function(i){return i.declared&&i.type!=='group';});
  var filtered=section==='All'?participants:participants.filter(function(p){return p.section===section;});
  var html=printHeader(cfg)+'<h2><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3h12l4 4v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M8 10h8"/><path d="M8 14h8"/><path d="M8 18h5"/></svg> Individual Detailed'+(section!=='All'?' - '+section:'')+'</h2>';
  filtered.forEach(function(p){
    var pItems=decl.filter(function(item){return (p.items||[]).includes(item.id);});
    if(!pItems.length) return;
    var total=0;
    var rows=pItems.map(function(item){
      var m=marks.find(function(mk){return mk.itemId===item.id&&mk.chestNo===p.chestNo;});
      var pts=m&&m.grade?((m.point!=null)?m.point:calcIndvGradePoints(m.grade,cfg)):0; if(_itemCountsIndiv(item)) total+=pts;
      return {item:item,m:m,pts:pts};
    });
    if(rows.every(function(r){return !r.m||r.m.total===0;})) return;
    html+='<p style="font-weight:700;margin-top:14px">'+p.name+' #'+p.chestNo+teamDot(p.team)+'</p>'
      +'<table><tr><th class="col-name">Item</th><th class="col-grade">Grade</th><th class="col-pct">%</th><th class="col-pts">Points</th></tr>'
      +rows.map(function(r){return '<tr><td>'+r.item.name+'</td><td>'+(r.m?r.m.grade:'-')+'</td><td>'+(r.m?Math.round(r.m.pct||0)+'%':'-')+'</td><td>'+(r.pts||'-')+'</td></tr>';}).join('')
      +'<tr style="font-weight:800"><td colspan="3">Total</td><td>'+total+'</td></tr></table>';
  });
  openPrint(html);
}

function printWinnerList(section, firstOnly){
  var cfg=DB.config(),items=DB.items(),participants=DB.participants(),marks=DB.marks(),groups=DB.groups();
  var list=items.filter(function(i){return i.declared&&(section==='All'||i.section===section)&&marks.some(function(m){return m.itemId===i.id&&m.total>0;});});
  var title='Winner List'+(section!=='All'?' - '+section:'')+(firstOnly?' (1st Place Only)':'');
  var html=printHeader(cfg)+'<h2><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg> '+title+'</h2>';
  list.forEach(function(item){
    var im=marks.filter(function(m){return m.itemId===item.id&&m.total>0;}).sort(function(a,b){return b.total-a.total;});
    applyDenseRank(im);
    im.forEach(function(m){ m._r=m._rank; });
    var show=firstOnly ? im.filter(function(m){return m._r===1;}) : im.filter(function(m){return m._r<=3;});
    if(!show.length) return;
    var rankLabel={1:'1st',2:'2nd',3:'3rd'};
    html+='<p style="font-weight:800;margin-top:14px">'+item.name+' <span style="color:#333">('+item.section+')</span></p>'
      +'<table><tr><th style="width:10%">Rank</th><th class="col-name">Name</th><th class="team-only" class="col-team">Team</th><th class="col-pts">Points</th><th class="col-grade">Grade</th></tr>'
      +show.map(function(m){
        var grp=item.type==='group'?groups.find(function(g){return g.groupChestNo===m.chestNo&&g.itemId===item.id;}):null;
        var p=participants.find(function(pt){return pt.chestNo===m.chestNo;});
        return '<tr><td>'+(rankLabel[m._r]||m._r+'th')+'</td><td class="col-name">'+(grp?grp.name:(p?p.name:''))+'</td><td class="team-only" class="col-team">'+(grp?grp.team:(p?p.team:''))+'</td><td class="col-pts">'+(m.point||0)+'</td><td class="col-grade">'+m.grade+'</td></tr>';
      }).join('')+'</table>';
  });
  openPrint(html);
}

function printCodeDetailed(){
  const cfg=DB.config(), items=DB.items(), participants=DB.participants(), marks=DB.marks(), groups=DB.groups();
  var PS=PSZ();
  // All items with any participants (individual or group)
  const codeItems=items.filter(item=>
    item.type==='group'
      ? groups.some(g=>g.itemId===item.id)
      : participants.some(p=>(p.items||[]).includes(item.id))
  );

  // Build row data for every item first
  const itemBlocks=[];
  codeItems.forEach(item=>{
    const itemP=item.type==='group'
      ? groups.filter(g=>g.itemId===item.id).map(g=>({chestNo:g.groupChestNo,name:g.name,team:g.team,section:g.section}))
      : participants.filter(p=>(p.items||[]).includes(item.id));
    const itemMarks=marks.filter(m=>m.itemId===item.id);
    const rows=itemP
      .filter(p=>{ const me=itemMarks.find(m=>m.chestNo===p.chestNo); return !(me&&me.codeLetter==='?'); })
      .map(p=>{ const me=itemMarks.find(m=>m.chestNo===p.chestNo); return {p, code:me&&me.codeLetter&&me.codeLetter!=='?'?me.codeLetter:''}; })
      .sort((a,b)=>{ if(a.code&&!b.code)return -1; if(!a.code&&b.code)return 1; return a.code.localeCompare(b.code); });
    if(!rows.length) return;
    itemBlocks.push({item, rows});
  });

  // ── Height estimation (mm at 96dpi, 10mm margins, 11px base font) ──────────
  // A4 usable: 277mm total - 20mm margins = 257mm ≈ 972px
  // Page 1: subtract printHeader (navy badge ~40px + 10px gap) → ~922px
  // Item header (section label + title + count + gold separator + table header): ~58px
  // Each data row: ~30px (height:32px with border-collapse)
  // Cut-line: ~20px
  // Gap between items on same page: ~14px (cut-line acts as visual gap)
  var PX_PAGE    = 972;   // usable px per non-first page
  var PX_PAGE_P1 = 900;   // usable px for first page (header takes ~72px)
  var PX_HEADER  = 58;    // item title block + table th row
  var PX_ROW     = 30;    // per participant row
  var PX_CUTLINE = 22;    // cut-line height between items on same page

  function blockPx(block){ return PX_HEADER + block.rows.length * PX_ROW; }

  // ── Bin-packing with look-ahead fill ────────────────────────────────────
  // Process items in order. When an item doesn't fit on the current page,
  // scan remaining items to find the tallest one that DOES fit (gap fill).
  // This maximises page utilisation without splitting any item.
  var remaining = itemBlocks.slice(); // working copy
  var pages = [];

  while(remaining.length > 0){
    var pageItems = [];
    var pageH = pages.length === 0 ? PX_PAGE_P1 : PX_PAGE;
    var used = 0;

    // Always take the first remaining item (preserves natural order as anchor)
    var first = remaining.shift();
    pageItems.push(first);
    used += blockPx(first);

    // Keep filling with next items that fit; if one doesn't fit, look ahead
    // for a shorter item that does (gap-fill). The skipped large item stays
    // at the front of remaining for the next page.
    var i = 0;
    while(i < remaining.length){
      var gap = used + PX_CUTLINE; // space consumed so far + cut-line for next item
      var needed = blockPx(remaining[i]);
      if(gap + needed <= pageH){
        // Fits in order — take it
        pageItems.push(remaining[i]);
        used = gap + needed;
        remaining.splice(i, 1);
        // Don't advance i — check same position again (new item slid into place)
      } else {
        // Doesn't fit — scan ahead for a shorter item that fills the gap
        var filled = false;
        for(var j = i+1; j < remaining.length; j++){
          if(gap + blockPx(remaining[j]) <= pageH){
            pageItems.push(remaining[j]);
            used = gap + blockPx(remaining[j]);
            remaining.splice(j, 1);
            filled = true;
            break;
          }
        }
        if(!filled) break; // nothing fits the remaining gap — close the page
        // After a gap-fill, try the original position again
      }
    }

    pages.push(pageItems);
  }

  // ── Render one item block ───────────────────────────────────────────────
  // Each item is a natural-height div (NO fixed height, NO overflow:hidden)
  // so the browser never generates phantom overflow pages.
  // Cut-line is a normal flow element between items (not absolute-positioned).
  function renderItemBlock(block){
    var item=block.item, rows=block.rows;
    return '<div style="page-break-inside:avoid;break-inside:avoid">'
      + '<div style="padding-bottom:7px;border-bottom:'+PS.secBorder+' solid #f0a500;margin-bottom:'+PS.secBottomMargin+'">'
      + '<div style="font-size:'+PS.sectionLbl+';font-weight:900;text-transform:uppercase;letter-spacing:1.5px;color:#f0a500;margin-bottom:2px">'+item.section+'</div>'
      + '<div style="font-size:'+PS.itemNameSm+';font-weight:900;color:#1a0d30">'+item.name+'</div>'
      + '<div style="font-size:'+PS.countLbl+';font-weight:800;color:#222;margin-top:2px">'+rows.length+' participant'+(rows.length!==1?'s':'')+(item.code?' &middot; Item code: <b>'+item.code+'</b>':'')+'</div>'
      + '</div>'
      + '<table style="width:100%;border-collapse:collapse;font-size:'+PS.table+';">'
      + '<thead><tr style="background:#1a0d30;color:#fff">'
      + '<th style="padding:'+PS.hdrPad+';width:10%">Code</th>'
      + '<th style="padding:'+PS.hdrPad+';width:14%;text-align:center">Chest No.</th>'
      + '<th style="padding:'+PS.hdrPad+';width:27%">Name</th>'
      + '<th class="team-only" style="padding:'+PS.hdrPad+';width:26%">Team / Group</th>'
      + '<th style="padding:'+PS.hdrPad+';width:23%;text-align:center">Signature</th>'
      + '</tr></thead>'
      + '<tbody>'+rows.map(function(r,ri){
          var p=r.p, code=r.code;
          return '<tr style="background:'+(ri%2===0?'#fff':'#f5f3ff')+'">'
            +'<td style="padding:'+PS.cellPad+';font-size:'+PS.codeSm+';font-weight:900;color:#000;height:'+PS.rowH+'">'+code+'</td>'
            +'<td style="padding:'+PS.cellPad+';text-align:center;font-weight:900;color:#222">#'+p.chestNo+_openSecSuffix(item,p.section)+'</td>'
            +'<td style="padding:'+PS.cellPad+';font-weight:800;color:#000">'+p.name+'</td>'
            +'<td class="team-only" style="padding:'+PS.cellPad+';font-size:'+PS.countLbl+';font-weight:800;color:#222">'+p.team+'</td>'
            +'<td style="padding:'+PS.cellPad+';border-bottom:1px solid #ddd">&nbsp;</td>'
            +'</tr>';
        }).join('')
      + '</tbody></table>'
      + '</div>';
  }

  function renderCutLine(){
    return '<div style="margin:12px 0;display:flex;align-items:center;gap:8px;">'
      +'<div style="flex:1;border-top:1.5px dashed #ccc"></div>'
      +'<div style="font-size:'+PS.cutHere+';font-weight:800;color:#777;letter-spacing:1.2px;white-space:nowrap;padding:0 6px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 8.1 20 20"/><path d="M8.1 15.9 20 4"/></svg>&nbsp;CUT HERE</div>'
      +'<div style="flex:1;border-top:1.5px dashed #ccc"></div>'
      +'</div>';
  }

  // ── Build HTML ──────────────────────────────────────────────────────────
  // Each page is a simple div with page-break-before (no height/min-height).
  // Items flow naturally; cut-lines between them are normal-flow elements.
  // No overflow:hidden anywhere → zero blank pages.
  var html=printHeader(cfg);
  pages.forEach(function(pageBlocks, pi){
    var pageStyle=(pi>0?'page-break-before:always;break-before:page;':'')+'padding-top:4px;';
    html+='<div style="'+pageStyle+'">';
    pageBlocks.forEach(function(block, bi){
      html+=renderItemBlock(block);
      if(bi < pageBlocks.length-1) html+=renderCutLine();
    });
    html+='</div>';
  });

  openPrint(html);
}

// =============================================
// CONTACT US
// =============================================
function renderContactUs(){
  return '<div class="card" style="background:linear-gradient(135deg,rgba(0,200,150,.08),rgba(74,158,255,.08));border-color:rgba(0,200,150,.3);text-align:center;padding:24px">'
    +'<div style="margin-bottom:12px">'
+'<svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto">'
+'<circle cx="36" cy="36" r="34" fill="url(#devGrad)" stroke="var(--accent)" stroke-width="2"/>'
+'<path d="M28 32L22 36L28 40" stroke="#1a0d30" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
+'<path d="M44 32L50 36L44 40" stroke="#1a0d30" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
+'<path d="M38 28L34 44" stroke="#1a0d30" stroke-width="2.5" stroke-linecap="round"/>'
+'<defs>'
+'<linearGradient id="devGrad" x1="0" y1="0" x2="72" y2="72" gradientUnits="userSpaceOnUse">'
+'<stop stop-color="var(--accent)"/>'
+'<stop offset="1" stop-color="var(--accent2)"/>'
+'</linearGradient>'
+'</defs>'
+'</svg>'
+'</div>'
    +'<div style="font-size:1.15rem;font-weight:900;color:var(--gold)" class="contact-dev-name">Mubashir Rabbani Omanoor</div>'
    +'<div style="font-size:.82rem;color:var(--text2);margin-top:4px">Developer &amp; Designer &middot; Winzera App</div>'
    +'</div>'

    +'</div>'

	+'<div style="margin-bottom:12px">'
	+'<button class="btn btn-secondary" style="width:100%" onclick="showChangelog(false)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg> What\'s New</button>'
	+'</div>'
    +'<div class="card" style="border-color:rgba(240,165,0,.3);background:rgba(240,165,0,.04)">'
    +'<div class="card-header"><div class="card-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v2"/><path d="M10 2v2"/><path d="M14 2v2"/></svg> Buy Me a Coffee</div></div>'
    +'<div style="font-size:.82rem;color:var(--text2);margin-bottom:14px">If this app helped your event run smoothly, a small coffee would mean a lot! <svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/></svg></div>'
    +'<a href="upi://pay?pa=mubashirakomr1@oksbi&pn=Mubashir+Rabbani&tn=Winzera+App&cu=INR" style="text-decoration:none;display:block;margin-bottom:8px">'
    +'<button class="btn btn-warning" style="width:100%;font-size:.88rem"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v2"/><path d="M10 2v2"/><path d="M14 2v2"/></svg> Pay via UPI / Google Pay</button></a>'
    +'<div style="text-align:center;background:var(--bg3);border-radius:10px;padding:12px">'
    +'<div style="font-size:.72rem;color:var(--text3);margin-bottom:4px">UPI ID</div>'
    +'<div style="font-size:1rem;font-weight:800;color:var(--accent);letter-spacing:.5px">mubashirakomr1@oksbi</div>'
    +'<div style="font-size:.72rem;color:var(--text3);margin-top:2px">Phone: +91 9747415247</div>'
    +'<div style="font-size:.72rem;color:var(--text3);margin-top:2px">Mubashir Rabbani &middot; Google Pay / PhonePe / Any UPI</div>'
    +'</div></div>'

    +'<div class="card" style="border-color:rgba(0,200,150,.25);background:linear-gradient(135deg,rgba(0,200,150,.06),rgba(74,158,255,.04));text-align:center">'
    +'<div style="font-size:1.6rem;margin-bottom:8px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9Z"/></svg></div>'
    +'<div style="font-size:.92rem;font-weight:800;color:var(--text);margin-bottom:6px">Remember Me in Your Dua</div>'
    +'<div style="font-size:.8rem;color:var(--text2);line-height:1.6">If this app made your event easier, a small prayer for me, my family, and all Muslims would mean more than anything else. JazakAllahu Khayran <svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg></div>'
    +'</div>'

    +'<div class="card">'
    +'<div class="card-header"><div class="card-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2Z"/></svg> Suggest an Update or Report a Bug</div></div>'
    +'<div style="font-size:.8rem;color:var(--text3);margin-bottom:12px">Your feedback helps make Winzera better for everyone. Please share ideas, issues, or anything you\'d like improved.</div>'
    +'<div class="form-group"><label class="form-label">Your Name</label>'
    +'<input class="form-input" id="fb-name" placeholder="Your name"></div>'
    +'<div class="form-group"><label class="form-label">Type</label>'
    +'<select class="form-select" id="fb-type">'
    +'<option value="suggestion"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2Z"/></svg> Feature Suggestion</option>'
    +'<option value="bug"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="7" width="8" height="12" rx="4"/><path d="M12 3v4"/><path d="M9 5 8 3"/><path d="M15 5l1-2"/><path d="M3 12h5"/><path d="M16 12h5"/><path d="M4 18l4-2"/><path d="M20 18l-4-2"/><path d="M4 8l4 2"/><path d="M20 8l-4 2"/></svg> Bug Report</option>'
    +'<option value="improvement"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.8 2.8-2-2Z"/></svg> Improvement</option>'
    +'<option value="other"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/></svg> Other</option>'
    +'</select></div>'
    +'<div class="form-group"><label class="form-label">Message</label>'
    +'<textarea class="form-input" id="fb-msg" rows="4" placeholder="Describe your idea, bug or suggestion..." style="resize:vertical;min-height:90px"></textarea></div>'
    +'<button class="btn btn-success" style="width:100%" onclick="sendFeedback(event)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/></svg> Send via WhatsApp</button>'
    +'</div>'
    +'</div>';
}

function sendFeedback(e){
  e.preventDefault();
  var name=document.getElementById('fb-name').value.trim()||'Anonymous';
  var type=document.getElementById('fb-type').value||'suggestion';
  var msg=(document.getElementById('fb-msg').value||'').trim();
  if(!msg) return toast('Please enter your message','error');
  var typeLabels={suggestion:'Feature Suggestion',bug:'Bug Report',improvement:'Improvement',other:'Message'};
  var text='*Winzera App Feedback*\n*From:* '+name+'\n*Type:* '+(typeLabels[type]||type)+'\n\n'+msg;
  window.open('https://wa.me/919747415247?text='+encodeURIComponent(text),'_blank');
}

function checkForAppUpdate(){
  showModal('<div class="modal-handle"></div><div class="modal-title"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg> Check for Updates</div>'
    +'<div style="background:rgba(240,165,0,.1);border:1px solid rgba(240,165,0,.3);border-radius:10px;padding:14px;margin-bottom:16px">'
    +'<div style="font-size:.85rem;font-weight:700;color:var(--accent);margin-bottom:6px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h6"/></svg> Backup Reminder</div>'
    +'<div style="font-size:.8rem;color:var(--text2)">Please export a backup of your data before updating to avoid any data loss.</div>'
    +'</div>'
    +'<button class="btn btn-orange" style="width:100%;margin-bottom:10px" onclick="exportData()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h6"/></svg> Export Backup First</button>'
    +'<button class="btn btn-primary" style="width:100%;margin-bottom:10px" onclick="_doCheckUpdate()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg> Check Now &amp; Update</button>'
    +'<button class="btn btn-secondary" style="width:100%" onclick="closeModal()">Cancel</button>');
}
function _doCheckUpdate(){
  closeModal();
  if(!('serviceWorker' in navigator)){toast('Service worker not supported','error');return;}
  navigator.serviceWorker.ready.then(function(reg){
    reg.update().then(function(){
      if(reg.waiting){
        _showUpdateBanner(reg.waiting);
        toast('Update ready! Tap Update in the banner.');
        // 👇 Show changelog after update is ready
        showChangelog(true);
      } else {
        toast('You are on the latest version <svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>');
        // 👇 Show changelog anyway if user manually checked
        showChangelog(false);
      }
    }).catch(function(){ toast('Update check failed','error'); });
  });
}

function _applyImportData(data){
  if(!data||typeof data!=='object'){toast('Invalid data','error');return;}
  if(data.config) DB.saveConfig(data.config);
  if(data.teams) DB.saveTeams(data.teams);
  if(data.sections) DB.saveSections(data.sections);
  if(data.items) DB.saveItems(data.items);
  if(data.participants) DB.saveParticipants(data.participants);
  if(data.marks) DB.saveMarks(data.marks);
  if(data.groups) DB.saveGroups(data.groups);
  var withPhotos=(data.participants||[]).filter(function(p){return !!p.photo;}).length;
  toast('Imported!'+(withPhotos?' · '+withPhotos+' photo'+(withPhotos>1?'s':''):''));
  _closeModalClean();
  // Bypass setup dirty check — import always goes straight to dashboard
  _doNavigate('dashboard',{},false);
}

function _doImport(){
  var txt=(document.getElementById('_impTxt').value||'').trim();
  if(!txt){toast('Paste your backup text first','error');return;}
  try{
    // Try direct JSON parse first
    var data=JSON.parse(txt);
    _confirmImportData(data); return;
  }catch(e){}
  try{
    // Try base64 decode (from WhatsApp/copy method)
    // Strip any "Winzera BACKUP..." header line
    var lines=txt.split('\n');
    var b64=lines[lines.length-1].trim();
    if(b64.length<10) b64=lines.filter(function(l){return l.trim().length>50;}).join('');
    var decoded=decodeURIComponent(escape(atob(b64)));
    var data=JSON.parse(decoded);
    _confirmImportData(data); return;
  }catch(e){}
  toast('Could not read backup. Make sure you pasted the full text.','error');
}


function _importFromFile(event){
  var file=event.target.files[0]; if(!file) return;
  var reader=new FileReader();
  reader.onload=function(e){
    try{
      var data=JSON.parse(e.target.result);
      _confirmImportData(data, file.name);
    }catch(err){
      // Try putting in textarea for manual paste fallback
      var ta=document.getElementById('_impTxt');
      if(ta) ta.value=e.target.result.substring(0,50000); // truncate for display safety
      toast('File loaded — tap Restore to import');
    }
  };
  reader.readAsText(file);
}


function showImportModal(){
  var parts=DB.participants();
  var withPhotos=parts.filter(function(p){return !!p.photo;}).length;
  showModal('<div>'
    +'<div class="modal-handle"></div>'
    +'<div style="font-size:1rem;font-weight:800;margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg> Import Backup</div>'
    +'<div style="font-size:.75rem;color:var(--text3);margin-bottom:8px">Restores all data including participant photos.</div>'
    +'<div style="background:rgba(74,158,255,.08);border:1px solid rgba(74,158,255,.25);border-radius:8px;padding:8px 12px;font-size:.72rem;color:var(--text2);margin-bottom:10px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16v-5"/><path d="M12 8h.01"/></svg> Backups include embedded participant photos as JPEG thumbnails. Larger files are normal if photos are present.</div>'
    +'<div style="display:flex;gap:8px;margin-bottom:10px">'
    +'<label style="flex:1;cursor:pointer"><input type="file" accept=".json,.txt" style="display:none" onchange="_importFromFile(event)">'
    +'<div class="btn btn-secondary" style="width:100%;text-align:center"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h6l2 3h8a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/></svg> Choose File</div></label>'
    +'</div>'
    +'<textarea id="_impTxt" style="width:100%;height:120px;background:var(--bg3);color:var(--text);border:1px solid var(--border);border-radius:8px;padding:8px;font-size:.72rem;font-family:monospace;resize:none" placeholder="Paste backup JSON here..."></textarea>'
    +'<button class="btn btn-primary" style="width:100%;margin-top:10px" onclick="_doImport()"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg> Restore Data</button>'
    +'<button class="btn btn-secondary" style="width:100%;margin-top:8px" onclick="closeModal()">Cancel</button>'
    +'</div>');
}

function exportData(){
  var parts=DB.participants();
  var withPhotos=parts.filter(function(p){return !!p.photo;}).length;
  var data={config:DB.config(),teams:DB.teams(),sections:DB.sections(),items:DB.items(),
    participants:parts,marks:DB.marks(),groups:DB.groups(),
    exportDate:new Date().toISOString(),_v:'1.6.0'};
  var json=JSON.stringify(data);
  var sizeKB=Math.round(json.length/1024);
  var blob=new Blob([json],{type:'application/json'});
  var fname='Winzera_backup_'+new Date().toISOString().split('T')[0]+'.json';
  var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=fname;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  toast('Backup exported! ('+sizeKB+'KB'+(withPhotos?' · '+withPhotos+' photos':'')+')');}

function shareBackupFile(){
  var parts=DB.participants();
  var withPhotos=parts.filter(function(p){return !!p.photo;}).length;
  var data={config:DB.config(),teams:DB.teams(),sections:DB.sections(),items:DB.items(),
    participants:parts,marks:DB.marks(),groups:DB.groups(),
    exportDate:new Date().toISOString(),_v:'1.6.0'};
  var blob=new Blob([JSON.stringify(data)],{type:'application/json'});
  var name='Winzera_backup_'+new Date().toISOString().split('T')[0];
  // .txt has wider canShare support on Android Chrome than .json
  var txtFile=new File([blob],name+'.txt',{type:'text/plain'});
  var jsonFile=new File([blob],name+'.json',{type:'application/json'});
  if(!navigator.share){
    var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name+'.json';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    toast('Share not supported — file downloaded');
    return;
  }
  var file=(navigator.canShare&&navigator.canShare({files:[txtFile]}))?txtFile:
           (navigator.canShare&&navigator.canShare({files:[jsonFile]}))?jsonFile:null;
  if(!file){
    var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name+'.json';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    toast('File sharing unavailable — downloaded instead');
    return;
  }
  navigator.share({files:[file],title:'Winzera Backup',text:'Winzera backup'+(withPhotos?' (includes '+withPhotos+' participant photos)':'')+'. Rename to .json to restore.'})
    .then(function(){toast('Backup shared!');})
    .catch(function(e){
      if(e.name!=='AbortError'){
        var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name+'.json';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        toast('Share failed — downloaded instead');
      }
    });
}

function importData(event){
  // Legacy file input path (desktop browsers)
  if(event&&event.target&&event.target.files&&event.target.files[0]){
    var file=event.target.files[0];
    var reader=new FileReader();
    reader.onload=function(e){
      try{
        var data=JSON.parse(e.target.result);
        _confirmImportData(data, file.name);
      }catch(err){toast('Invalid file','error');}
    };
    reader.readAsText(file);
    event.target.value=''; // allow re-selecting the same file next time
  }
}
function _confirmImportData(data, fileName){
  if(!data||typeof data!=='object'){ toast('Invalid backup file','error'); return; }
  window._pendingImportData=data;
  var c={
    participants:(data.participants||[]).length,
    items:(data.items||[]).length,
    teams:(data.teams||[]).length,
    sections:(data.sections||[]).length,
    marks:(data.marks||[]).length,
    groups:(data.groups||[]).length
  };
  showModal('<div class="modal-handle"></div>'
    +'<div class="modal-title" style="color:var(--red)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg> Confirm Import</div>'
    +'<div style="background:rgba(240,80,80,.1);border:1px solid rgba(240,80,80,.3);border-radius:10px;padding:12px 14px;margin-bottom:14px">'
    +'<div style="font-weight:800;font-size:.88rem;color:var(--red);margin-bottom:6px">This will replace ALL your current data</div>'
    +'<div style="font-size:.8rem;color:var(--text2)">Importing '+(fileName?'"'+fileName+'"':'this backup')+' will permanently overwrite everything currently in the app — participants, items, marks, teams, sections, and groups. This cannot be undone.</div>'
    +'</div>'
    +'<div style="font-size:.78rem;color:var(--text3);margin-bottom:14px">This backup contains: <b>'+c.participants+'</b> participants, <b>'+c.items+'</b> items, <b>'+c.teams+'</b> teams, <b>'+c.sections+'</b> sections, <b>'+c.groups+'</b> groups, <b>'+c.marks+'</b> marks.</div>'
    +'<button class="btn btn-danger" style="width:100%;margin-bottom:8px" onclick="_confirmedImport()">Yes, Overwrite &amp; Import</button>'
    +'<button class="btn btn-secondary" style="width:100%" onclick="window._pendingImportData=null;closeModal()">Cancel</button>',
    {noDirtyGuard:true}
  );
}
function _confirmedImport(){
  var data=window._pendingImportData;
  window._pendingImportData=null;
  if(!data) return;
  _applyImportData(data);
}

function v(id){ const el=document.getElementById(id); return el?el.value:''; }

// =============================================
// UNSAVED CHANGES GUARD SYSTEM
// =============================================
var _modalDirty=false, _modalDirtySnap=null, _modalDirtyIgnore=false;
var _modalSaveCallback = null;

function _snapModalInputs(){
  var mc=document.getElementById('modalContent'); if(!mc) return;
  var snap={}; var inputs=mc.querySelectorAll('input,textarea,select');
  inputs.forEach(function(el){
    var key=el.id||(el.name||'')+'_'+(el.className||'');
    if(el.type==='checkbox'||el.type==='radio') snap[key+'__'+el.value]=el.checked;
    else snap[key]=el.value;
  });
  _modalDirtySnap=snap; _modalDirty=false;
}
function _checkModalDirty(){
  var mc=document.getElementById('modalContent'); if(!mc||!_modalDirtySnap) return false;
  var inputs=mc.querySelectorAll('input,textarea,select'); var dirty=false;
  inputs.forEach(function(el){
    if(dirty) return;
    var key=el.id||(el.name||'')+'_'+(el.className||'');
    if(el.type==='checkbox'||el.type==='radio'){ if(_modalDirtySnap[key+'__'+el.value]!==el.checked) dirty=true; }
    else { if(_modalDirtySnap[key]!==undefined&&_modalDirtySnap[key]!==el.value) dirty=true; }
  });
  return dirty;
}
function _modalInputChanged(){ _modalDirty=true; }
function _attachDirtyListeners(){
  setTimeout(function(){
    var mc=document.getElementById('modalContent'); if(!mc) return;
    mc.querySelectorAll('input,textarea,select').forEach(function(el){
      el.addEventListener('input',_modalInputChanged);
      el.addEventListener('change',_modalInputChanged);
    });
    _snapModalInputs();
    // If a photo was changed in a crop session, the modal is dirty even though
    // no <input> value changed — mark dirty here after the snapshot is taken
    if(_participantPhotoChanged){
      _modalDirty=true;
      _participantPhotoChanged=false;
    }
  },100);
}
function _showUnsavedConfirm(onDiscard){
  var mc = document.getElementById('modalContent');
  var prevHtml = mc.innerHTML;

  // Snapshot the LIVE runtime state of every input/select/textarea
  // (innerHTML only stores default attribute values, not what the user typed/checked)
  var prevState = [];
  mc.querySelectorAll('input,textarea,select').forEach(function(el){
    prevState.push({ value: el.value, checked: el.checked });
  });

  mc.innerHTML = `
    <div style="text-align:center;padding:12px 4px">
      <div class="modal-handle"></div>
      <div style="font-size:2.2rem;margin-bottom:10px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><circle cx="12" cy="17" r="0.5" fill="currentColor"/></svg>️</div>
      <div style="font-size:1rem;font-weight:800;margin-bottom:6px;color:var(--gold)">Unsaved Changes</div>
      <div style="font-size:.85rem;color:var(--text2);margin-bottom:20px">You have unsaved changes.<br>What would you like to do?</div>
      <div style="display:flex;flex-direction:column;gap:10px">
        <button class="btn btn-primary" id="_modalSaveBtn"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h6"/></svg> Save</button>
        <button class="btn btn-secondary" id="_modalCancelBtn"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>️ Cancel</button>
        <button class="btn btn-danger"  id="_modalDiscardBtn"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>️ Don't Save</button>
      </div>
    </div>
  `;

  // Helper: restore HTML then re-apply runtime state so typed/checked values survive
  function _restoreForm(){
    mc.innerHTML = prevHtml;
    mc.querySelectorAll('input,textarea,select').forEach(function(el, i){
      if(i >= prevState.length) return;
      if(el.type === 'checkbox' || el.type === 'radio'){
        el.checked = prevState[i].checked;
      } else {
        el.value = prevState[i].value;
      }
    });
  }

  // Save – restore form then trigger save callback
  document.getElementById('_modalSaveBtn').onclick = function(){
    _restoreForm();
    _attachDirtyListeners();   // This will take a fresh snapshot after save is complete
    _modalDirty = false;
    _modalDirtySnap = null;
    if (_modalSaveCallback) {
      _modalSaveCallback();
    }
  };

  // Cancel – restore form with all user changes intact, keep dirty flag and original snapshot
  document.getElementById('_modalCancelBtn').onclick = function(){
    _restoreForm();
    // Re-attach input listeners WITHOUT re-snapshotting (preserve original baseline)
    var mcFresh = document.getElementById('modalContent');
    mcFresh.querySelectorAll('input,textarea,select').forEach(function(el){
      el.addEventListener('input', _modalInputChanged);
      el.addEventListener('change', _modalInputChanged);
    });
    // _modalDirty and _modalDirtySnap remain as they were
  };

  // Don't Save – discard changes and close
  document.getElementById('_modalDiscardBtn').onclick = function(){
    _modalDirty = false;
    _modalDirtySnap = null;
    mc.innerHTML = '';
    document.getElementById('modalOverlay').classList.add('hidden');
    if (onDiscard) onDiscard();
  };
}
function showModal(html, opts){
  opts = opts || {};
  var mc = document.getElementById('modalContent');
  mc.innerHTML = html;
  mc.scrollTop = 0;
  var ov = document.getElementById('modalOverlay');
  ov.scrollTop = 0;
  ov.classList.remove('hidden');
  _modalDirty = false;
  _modalDirtySnap = null;
  _modalDirtyIgnore = false;
  
  // ===== ADD THIS LINE =====
  _modalSaveCallback = opts.saveCallback || null;
  // =========================
  
  if (!opts.noDirtyGuard) _attachDirtyListeners();
}
function closeModal(){
  if(!_modalDirtyIgnore&&(_modalDirty||_checkModalDirty())){
    _showUnsavedConfirm(null); return;
  }
  _modalDirty=false; _modalDirtySnap=null;
  document.getElementById('modalOverlay').classList.add('hidden');
}
function _closeModalClean(){
  _modalDirty=false; _modalDirtySnap=null; _modalDirtyIgnore=true;
  document.getElementById('modalOverlay').classList.add('hidden');
}


// =============================================
// SHARE RESULT AS IMAGE
// =============================================
function shareResultImage(itemId){
  var items=DB.items(),participants=DB.participants(),marks=DB.marks(),groups=DB.groups(),cfg=DB.config();
  var item=items.find(function(i){return i.id===itemId;});
  if(!item) return toast('Item not found','error');
  var im=marks.filter(function(m){return m.itemId===itemId&&m.total>0;}).sort(function(a,b){return b.total-a.total;});
  if(!im.length) return toast('No marks to share','error');
  applyDenseRank(im);
  var top=im.slice(0,5);
  // Result ordinal label - which declared result is this
  var declaredItems=items.filter(function(i){return i.declared;});
  var itemOrdinal=declaredItems.findIndex(function(i){return i.id===itemId;})+1;
  var resultLabel='Result '+(itemOrdinal||1);
  function doDrawPoster(logoImg){
    var DPR=2, W=640, PAD=28;
    var LOGO_R=38;
    var FEST_H=LOGO_R*2+96; // logo + 4 lines info
    var ITEM_H=74; // section + item name
    var SEP_H=32; // column header zone
    var ROW_H=72, FOOTER_H=50;
    var HEADER_H=FEST_H+ITEM_H+SEP_H;
    var H=HEADER_H+(top.length*ROW_H)+FOOTER_H;
    var canvas=document.createElement('canvas');
    canvas.width=W*DPR; canvas.height=H*DPR;
    var ctx=canvas.getContext('2d'); ctx.scale(DPR,DPR);

    // ── BACKGROUND: random palette ──
    var PALETTES=[
      // 0 Navy-Gold — diagonal line texture
      {bg1:'#0a1628',bg2:'#0d1f3c',bg3:'#091420',dot:'#8080ff',glow:'rgba(255,180,20,0.13)',bar1:'#f0a500',bar2:'#ffcc00',tex:'diag'},
      // 1 Deep Teal-Emerald — hex grid
      {bg1:'#071a16',bg2:'#0b2420',bg3:'#051310',dot:'#40e0b0',glow:'rgba(40,220,140,0.12)',bar1:'#00c896',bar2:'#00e8b0',tex:'hex'},
      // 2 Midnight Purple — dot grid
      {bg1:'#120820',bg2:'#1a0d35',bg3:'#0d0618',dot:'#c080ff',glow:'rgba(160,80,255,0.14)',bar1:'#a050f0',bar2:'#c880ff',tex:'dots'},
      // 3 Deep Crimson-Rose — crosshatch
      {bg1:'#1a0810',bg2:'#2a0d18',bg3:'#120508',dot:'#ff8080',glow:'rgba(255,60,100,0.13)',bar1:'#e02060',bar2:'#ff4080',tex:'cross'},
      // 4 Slate-Cyan — wave lines
      {bg1:'#081828',bg2:'#0c2035',bg3:'#061018',dot:'#60c8ff',glow:'rgba(40,160,255,0.13)',bar1:'#0090e0',bar2:'#40c0ff',tex:'wave'},
      // 5 Forest Night — dot rings
      {bg1:'#071510',bg2:'#0c2318',bg3:'#050e0a',dot:'#80ffb0',glow:'rgba(60,200,100,0.13)',bar1:'#20b060',bar2:'#40e080',tex:'rings'},
      // 6 Deep Amber — horizontal dashes
      {bg1:'#180f02',bg2:'#281a04',bg3:'#100a01',dot:'#ffcc60',glow:'rgba(255,160,20,0.14)',bar1:'#e08010',bar2:'#ffb030',tex:'dash'},
      // 7 Indigo-Pink — scattered squares
      {bg1:'#0e0828',bg2:'#18104a',bg3:'#08051c',dot:'#ff80d0',glow:'rgba(200,80,240,0.13)',bar1:'#c040e0',bar2:'#ff60f0',tex:'squares'},
      // 8 Deep Bronze — zigzag
      {bg1:'#161008',bg2:'#221808',bg3:'#100c04',dot:'#ffb060',glow:'rgba(200,120,20,0.13)',bar1:'#c07820',bar2:'#e0a040',tex:'zig'},
      // 9 Arctic Blue — plus signs
      {bg1:'#061820',bg2:'#0a2838',bg3:'#040e16',dot:'#a0e8ff',glow:'rgba(80,200,255,0.13)',bar1:'#20b8e0',bar2:'#60d8ff',tex:'plus'},
    ];
    var pal=PALETTES[itemId%PALETTES.length]||PALETTES[0];
    var bg=ctx.createLinearGradient(0,0,W,H);
    bg.addColorStop(0,pal.bg1); bg.addColorStop(0.5,pal.bg2); bg.addColorStop(1,pal.bg3);
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);
    // ── Per-palette texture ──
    ctx.save(); ctx.globalAlpha=0.045; ctx.strokeStyle=pal.dot; ctx.fillStyle=pal.dot;
    if(pal.tex==='dots'){
      for(var dy=10;dy<H;dy+=22) for(var dx=10;dx<W;dx+=22){ctx.beginPath();ctx.arc(dx,dy,1,0,Math.PI*2);ctx.fill();}
    } else if(pal.tex==='diag'){
      ctx.lineWidth=0.7;
      for(var d=-W;d<H+W;d+=18){ctx.beginPath();ctx.moveTo(d,0);ctx.lineTo(d+W,W);ctx.stroke();}
    } else if(pal.tex==='hex'){
      ctx.lineWidth=0.6;
      var hx=28,hy=16;
      for(var row=0;row<Math.ceil(H/hy)+1;row++) for(var col=0;col<Math.ceil(W/hx)+1;col++){
        var ox=(row%2)*hx/2,cx2=col*hx+ox,cy2=row*hy;
        ctx.beginPath();for(var a=0;a<6;a++){var ang=a*Math.PI/3;ctx.lineTo(cx2+8*Math.cos(ang),cy2+8*Math.sin(ang));}ctx.closePath();ctx.stroke();
      }
    } else if(pal.tex==='cross'){
      ctx.lineWidth=0.6;
      for(var dy=12;dy<H;dy+=20) for(var dx=12;dx<W;dx+=20){
        ctx.beginPath();ctx.moveTo(dx-4,dy);ctx.lineTo(dx+4,dy);ctx.stroke();
        ctx.beginPath();ctx.moveTo(dx,dy-4);ctx.lineTo(dx,dy+4);ctx.stroke();
      }
    } else if(pal.tex==='wave'){
      ctx.lineWidth=0.8;
      for(var wy=14;wy<H;wy+=18){ctx.beginPath();for(var wx=0;wx<W;wx+=2){ctx.lineTo(wx,wy+4*Math.sin(wx/14));}ctx.stroke();}
    } else if(pal.tex==='rings'){
      ctx.lineWidth=0.6;
      for(var dy=24;dy<H;dy+=32) for(var dx=24;dx<W;dx+=32){ctx.beginPath();ctx.arc(dx,dy,6,0,Math.PI*2);ctx.stroke();}
    } else if(pal.tex==='dash'){
      ctx.lineWidth=0.8;
      for(var dy=12;dy<H;dy+=18) for(var dx=6;dx<W;dx+=22){ctx.beginPath();ctx.moveTo(dx,dy);ctx.lineTo(dx+10,dy);ctx.stroke();}
    } else if(pal.tex==='squares'){
      ctx.lineWidth=0.6;
      for(var dy=10;dy<H;dy+=20) for(var dx=10;dx<W;dx+=20){ctx.strokeRect(dx-3,dy-3,6,6);}
    } else if(pal.tex==='zig'){
      ctx.lineWidth=0.8;
      for(var wy=14;wy<H;wy+=20){ctx.beginPath();for(var wx=0;wx<W;wx+=10){ctx.lineTo(wx,wy+(wx%20===0?5:-5));}ctx.stroke();}
    } else if(pal.tex==='plus'){
      for(var dy=14;dy<H;dy+=22) for(var dx=14;dx<W;dx+=22){
        ctx.beginPath();ctx.arc(dx,dy,1.2,0,Math.PI*2);ctx.fill();
        if((dx+dy)%44===0){ctx.beginPath();ctx.arc(dx,dy,3,0,Math.PI*2);ctx.stroke();}
      }
    }
    ctx.restore();
    // Top radial glow
    var gl=ctx.createRadialGradient(W/2,0,0,W/2,0,340);
    gl.addColorStop(0,pal.glow); gl.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=gl; ctx.fillRect(0,0,W,H);
    // Fest band
    var festBand=ctx.createLinearGradient(0,0,0,FEST_H);
    festBand.addColorStop(0,'rgba(255,200,40,0.06)'); festBand.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=festBand; ctx.fillRect(0,0,W,FEST_H);
    // Top accent bar
    var tb=ctx.createLinearGradient(0,0,W,0);
    tb.addColorStop(0,'transparent'); tb.addColorStop(0.2,pal.bar1); tb.addColorStop(0.8,pal.bar2); tb.addColorStop(1,'transparent');
    ctx.fillStyle=tb; ctx.fillRect(0,0,W,5);
    // Bottom bar
    var bb=ctx.createLinearGradient(0,0,W,0);
    bb.addColorStop(0,'transparent'); bb.addColorStop(0.2,pal.bar1); bb.addColorStop(0.8,pal.bar2); bb.addColorStop(1,'transparent');
    ctx.fillStyle=bb; ctx.fillRect(0,H-5,W,5);
    // Outer border — colour matches palette
    ctx.strokeStyle=pal.bar1+'33'; ctx.lineWidth=1; ctx.strokeRect(10,10,W-20,H-20);

    // ── LOGO (top-centre) ──
    var logoTopY=18;
    var logoCX=W/2, logoCY=logoTopY+LOGO_R;
    if(logoImg){
      // Drop shadow under logo
      ctx.save(); ctx.shadowColor='rgba(255,180,0,0.35)'; ctx.shadowBlur=18;
      ctx.beginPath(); ctx.arc(logoCX,logoCY,LOGO_R+3,0,Math.PI*2);
      ctx.strokeStyle='rgba(240,165,0,0.9)'; ctx.lineWidth=3; ctx.stroke();
      ctx.restore();
      ctx.save();
      ctx.beginPath(); ctx.arc(logoCX,logoCY,LOGO_R,0,Math.PI*2); ctx.clip();
      ctx.drawImage(logoImg,logoCX-LOGO_R,logoTopY,LOGO_R*2,LOGO_R*2);
      ctx.restore();
    } else {
      // No logo: show trophy big, centred
      ctx.font='62px serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText('\uD83C\uDFC6',logoCX,logoCY+4);
      ctx.textBaseline='alphabetic';
    }

    // ── FESTIVAL INFO (centred below logo) ──
    var iy=logoTopY+LOGO_R*2+16;
    ctx.textAlign='center'; ctx.textBaseline='top';
    // Fest name — bold gold
    ctx.font='700 18px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='#ffd700';
    ctx.shadowColor='rgba(255,200,0,0.3)'; ctx.shadowBlur=8;
    ctx.fillText(cfg.festName||'Winzera',W/2,iy,W-PAD*4); iy+=24;
    ctx.shadowBlur=0;
    // Year only
    if(cfg.year){
      ctx.font='500 12px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(220,200,255,0.85)';
      ctx.fillText(cfg.year,W/2,iy,W-PAD*4); iy+=18;
    }
    // Venue + Date
    if(cfg.venue||cfg.date){
      ctx.font='400 11px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(180,160,220,0.65)';
      var vd=(cfg.venue||'')+(cfg.venue&&cfg.date?', ':'')+(cfg.date||'');
      ctx.fillText(vd,W/2,iy,W-PAD*3); iy+=16;
    }
    ctx.textBaseline='alphabetic';

    // ── ITEM NAME + SECTION (centred, prominent) ──
    var itemZoneY=FEST_H;
    // Thin separator above item zone
    var sl=ctx.createLinearGradient(0,0,W,0);
    sl.addColorStop(0,'transparent'); sl.addColorStop(0.2,'rgba(255,200,0,0.25)'); sl.addColorStop(0.8,'rgba(255,200,0,0.25)'); sl.addColorStop(1,'transparent');
    ctx.strokeStyle=sl; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(PAD*2,itemZoneY); ctx.lineTo(W-PAD*2,itemZoneY); ctx.stroke();

    // Result ordinal badge — top right corner of item zone
    ctx.textAlign='right'; ctx.textBaseline='top';
    ctx.font='600 10px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(240,165,0,0.75)';
    ctx.fillText(resultLabel,W-PAD,itemZoneY+8);
    // Section label — centred
    ctx.textAlign='center'; ctx.textBaseline='top';
    ctx.font='500 11px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(180,200,255,0.65)';
    ctx.fillText((item.section||'').toUpperCase(),W/2,itemZoneY+10,W-PAD*3);
    // Item name — wrap to 2 lines, centred
    ctx.font='800 22px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='#ffffff';
    ctx.shadowColor='rgba(200,180,255,0.4)'; ctx.shadowBlur=14;
    var iName=item.name||'', maxItemW=W-PAD*4;
    if(ctx.measureText(iName).width<=maxItemW){
      ctx.fillText(iName,W/2,itemZoneY+26);
    } else {
      var wds=iName.split(' '),l1='',l2='';
      for(var wi=0;wi<wds.length;wi++){var t2=(l1?l1+' ':'')+wds[wi];if(ctx.measureText(t2).width>maxItemW&&l1){l2=wds.slice(wi).join(' ');break;}l1=t2;}
      ctx.font='800 19px "Segoe UI",Arial,sans-serif';
      ctx.fillText(trunc(l1,maxItemW,'800 19px "Segoe UI",Arial'),W/2,itemZoneY+24);
      if(l2) ctx.fillText(trunc(l2,maxItemW,'800 19px "Segoe UI",Arial'),W/2,itemZoneY+48);
    }
    ctx.shadowBlur=0; ctx.textBaseline='alphabetic';

    // ── COLUMN HEADERS ──
    var divY=HEADER_H-SEP_H+6;
    var hdl=ctx.createLinearGradient(0,0,W,0);
    hdl.addColorStop(0,'transparent'); hdl.addColorStop(0.1,'rgba(240,165,0,0.3)'); hdl.addColorStop(0.9,'rgba(240,165,0,0.3)'); hdl.addColorStop(1,'transparent');
    ctx.strokeStyle=hdl; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(PAD,divY); ctx.lineTo(W-PAD,divY); ctx.stroke();
    ctx.save(); ctx.fillStyle='#f0a500'; ctx.translate(W/2,divY); ctx.rotate(Math.PI/4); ctx.fillRect(-4,-4,8,8); ctx.restore();
    ctx.font='600 9px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(140,160,200,0.55)'; ctx.textAlign='left';
    ctx.fillText('RANK',PAD,HEADER_H-10);
    ctx.fillText('CODE',PAD+72,HEADER_H-10);
    ctx.fillText('PARTICIPANT',PAD+116,HEADER_H-10);
    ctx.textAlign='right'; ctx.fillText('GRADE',W-PAD-48,HEADER_H-10); ctx.fillText('PTS',W-PAD,HEADER_H-10);

    // ── ROWS ──
    var RANK_BG=['rgba(255,215,0,0.14)','rgba(192,192,192,0.11)','rgba(205,127,50,0.11)','rgba(255,255,255,0.04)','rgba(255,255,255,0.04)'];
    var RANK_STROKE=['#ffd700','#c0c0c0','#cd7f32','rgba(180,160,220,0.22)','rgba(180,160,220,0.22)'];
    var RANK_TEXT=['#ffd700','#d0d0d0','#e8a055','rgba(185,165,215,0.65)','rgba(185,165,215,0.65)'];
    var RANK_LABEL=['1st','2nd','3rd','4th','5th'];
    top.forEach(function(m,i){
      var grp=item.type==='group'?groups.find(function(g){return g.groupChestNo===m.chestNo&&g.itemId===itemId;}):null;
      var p=participants.find(function(pt){return pt.chestNo===m.chestNo;});
      var name=grp?grp.name:(p?p.name:'#'+m.chestNo);
      var team=teamOf(grp?grp.team:(p?p.team:''));
      var code=m.codeLetter||'';
      var rk=m._rank||i+1; var ri=Math.min(rk-1,4);
      var rowY=HEADER_H+(i*ROW_H), rowCY=rowY+ROW_H/2;
      ctx.fillStyle=i%2===0?'rgba(255,255,255,0.018)':'rgba(0,0,0,0)'; ctx.fillRect(PAD-8,rowY,W-PAD*2+16,ROW_H);
      if(rk<=3){ ctx.fillStyle=RANK_STROKE[ri]; ctx.fillRect(PAD-8,rowY+10,3,ROW_H-20); }
      var bW=52,bH=27,bX=PAD,bY=rowCY-13;
      ctx.beginPath(); ctx.roundRect(bX,bY,bW,bH,14);
      ctx.fillStyle=RANK_BG[ri]; ctx.fill(); ctx.strokeStyle=RANK_STROKE[ri]; ctx.lineWidth=1; ctx.stroke();
      ctx.font='700 12px "Segoe UI",Arial,sans-serif'; ctx.fillStyle=RANK_TEXT[ri]; ctx.textAlign='center';
      ctx.fillText(RANK_LABEL[ri],bX+bW/2,rowCY+4);
      if(code){
        ctx.beginPath(); ctx.arc(PAD+72+13,rowCY,14,0,Math.PI*2);
        ctx.fillStyle=RANK_BG[ri]; ctx.fill(); ctx.strokeStyle=RANK_STROKE[ri]; ctx.lineWidth=1; ctx.stroke();
        ctx.font='700 12px "Segoe UI",Arial,sans-serif'; ctx.fillStyle=RANK_TEXT[ri]; ctx.textAlign='center';
        ctx.fillText(code,PAD+85,rowCY+4);
      }
      var nx=PAD+112, maxNW=W-nx-PAD-92;
      ctx.textAlign='left';
      ctx.font='700 14px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='#eef2ff';
      if(rk<=3){ctx.shadowColor=RANK_STROKE[ri]; ctx.shadowBlur=5;}
      ctx.fillText(trunc(name,maxNW,'700 14px "Segoe UI",Arial,sans-serif'),nx,rowCY-4);
      ctx.shadowBlur=0;
      ctx.font='400 10px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(140,160,200,0.55)';
      ctx.fillText(trunc(team,maxNW,'400 10px "Segoe UI",Arial'),nx,rowCY+13);
      var grade=m.grade||'';
      if(grade){
        ctx.font='700 11px "Segoe UI",Arial,sans-serif';
        var gw=Math.max(ctx.measureText(grade).width+16,32), gX=W-PAD-48;
        ctx.beginPath(); ctx.roundRect(gX-gw/2,rowCY-13,gw,26,13);
        ctx.fillStyle=RANK_BG[ri]; ctx.fill(); ctx.strokeStyle=RANK_STROKE[ri]; ctx.stroke();
        ctx.fillStyle=RANK_TEXT[ri]; ctx.textAlign='center'; ctx.fillText(grade,gX,rowCY+4);
      }
      ctx.font='800 17px "Segoe UI",Arial,sans-serif';
      ctx.fillStyle=rk===1?'#ffd700':(rk===2?'#c0c0c0':(rk===3?'#e8a055':'rgba(185,165,215,0.8)'));
      ctx.textAlign='right'; ctx.fillText((m.point||0)+'',W-PAD,rowCY+2);
      ctx.font='400 9px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(140,120,170,0.45)';
      ctx.fillText('pts',W-PAD,rowCY+14);
      if(i<top.length-1){
        ctx.strokeStyle='rgba(255,255,255,0.055)'; ctx.lineWidth=1;
        ctx.beginPath(); ctx.moveTo(PAD,rowY+ROW_H); ctx.lineTo(W-PAD,rowY+ROW_H); ctx.stroke();
      }
    });

    // ── FOOTER: institution left, app credit right ──
    var fY=HEADER_H+(top.length*ROW_H);
    var fl=ctx.createLinearGradient(0,0,W,0);
    fl.addColorStop(0,'transparent'); fl.addColorStop(0.1,'rgba(240,165,0,0.25)'); fl.addColorStop(0.9,'rgba(240,165,0,0.25)'); fl.addColorStop(1,'transparent');
    ctx.strokeStyle=fl; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(PAD,fY+10); ctx.lineTo(W-PAD,fY+10); ctx.stroke();
    // Institution name — left
    ctx.font='500 11px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(200,190,240,0.7)';
    ctx.textAlign='left';
    if(cfg.institution) ctx.fillText(trunc(cfg.institution,(W-PAD*2)/2-10,'500 11px Arial'),PAD,fY+30);
    // App credit — right
    ctx.font='500 11px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(150,130,190,0.6)';
    ctx.textAlign='right';
    ctx.fillText('Winzera \xb7 Competition Manager',W-PAD,fY+30);

    var dataUrl=canvas.toDataURL('image/png');
    window._lastShareDataUrl=dataUrl;
    window._posterUrls=[dataUrl,null]; // [0]=full result, [1]=public (generated below)
    var enc=encodeURIComponent(item.name);
    showModal('<div style="text-align:center">'
      +'<div class="modal-handle"></div>'
      +'<div style="font-size:1rem;font-weight:800;margin-bottom:4px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z"/><circle cx="12" cy="13" r="4"/></svg> Share Result</div>'
      +'<div style="font-size:.72rem;color:var(--text3);margin-bottom:10px">Choose poster style</div>'
      +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:10px">'
      +'<button id="_pTab1" class="btn btn-primary" style="font-size:.8rem;padding:7px" onclick="_switchPosterTab(1)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M5 4H3v2a4 4 0 0 0 4 4"/><path d="M19 4h2v2a4 4 0 0 1-4 4"/></svg> Full Result</button>'
      +'<button id="_pTab2" class="btn btn-secondary" style="font-size:.8rem;padding:7px;color:var(--text2)" onclick="_switchPosterTab(2)"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4"/><path d="M12 17v4"/><path d="M3 12h4"/><path d="M17 12h4"/><path d="M6 6l2 2"/><path d="M16 16l2 2"/><path d="M6 18l2-2"/><path d="M16 8l2-2"/></svg> Public Podium</button>'
      +'</div>'
      +'<img id="_posterPreview" src="'+dataUrl+'" style="width:100%;border-radius:10px;border:1px solid var(--border);margin-bottom:12px">'
      +'<div style="display:flex;gap:8px">'
      +'<button class="btn btn-primary" style="flex:1" onclick="_downloadResultImg(\''+enc+'\')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg> Download</button>'
      +'<button class="btn btn-success" style="flex:1" onclick="_shareViaAPI(\''+enc+'\')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/></svg> Share</button>'
      +'</div>'
      +'<button class="btn btn-secondary" style="width:100%;margin-top:8px" onclick="closeModal()">Close</button>'
      +'</div>');
    // Pre-generate public poster
    window._activePosterId=1;
    _genPublicPoster(item,top,cfg,resultLabel,logoImg,function(pubUrl){
      window._lastShareDataUrl2=pubUrl;
      window._posterUrls[1]=pubUrl; // store for tab switching
    });
  }
  function trunc(t,mw,f){var tc=document.createElement('canvas').getContext('2d');tc.font=f;if(tc.measureText(t).width<=mw)return t;while(t.length>1&&tc.measureText(t+'…').width>mw)t=t.slice(0,-1);return t+'…';}
  if(cfg.logo){
    var li=new Image(); li.onload=function(){doDrawPoster(li);}; li.onerror=function(){doDrawPoster(null);}; li.src=cfg.logo;
  } else { doDrawPoster(null); }
}


// Switch between full result and public podium poster tabs
window._activePosterId = 1;
// _posterUrls[0]=full result, _posterUrls[1]=public podium
window._posterUrls = [null, null];
function _switchPosterTab(n) {
  window._activePosterId = n;
  var url = window._posterUrls[n - 1];
  if (url) {
    var p = document.getElementById('_posterPreview');
    if (p) p.src = url;
    // Update _lastShareDataUrl to the currently active poster for share/download
    window._lastShareDataUrl = url;
  } else if (n === 2) {
    toast('Still generating...','error');
  }
  var t1 = document.getElementById('_pTab1'), t2 = document.getElementById('_pTab2');
  if (t1) t1.className = 'btn ' + (n === 1 ? 'btn-primary' : 'btn-secondary');
  if (t2) t2.className = 'btn ' + (n === 2 ? 'btn-primary' : 'btn-secondary');
  if (t2 && n !== 2) t2.style.color = 'var(--text2)';
  if (t2 && n === 2) t2.style.color = '';
}

// Clean public podium poster - 1st/2nd/3rd only, no marks/grades
function _genPublicPoster(item, top, cfg, resultLabel, logoImg, cb) {
  var PALETTES = [
    // 0 Warm Sand — diagonal lines
    { bg: '#faf6ee', bg2: '#f0e8d0', accent: '#8b3a0f', sub: '#c47a35', text: '#2a1a08', muted: '#9a7a5a', dot: 'rgba(160,100,30,0.10)', bar: '#c47a35', rowBg: 'rgba(196,122,53,0.08)', tex:'diag' },
    // 1 Forest Mint — hex grid
    { bg: '#f0f9f5', bg2: '#ddf0e8', accent: '#0a5c3a', sub: '#1a9060', text: '#062318', muted: '#4a8060', dot: 'rgba(20,120,70,0.09)', bar: '#1a9060', rowBg: 'rgba(26,144,96,0.08)', tex:'hex' },
    // 2 Soft Lavender — dot scatter
    { bg: '#f5f0fc', bg2: '#e8dff8', accent: '#4a1a8a', sub: '#7a40cc', text: '#1e0840', muted: '#8060aa', dot: 'rgba(100,40,180,0.09)', bar: '#7a40cc', rowBg: 'rgba(122,64,204,0.08)', tex:'dots' },
    // 3 Blush Rose — crosshatch
    { bg: '#fdf0f3', bg2: '#f8dce4', accent: '#8a1a38', sub: '#cc3060', text: '#380818', muted: '#a06070', dot: 'rgba(180,40,80,0.09)', bar: '#cc3060', rowBg: 'rgba(204,48,96,0.08)', tex:'cross' },
    // 4 Sky Blue — wave lines
    { bg: '#f0f4fa', bg2: '#dce6f8', accent: '#1a3870', sub: '#2a5aac', text: '#0a1830', muted: '#506090', dot: 'rgba(40,80,160,0.09)', bar: '#2a5aac', rowBg: 'rgba(42,90,172,0.08)', tex:'wave' },
    // 5 Golden Ivory — circles
    { bg: '#fffbf0', bg2: '#fdf0c8', accent: '#7a5000', sub: '#c89020', text: '#3a2800', muted: '#907840', dot: 'rgba(180,130,0,0.09)', bar: '#c89020', rowBg: 'rgba(200,144,32,0.07)', tex:'rings' },
    // 6 Peach Coral — dashes
    { bg: '#fff4f0', bg2: '#fde4d8', accent: '#8a2c10', sub: '#e05030', text: '#3a1008', muted: '#a07060', dot: 'rgba(200,80,40,0.09)', bar: '#e05030', rowBg: 'rgba(224,80,48,0.07)', tex:'dash' },
    // 7 Slate Teal — squares
    { bg: '#f0fafa', bg2: '#d8f0f0', accent: '#0a4848', sub: '#1a8080', text: '#041818', muted: '#406868', dot: 'rgba(20,120,120,0.09)', bar: '#1a8080', rowBg: 'rgba(26,128,128,0.07)', tex:'squares' },
    // 8 Warm Mauve — zigzag
    { bg: '#faf0f8', bg2: '#f0d8f0', accent: '#580860', sub: '#a030b0', text: '#280430', muted: '#886090', dot: 'rgba(140,30,160,0.09)', bar: '#a030b0', rowBg: 'rgba(160,48,176,0.07)', tex:'zig' },
    // 9 Lime Fresh — dots & rings
    { bg: '#f4faf0', bg2: '#ddf0d0', accent: '#205010', sub: '#409020', text: '#0c2008', muted: '#507040', dot: 'rgba(50,130,10,0.09)', bar: '#409020', rowBg: 'rgba(64,144,32,0.07)', tex:'plus' },
  ];
  var pal = PALETTES[(item.id || 0) % PALETTES.length];
  var top3 = top.filter(function(m) { return m._rank <= 3; }).slice(0, 3);
  if (!top3.length) { cb(null); return; }

  var DPR = 2, W = 640, PAD = 32;
  var LOGO_R = 40;
  var H_HEADER = LOGO_R * 2 + 112;
  var H_PODIUM = top3.length * 82 + 20;
  var H_FOOTER = 54;
  var H = H_HEADER + H_PODIUM + H_FOOTER;

  var canvas = document.createElement('canvas');
  canvas.width = W * DPR; canvas.height = H * DPR;
  var ctx = canvas.getContext('2d'); ctx.scale(DPR, DPR);

  // Background gradient
  var bgGrad = ctx.createLinearGradient(0, 0, 0, H);
  bgGrad.addColorStop(0, pal.bg); bgGrad.addColorStop(1, pal.bg2);
  ctx.fillStyle = bgGrad; ctx.fillRect(0, 0, W, H);

  // ── Per-palette texture ──
  ctx.save(); ctx.globalAlpha = 0.08;
  var dotCol = pal.dot;
  if (pal.tex === 'dots') {
    for (var dy = 0; dy < H; dy += 26) for (var dx = 0; dx < W; dx += 26) {
      ctx.beginPath(); ctx.arc(dx, dy, 1.4, 0, Math.PI * 2);
      ctx.fillStyle = dotCol; ctx.fill();
    }
  } else if (pal.tex === 'diag') {
    ctx.strokeStyle = dotCol; ctx.lineWidth = 0.8;
    for (var d = -W; d < H + W; d += 20) { ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d + W, W); ctx.stroke(); }
  } else if (pal.tex === 'hex') {
    ctx.strokeStyle = dotCol; ctx.lineWidth = 0.7;
    for (var row = 0; row < Math.ceil(H / 18) + 1; row++) for (var col = 0; col < Math.ceil(W / 30) + 1; col++) {
      var ox = (row % 2) * 15, cx2 = col * 30 + ox, cy2 = row * 18;
      ctx.beginPath(); for (var a = 0; a < 6; a++) { var ang = a * Math.PI / 3; ctx.lineTo(cx2 + 9 * Math.cos(ang), cy2 + 9 * Math.sin(ang)); } ctx.closePath(); ctx.stroke();
    }
  } else if (pal.tex === 'cross') {
    ctx.strokeStyle = dotCol; ctx.lineWidth = 0.7;
    for (var dy = 14; dy < H; dy += 22) for (var dx = 14; dx < W; dx += 22) {
      ctx.beginPath(); ctx.moveTo(dx - 5, dy); ctx.lineTo(dx + 5, dy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(dx, dy - 5); ctx.lineTo(dx, dy + 5); ctx.stroke();
    }
  } else if (pal.tex === 'wave') {
    ctx.strokeStyle = dotCol; ctx.lineWidth = 0.9;
    for (var wy = 16; wy < H; wy += 20) { ctx.beginPath(); for (var wx = 0; wx < W; wx += 2) { ctx.lineTo(wx, wy + 5 * Math.sin(wx / 16)); } ctx.stroke(); }
  } else if (pal.tex === 'rings') {
    ctx.strokeStyle = dotCol; ctx.lineWidth = 0.7;
    for (var dy = 20; dy < H; dy += 30) for (var dx = 20; dx < W; dx += 30) { ctx.beginPath(); ctx.arc(dx, dy, 7, 0, Math.PI * 2); ctx.stroke(); }
  } else if (pal.tex === 'dash') {
    ctx.strokeStyle = dotCol; ctx.lineWidth = 0.9;
    for (var dy = 14; dy < H; dy += 20) for (var dx = 8; dx < W; dx += 26) { ctx.beginPath(); ctx.moveTo(dx, dy); ctx.lineTo(dx + 12, dy); ctx.stroke(); }
  } else if (pal.tex === 'squares') {
    ctx.strokeStyle = dotCol; ctx.lineWidth = 0.7;
    for (var dy = 12; dy < H; dy += 24) for (var dx = 12; dx < W; dx += 24) { ctx.strokeRect(dx - 4, dy - 4, 8, 8); }
  } else if (pal.tex === 'zig') {
    ctx.strokeStyle = dotCol; ctx.lineWidth = 0.9;
    for (var wy = 16; wy < H; wy += 22) { ctx.beginPath(); for (var wx = 0; wx < W; wx += 12) { ctx.lineTo(wx, wy + (Math.floor(wx / 12) % 2 === 0 ? 6 : -6)); } ctx.stroke(); }
  } else if (pal.tex === 'plus') {
    ctx.fillStyle = dotCol;
    for (var dy = 16; dy < H; dy += 26) for (var dx = 16; dx < W; dx += 26) { ctx.beginPath(); ctx.arc(dx, dy, 1.4, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = dotCol; ctx.lineWidth = 0.7;
    for (var dy = 29; dy < H; dy += 26) for (var dx = 29; dx < W; dx += 26) { ctx.strokeRect(dx - 4, dy - 4, 8, 8); }
  }
  ctx.restore();

  // Decorative blob top-right
  ctx.save(); ctx.globalAlpha = 0.08;
  ctx.beginPath(); ctx.arc(W + 55, -55, 250, 0, Math.PI * 2);
  ctx.fillStyle = pal.sub; ctx.fill(); ctx.restore();

  // Decorative blob bottom-left
  ctx.save(); ctx.globalAlpha = 0.07;
  ctx.beginPath(); ctx.arc(-55, H + 55, 210, 0, Math.PI * 2);
  ctx.fillStyle = pal.accent; ctx.fill(); ctx.restore();

  // Top bar
  var tb = ctx.createLinearGradient(0, 0, W, 0);
  tb.addColorStop(0, 'transparent'); tb.addColorStop(0.15, pal.bar);
  tb.addColorStop(0.85, pal.bar); tb.addColorStop(1, 'transparent');
  ctx.fillStyle = tb; ctx.globalAlpha = 0.8;
  ctx.fillRect(0, 0, W, 5); ctx.globalAlpha = 1;

  // Bottom bar
  ctx.fillStyle = tb; ctx.globalAlpha = 0.5;
  ctx.fillRect(0, H - 4, W, 4); ctx.globalAlpha = 1;

  // Result count badge (top right)
  ctx.textAlign = 'right'; ctx.textBaseline = 'top';
  ctx.font = '600 10px "Segoe UI",Arial,sans-serif';
  ctx.fillStyle = pal.sub; ctx.globalAlpha = 0.75;
  ctx.fillText(resultLabel, W - PAD, 12); ctx.globalAlpha = 1;

  // Logo
  var logoTopY = 16, logoCX = W / 2, logoCY = logoTopY + LOGO_R;
  if (logoImg) {
    ctx.save();
    ctx.shadowColor = pal.accent; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.arc(logoCX, logoCY, LOGO_R + 2.5, 0, Math.PI * 2);
    ctx.strokeStyle = pal.sub; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(logoCX, logoCY, LOGO_R, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(logoImg, logoCX - LOGO_R, logoTopY, LOGO_R * 2, LOGO_R * 2);
    ctx.restore();
  } else {
    ctx.font = '62px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M5 4H3v2a4 4 0 0 0 4 4"/><path d="M19 4h2v2a4 4 0 0 1-4 4"/></svg>', logoCX, logoCY + 2);
    ctx.textBaseline = 'alphabetic';
  }

  // Fest name
  var iy = logoTopY + LOGO_R * 2 + 14;
  ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  ctx.font = '700 17px "Segoe UI",Arial,sans-serif';
  ctx.fillStyle = pal.accent;
  ctx.fillText(cfg.festName || 'Winzera', W / 2, iy, W - PAD * 4); iy += 22;
  if (cfg.year) {
    ctx.font = '400 11px "Segoe UI",Arial,sans-serif'; ctx.fillStyle = pal.muted;
    ctx.fillText(cfg.year + (cfg.venue ? ' · ' + cfg.venue : ''), W / 2, iy, W - PAD * 4); iy += 16;
  }

  // Thin separator
  var sl = ctx.createLinearGradient(0, 0, W, 0);
  sl.addColorStop(0, 'transparent'); sl.addColorStop(0.15, pal.bar + '60');
  sl.addColorStop(0.85, pal.bar + '60'); sl.addColorStop(1, 'transparent');
  ctx.strokeStyle = sl; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PAD * 2, iy + 4); ctx.lineTo(W - PAD * 2, iy + 4); ctx.stroke();
  iy += 14;

  // Section + item name
  ctx.font = '500 11px "Segoe UI",Arial,sans-serif'; ctx.fillStyle = pal.muted;
  ctx.fillText((item.section || '').toUpperCase(), W / 2, iy, W - PAD * 3); iy += 18;
  ctx.font = '800 21px "Segoe UI",Arial,sans-serif'; ctx.fillStyle = pal.accent;
  ctx.shadowColor = pal.accent + '30'; ctx.shadowBlur = 5;
  var iName = item.name || '', maxItemW = W - PAD * 4;
  if (ctx.measureText(iName).width <= maxItemW) {
    ctx.fillText(iName, W / 2, iy, maxItemW);
  } else {
    var wds = iName.split(' '), l1 = '', l2 = '';
    for (var wi = 0; wi < wds.length; wi++) {
      var t2 = (l1 ? l1 + ' ' : '') + wds[wi];
      if (ctx.measureText(t2).width > maxItemW && l1) { l2 = wds.slice(wi).join(' '); break; }
      l1 = t2;
    }
    ctx.font = '800 18px "Segoe UI",Arial,sans-serif';
    ctx.fillText(l1, W / 2, iy); if (l2) ctx.fillText(l2, W / 2, iy + 22);
  }
  ctx.shadowBlur = 0; ctx.textBaseline = 'alphabetic';

  // Podium rows
  var MEDALS = ['<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg>', '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg>', '<svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="6"/><path d="M12 12l1.5 3-1.5 1-1.5-1Z"/><path d="M8.5 9 6 3"/><path d="M15.5 9 18 3"/></svg>'];
  var RANK_ACCENT = ['#c47a10', '#707880', '#b06020'];
  var rowY = H_HEADER + 12;

  // Helper: draw circular image on canvas
  function drawCircleImg(ctx, img, cx, cy, r){
    ctx.save();
    ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.clip();
    ctx.drawImage(img, cx-r, cy-r, r*2, r*2);
    ctx.restore();
  }

  // Draw a row (may be async due to photo loading); collect promises
  var rowPromises = top3.map(function(m, i) {
    return new Promise(function(resolve) {
      var name = '', team = '', photoSrc = null;
      if (item.type === 'group') {
        try {
          var grps = DB.groups();
          var gFound = grps.find(function(g) { return g.groupChestNo === m.chestNo && g.itemId === item.id; });
          if (gFound) { name = gFound.name; team = teamOf(gFound.team); }
          else { name = 'Group #' + (m.chestNo || ''); }
        } catch(e) { name = '#' + (m.chestNo || ''); }
      } else {
        try {
          var ps = DB.participants();
          var pFound = ps.find(function(px) { return px.chestNo === m.chestNo; });
          if (pFound) { name = pFound.name; team = teamOf(pFound.team); photoSrc = pFound.photo||null; }
          else { name = '#' + m.chestNo; }
        } catch(e) { name = '#' + (m.chestNo || ''); }
      }

      var ry = rowY + i * 82;
      var rowAcc = RANK_ACCENT[i] || '#888888';
      var PHOTO_R = 24;
      var photoCX = PAD + 20 + PHOTO_R; // centre of photo circle

      function drawRow(photoImg) {
        // Row background
        ctx.save(); ctx.globalAlpha = 0.09;
        ctx.fillStyle = rowAcc;
        roundRectPath(ctx, PAD, ry, W - PAD * 2, 72, 12);
        ctx.fill(); ctx.restore();

        // Left accent bar
        ctx.save(); ctx.globalAlpha = 0.85;
        ctx.fillStyle = rowAcc;
        roundRectPath(ctx, PAD, ry + 10, 4, 52, 2);
        ctx.fill(); ctx.restore();

        // Photo or emoji medal
        if(photoImg && item.type !== 'group') {
          // Ring around photo
          ctx.save(); ctx.strokeStyle = rowAcc; ctx.lineWidth = 2; ctx.globalAlpha = 0.85;
          ctx.beginPath(); ctx.arc(photoCX, ry+36, PHOTO_R+2, 0, Math.PI*2); ctx.stroke(); ctx.restore();
          drawCircleImg(ctx, photoImg, photoCX, ry+36, PHOTO_R);
          // Medal badge bottom-right of photo
          ctx.font = '14px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(MEDALS[i]||'', photoCX+PHOTO_R-4, ry+36+PHOTO_R-4);
        } else if(item.type === 'group') {
          // Group icon
          ctx.font = '28px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(MEDALS[i] || '', photoCX, ry + 36);
        } else {
          // Initials circle avatar
          var col = _AVATAR_COLORS[(m.chestNo||0) % _AVATAR_COLORS.length];
          ctx.save(); ctx.beginPath(); ctx.arc(photoCX, ry+36, PHOTO_R, 0, Math.PI*2);
          ctx.fillStyle = col; ctx.fill(); ctx.restore();
          var initials = _getInitials(name);
          ctx.font = 'bold 15px "Segoe UI",Arial,sans-serif'; ctx.fillStyle = '#fff';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(initials, photoCX, ry+36);
          // Medal badge
          ctx.font = '14px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(MEDALS[i]||'', photoCX+PHOTO_R-4, ry+36+PHOTO_R-4);
        }

        var textX = photoCX + PHOTO_R + 14;
        // Name
        ctx.font = '700 15px "Segoe UI",Arial,sans-serif';
        ctx.fillStyle = pal.text; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText(name, textX, ry + 14, W - textX - PAD - 8);

        // Team
        ctx.font = '400 11px "Segoe UI",Arial,sans-serif';
        ctx.fillStyle = pal.muted;
        ctx.fillText(team, textX, ry + 36, W - textX - PAD - 8);

        resolve();
      }

      if(photoSrc && item.type !== 'group') {
        var img = new Image();
        img.onload = function(){ drawRow(img); };
        img.onerror = function(){ drawRow(null); };
        img.src = photoSrc;
      } else {
        drawRow(null);
      }
    });
  });

  Promise.all(rowPromises).then(function() {
  // Footer
  var fY = H_HEADER + H_PODIUM + 8;
  var fl = ctx.createLinearGradient(0, 0, W, 0);
  fl.addColorStop(0, 'transparent'); fl.addColorStop(0.15, pal.bar + '50');
  fl.addColorStop(0.85, pal.bar + '50'); fl.addColorStop(1, 'transparent');
  ctx.strokeStyle = fl; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PAD, fY); ctx.lineTo(W - PAD, fY); ctx.stroke();
  ctx.font = '500 11px "Segoe UI",Arial,sans-serif';
  ctx.fillStyle = pal.muted; ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  if (cfg.institution) ctx.fillText(cfg.institution, PAD, fY + 10, (W - PAD * 2) / 2 - 10);
  ctx.textAlign = 'right';
  ctx.fillText('Winzera · Competition Manager', W - PAD, fY + 10);

  cb(canvas.toDataURL('image/png'));
  }); // end Promise.all
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

function _downloadResultImg(encodedName){
  var a=document.createElement('a');
  a.href=window._lastShareDataUrl;
  a.download='result_'+decodeURIComponent(encodedName).replace(/[^a-z0-9]/gi,'_')+'.png';
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  toast('Downloaded!');
}

function _shareViaAPI(encodedName){
  var name=decodeURIComponent(encodedName||'result');
  var fname=name.replace(/[^a-z0-9]/gi,'_')+'.png';
  var dataUrl=window._lastShareDataUrl;
  if(!dataUrl){ toast('No image to share','error'); return; }
  // Convert dataURL to blob then File
  fetch(dataUrl).then(function(r){return r.blob();}).then(function(blob){
    var file=new File([blob],fname,{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      navigator.share({files:[file],title:name}).catch(function(e){if(e.name!=='AbortError')toast('Share cancelled or failed','error');});
    } else if(navigator.share){
      // File share not supported — try URL share
      navigator.share({title:name,text:'Check out the result!'}).catch(function(e){if(e.name!=='AbortError')toast('Share cancelled','error');});
    } else {
      // Fallback: auto-download
      var a=document.createElement('a'); a.href=dataUrl; a.download=fname;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      toast('Share not supported — downloaded instead');
    }
  }).catch(function(){
    // fetch on dataURL failed (rare) — direct download fallback
    var a=document.createElement('a'); a.href=dataUrl; a.download=fname;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    toast('Downloaded!');
  });
}

// =============================================
// SHARE TEAM POINTS AS IMAGE
// =============================================
function shareTeamPointsImage(){
  var cfg=DB.config(), tp=calcTeamPoints();
  var sorted=Object.entries(tp).sort(function(a,b){return b[1].total-a[1].total;}).slice(0,8);
  if(!sorted.length||sorted[0][1].total===0) return toast('No declared results yet','error');
  var declared=DB.items().filter(function(i){return i.declared;}).length;
  function doDrawTeam(logoImg){
    var DPR=2, W=640, PAD=28;
    var LOGO_R=38;
    var FEST_H=LOGO_R*2+96;
    var TITLE_H=68; // "Team Standings" + declared count
    var SEP_H=32;
    var ROW_H=62, FOOTER_H=50;
    var HEADER_H=FEST_H+TITLE_H+SEP_H;
    var H=HEADER_H+(sorted.length*ROW_H)+FOOTER_H;
    var canvas=document.createElement('canvas');
    canvas.width=W*DPR; canvas.height=H*DPR;
    var ctx=canvas.getContext('2d'); ctx.scale(DPR,DPR);
    function trunc(t,mw,f){var tc=document.createElement('canvas').getContext('2d');tc.font=f;if(tc.measureText(t).width<=mw)return t;while(t.length>1&&tc.measureText(t+'\u2026').width>mw)t=t.slice(0,-1);return t+'\u2026';}

    // ── BACKGROUND: random palette (seeded by declared count) ──
    var TPAL=[
      {bg1:'#0a1628',bg2:'#0d1f3c',bg3:'#091420',dot:'#8080ff',glow:'rgba(255,180,20,0.13)',bar1:'#f0a500',bar2:'#ffcc00'},
      {bg1:'#071a16',bg2:'#0b2420',bg3:'#051310',dot:'#40e0b0',glow:'rgba(40,220,140,0.12)',bar1:'#00c896',bar2:'#00e8b0'},
      {bg1:'#120820',bg2:'#1a0d35',bg3:'#0d0618',dot:'#c080ff',glow:'rgba(160,80,255,0.14)',bar1:'#a050f0',bar2:'#c880ff'},
      {bg1:'#1a0810',bg2:'#2a0d18',bg3:'#120508',dot:'#ff8080',glow:'rgba(255,60,100,0.13)',bar1:'#e02060',bar2:'#ff4080'},
      {bg1:'#081828',bg2:'#0c2035',bg3:'#061018',dot:'#60c8ff',glow:'rgba(40,160,255,0.13)',bar1:'#0090e0',bar2:'#40c0ff'},
    ];
    var tpal=TPAL[declared%TPAL.length]||TPAL[1];
    var bg=ctx.createLinearGradient(0,0,W,H);
    bg.addColorStop(0,tpal.bg1); bg.addColorStop(0.5,tpal.bg2); bg.addColorStop(1,tpal.bg3);
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);
    ctx.save(); ctx.globalAlpha=0.035; ctx.fillStyle=tpal.dot;
    for(var dy=10;dy<H;dy+=22) for(var dx=10;dx<W;dx+=22){ctx.beginPath();ctx.arc(dx,dy,1,0,Math.PI*2);ctx.fill();}
    ctx.restore();
    var gl=ctx.createRadialGradient(W/2,0,0,W/2,0,340);
    gl.addColorStop(0,tpal.glow); gl.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=gl; ctx.fillRect(0,0,W,H);
    var festBand=ctx.createLinearGradient(0,0,0,FEST_H);
    festBand.addColorStop(0,'rgba(255,200,40,0.06)'); festBand.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=festBand; ctx.fillRect(0,0,W,FEST_H);
    var tb=ctx.createLinearGradient(0,0,W,0);
    tb.addColorStop(0,'transparent'); tb.addColorStop(0.2,tpal.bar1); tb.addColorStop(0.8,tpal.bar2); tb.addColorStop(1,'transparent');
    ctx.fillStyle=tb; ctx.fillRect(0,0,W,5);
    var bb=ctx.createLinearGradient(0,0,W,0);
    bb.addColorStop(0,'transparent'); bb.addColorStop(0.2,tpal.bar1); bb.addColorStop(0.8,tpal.bar2); bb.addColorStop(1,'transparent');
    ctx.fillStyle=bb; ctx.fillRect(0,H-5,W,5);
    ctx.strokeStyle='rgba(240,180,0,0.2)'; ctx.lineWidth=1; ctx.strokeRect(10,10,W-20,H-20);

    // ── LOGO (top-centre) ──
    var logoTopY=18, logoCX=W/2, logoCY=logoTopY+LOGO_R;
    if(logoImg){
      ctx.save(); ctx.shadowColor='rgba(255,180,0,0.35)'; ctx.shadowBlur=18;
      ctx.beginPath(); ctx.arc(logoCX,logoCY,LOGO_R+3,0,Math.PI*2);
      ctx.strokeStyle='rgba(240,165,0,0.9)'; ctx.lineWidth=3; ctx.stroke(); ctx.restore();
      ctx.save();
      ctx.beginPath(); ctx.arc(logoCX,logoCY,LOGO_R,0,Math.PI*2); ctx.clip();
      ctx.drawImage(logoImg,logoCX-LOGO_R,logoTopY,LOGO_R*2,LOGO_R*2); ctx.restore();
    } else {
      ctx.font='62px serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText('\uD83C\uDFC6',logoCX,logoCY+4); ctx.textBaseline='alphabetic';
    }

    // ── FESTIVAL INFO (centred) ──
    var iy=logoTopY+LOGO_R*2+16;
    ctx.textAlign='center'; ctx.textBaseline='top';
    ctx.font='700 18px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='#ffd700';
    ctx.shadowColor='rgba(255,200,0,0.3)'; ctx.shadowBlur=8;
    ctx.fillText(cfg.festName||'Winzera',W/2,iy,W-PAD*4); iy+=24; ctx.shadowBlur=0;
    if(cfg.year){
      ctx.font='500 12px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(220,200,255,0.85)';
      ctx.fillText(cfg.year,W/2,iy,W-PAD*4); iy+=18;
    }
    if(cfg.venue||cfg.date){
      ctx.font='400 11px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(180,160,220,0.65)';
      ctx.fillText((cfg.venue||'')+(cfg.venue&&cfg.date?', ':'')+(cfg.date||''),W/2,iy,W-PAD*3); iy+=16;
    }
    ctx.textBaseline='alphabetic';

    // ── TITLE ZONE ──
    var titleZoneY=FEST_H;
    var sl=ctx.createLinearGradient(0,0,W,0);
    sl.addColorStop(0,'transparent'); sl.addColorStop(0.2,'rgba(255,200,0,0.25)'); sl.addColorStop(0.8,'rgba(255,200,0,0.25)'); sl.addColorStop(1,'transparent');
    ctx.strokeStyle=sl; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(PAD*2,titleZoneY); ctx.lineTo(W-PAD*2,titleZoneY); ctx.stroke();
    ctx.textAlign='center'; ctx.textBaseline='top';
    ctx.font='800 24px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='#ffffff';
    ctx.shadowColor='rgba(200,180,255,0.4)'; ctx.shadowBlur=14;
    ctx.fillText('Team Standings',W/2,titleZoneY+10);
    ctx.shadowBlur=0;
    ctx.font='400 11px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(180,200,255,0.55)';
    var _totalI=DB.items().length;
    var _teamSubLabel=(declared>=_totalI&&_totalI>0)?'Final Result':(declared+'/'+_totalI+' Results');
    ctx.fillText(_teamSubLabel,W/2,titleZoneY+40);
    ctx.textBaseline='alphabetic';

    // ── COL HEADERS ──
    var divY=HEADER_H-SEP_H+6;
    var hdl=ctx.createLinearGradient(0,0,W,0);
    hdl.addColorStop(0,'transparent'); hdl.addColorStop(0.1,'rgba(240,165,0,0.3)'); hdl.addColorStop(0.9,'rgba(240,165,0,0.3)'); hdl.addColorStop(1,'transparent');
    ctx.strokeStyle=hdl; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(PAD,divY); ctx.lineTo(W-PAD,divY); ctx.stroke();
    ctx.save(); ctx.fillStyle='#f0a500'; ctx.translate(W/2,divY); ctx.rotate(Math.PI/4); ctx.fillRect(-4,-4,8,8); ctx.restore();
    ctx.font='600 9px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(140,160,200,0.55)';
    ctx.textAlign='left'; ctx.fillText('POS',PAD,HEADER_H-10); ctx.fillText('TEAM',PAD+60,HEADER_H-10);
    ctx.textAlign='right'; ctx.fillText('PTS',W-PAD,HEADER_H-10);

    var RC=['#ffd700','#c0c0c0','#cd7f32'];
    sorted.forEach(function(entry,i){
      var teamName=entry[0], pts=entry[1];
      var rowY=HEADER_H+(i*ROW_H), rowCY=rowY+ROW_H/2;
      var isTop3=i<3;
      ctx.fillStyle=i%2===0?'rgba(255,255,255,0.018)':'rgba(0,0,0,0)'; ctx.fillRect(PAD-8,rowY,W-PAD*2+16,ROW_H);
      if(isTop3){ctx.fillStyle=RC[i]; ctx.fillRect(PAD-8,rowY+10,3,ROW_H-20);}
      var bW=50,bH=27,bX=PAD,bY=rowCY-13;
      ctx.beginPath(); ctx.roundRect(bX,bY,bW,bH,14);
      ctx.fillStyle=isTop3?'rgba(255,255,255,0.1)':'rgba(255,255,255,0.04)'; ctx.fill();
      ctx.strokeStyle=isTop3?RC[i]:'rgba(180,160,220,0.15)'; ctx.lineWidth=1; ctx.stroke();
      ctx.font='700 12px "Segoe UI",Arial,sans-serif'; ctx.fillStyle=isTop3?RC[i]:'rgba(185,165,215,0.65)'; ctx.textAlign='center';
      ctx.fillText(['1st','2nd','3rd'][i]||(i+1)+'th',bX+bW/2,rowCY+4);
      ctx.textAlign='left'; ctx.font='700 15px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='#eef2ff';
      if(isTop3){ctx.shadowColor=RC[i]; ctx.shadowBlur=5;}
      ctx.fillText(trunc(teamName,W-PAD-60-70,'700 15px "Segoe UI",Arial'),PAD+60,rowCY+5);
      ctx.shadowBlur=0;
      ctx.font='800 18px "Segoe UI",Arial,sans-serif'; ctx.fillStyle=isTop3?RC[i]:'rgba(185,165,215,0.8)';
      ctx.textAlign='right'; ctx.fillText(pts.total,W-PAD,rowCY+6);
      if(i<sorted.length-1){ctx.strokeStyle='rgba(255,255,255,0.055)'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(PAD,rowY+ROW_H); ctx.lineTo(W-PAD,rowY+ROW_H); ctx.stroke();}
    });

    var fY=HEADER_H+(sorted.length*ROW_H);
    var fl=ctx.createLinearGradient(0,0,W,0);
    fl.addColorStop(0,'transparent'); fl.addColorStop(0.1,'rgba(240,165,0,0.25)'); fl.addColorStop(0.9,'rgba(240,165,0,0.25)'); fl.addColorStop(1,'transparent');
    ctx.strokeStyle=fl; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(PAD,fY+10); ctx.lineTo(W-PAD,fY+10); ctx.stroke();
    ctx.font='500 11px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(200,190,240,0.7)';
    ctx.textAlign='left';
    if(cfg.institution) ctx.fillText(trunc(cfg.institution,(W-PAD*2)/2-10,'500 11px Arial'),PAD,fY+30);
    ctx.font='500 11px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(150,130,190,0.6)';
    ctx.textAlign='right'; ctx.fillText('Winzera \xb7 Competition Manager',W-PAD,fY+30);
    var dataUrl=canvas.toDataURL('image/png');
    window._lastShareDataUrl=dataUrl;
    showModal('<div style="text-align:center">'
      +'<div class="modal-handle"></div>'
      +'<div style="font-size:1rem;font-weight:800;margin-bottom:12px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z"/><circle cx="12" cy="13" r="4"/></svg> Share Team Standings</div>'
      +'<img src="'+dataUrl+'" style="width:100%;border-radius:10px;border:1px solid var(--border);margin-bottom:14px">'
      +'<div style="display:flex;gap:8px">'
      +'<button class="btn btn-primary" style="flex:1" onclick="_downloadResultImg(\'Team_Standings\')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg> Download</button>'
      +'<button class="btn btn-success" style="flex:1" onclick="_shareViaAPI(\'Team_Standings\')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/></svg> Share</button>'
      +'</div>'
      +'<button class="btn btn-secondary" style="width:100%;margin-top:8px" onclick="closeModal()">Close</button>'
      +'</div>');
  }
  if(cfg.logo){var li=new Image();li.onload=function(){doDrawTeam(li);};li.onerror=function(){doDrawTeam(null);};li.src=cfg.logo;}
  else{doDrawTeam(null);}
}

function shareIndvChampionPoster(section, tab){
  var participants=DB.participants(), marks=DB.marks(), items=DB.items(), cfg=DB.config();
  var declaredItems=items.filter(function(i){return i.declared;});
  var filtered=section==='All'?participants:participants.filter(function(p){return p.section===section;});
  var indvPoints=filtered.map(function(p){return Object.assign({p:p},calcIndvPoints(p,declaredItems,marks,cfg));}).filter(function(x){return x.total>0||x.r1>0;});
  var ptKey=tab==='stage'?'stage':tab==='offstage'?'offStage':'total';
  var sorted=indvPoints.filter(function(x){return x[ptKey]>0;}).sort(function(a,b){return b[ptKey]-a[ptKey];});
  if(!sorted.length) return toast('No champion data yet','error');
  var champion=sorted[0];
  var tabLabel=tab==='stage'?'On-Stage Champion':tab==='offstage'?'Off-Stage Champion':'Individual Champion';

  function doDrawChamp(logoImg){
    var DPR=2, W=640, H=520, PAD=28;
    var canvas=document.createElement('canvas');
    canvas.width=W*DPR; canvas.height=H*DPR;
    var ctx=canvas.getContext('2d'); ctx.scale(DPR,DPR);
    function trunc(t,mw,f){var tc=document.createElement('canvas').getContext('2d');tc.font=f;if(tc.measureText(t).width<=mw)return t;while(t.length>1&&tc.measureText(t+'\u2026').width>mw)t=t.slice(0,-1);return t+'\u2026';}

    // ── BACKGROUND: palette seeded by tab (stage/offstage/total) ──
    var CPAL=[
      {bg1:'#120820',bg2:'#1a0d35',bg3:'#0d0618',dot:'#c080ff',glow:'rgba(160,80,255,0.14)',bar1:'#a050f0',bar2:'#c880ff'},
      {bg1:'#071a16',bg2:'#0b2420',bg3:'#051310',dot:'#40e0b0',glow:'rgba(40,220,140,0.12)',bar1:'#00c896',bar2:'#00e8b0'},
      {bg1:'#0a1628',bg2:'#0d1f3c',bg3:'#091420',dot:'#8080ff',glow:'rgba(255,180,20,0.13)',bar1:'#f0a500',bar2:'#ffcc00'},
    ];
    var cpalIdx=tab==='stage'?0:tab==='offstage'?1:2;
    var cpal=CPAL[cpalIdx];
    var bg=ctx.createLinearGradient(0,0,W,H);
    bg.addColorStop(0,cpal.bg1); bg.addColorStop(0.5,cpal.bg2); bg.addColorStop(1,cpal.bg3);
    ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);
    ctx.save(); ctx.globalAlpha=0.035; ctx.fillStyle=cpal.dot;
    for(var dy=10;dy<H;dy+=22) for(var dx=10;dx<W;dx+=22){ctx.beginPath();ctx.arc(dx,dy,1,0,Math.PI*2);ctx.fill();}
    ctx.restore();
    var gl=ctx.createRadialGradient(W/2,0,0,W/2,0,340);
    gl.addColorStop(0,cpal.glow); gl.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=gl; ctx.fillRect(0,0,W,H);
    var gl2=ctx.createRadialGradient(W/2,H/2,0,W/2,H/2,260);
    gl2.addColorStop(0,'rgba(80,40,160,0.08)'); gl2.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=gl2; ctx.fillRect(0,0,W,H);
    var tb=ctx.createLinearGradient(0,0,W,0);
    tb.addColorStop(0,'transparent'); tb.addColorStop(0.2,cpal.bar1); tb.addColorStop(0.8,cpal.bar2); tb.addColorStop(1,'transparent');
    ctx.fillStyle=tb; ctx.fillRect(0,0,W,5);
    var bb=ctx.createLinearGradient(0,0,W,0);
    bb.addColorStop(0,'transparent'); bb.addColorStop(0.2,cpal.bar1); bb.addColorStop(0.8,cpal.bar2); bb.addColorStop(1,'transparent');
    ctx.fillStyle=bb; ctx.fillRect(0,H-5,W,5);
    ctx.strokeStyle='rgba(240,180,0,0.2)'; ctx.lineWidth=1; ctx.strokeRect(10,10,W-20,H-20);

    // ── LOGO (top-centre) ──
    var LOGO_R=38, logoTopY=18, logoCX=W/2, logoCY=logoTopY+LOGO_R;
    if(logoImg){
      ctx.save(); ctx.shadowColor='rgba(255,180,0,0.35)'; ctx.shadowBlur=18;
      ctx.beginPath(); ctx.arc(logoCX,logoCY,LOGO_R+3,0,Math.PI*2);
      ctx.strokeStyle='rgba(240,165,0,0.9)'; ctx.lineWidth=3; ctx.stroke(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(logoCX,logoCY,LOGO_R,0,Math.PI*2); ctx.clip();
      ctx.drawImage(logoImg,logoCX-LOGO_R,logoTopY,LOGO_R*2,LOGO_R*2); ctx.restore();
    } else {
      ctx.font='62px serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText('\uD83C\uDFC6',logoCX,logoCY+4); ctx.textBaseline='alphabetic';
    }

    // ── FESTIVAL INFO (centred) ──
    var iy=logoTopY+LOGO_R*2+16;
    ctx.textAlign='center'; ctx.textBaseline='top';
    ctx.font='700 18px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='#ffd700';
    ctx.shadowColor='rgba(255,200,0,0.3)'; ctx.shadowBlur=8;
    ctx.fillText(cfg.festName||'Winzera',W/2,iy,W-PAD*4); iy+=24; ctx.shadowBlur=0;
    if(cfg.year){
      ctx.font='500 12px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(220,200,255,0.85)';
      ctx.fillText(cfg.year,W/2,iy,W-PAD*4); iy+=18;
    }
    if(cfg.venue||cfg.date){
      ctx.font='400 11px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(180,160,220,0.65)';
      ctx.fillText((cfg.venue||'')+(cfg.venue&&cfg.date?', ':'')+(cfg.date||''),W/2,iy,W-PAD*3);
    }
    ctx.textBaseline='alphabetic';

    // ── DIVIDER ──
    var divY=logoTopY+LOGO_R*2+108;
    var sl=ctx.createLinearGradient(0,0,W,0);
    sl.addColorStop(0,'transparent'); sl.addColorStop(0.2,'rgba(255,200,0,0.3)'); sl.addColorStop(0.8,'rgba(255,200,0,0.3)'); sl.addColorStop(1,'transparent');
    ctx.strokeStyle=sl; ctx.lineWidth=1;
    ctx.beginPath(); ctx.moveTo(PAD*2,divY); ctx.lineTo(W-PAD*2,divY); ctx.stroke();
    ctx.save(); ctx.fillStyle='#f0a500'; ctx.translate(W/2,divY); ctx.rotate(Math.PI/4); ctx.fillRect(-4,-4,8,8); ctx.restore();

    // ── CHAMPION CONTENT ──
    var cY=divY+22;
    // Champion type label (e.g. "INDIVIDUAL CHAMPION")
    ctx.textAlign='center'; ctx.textBaseline='top';
    ctx.font='600 11px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(200,220,255,0.7)';
    ctx.fillText(tabLabel.toUpperCase(),W/2,cY,W-PAD*3); cY+=20;
    // Section sub-label
    if(section&&section!=='All'){
      ctx.font='400 10px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(160,180,230,0.55)';
      ctx.fillText(section,W/2,cY,W-PAD*4); cY+=16;
    }
    cY+=4;

    // Champion photo or avatar circle
    var CPHOTO_R=52;
    var champPhotoSrc=champion.p&&champion.p.photo?champion.p.photo:null;
    function drawChampContent(champPhotoImg){
      if(champPhotoImg){
        // Glow ring
        ctx.save(); ctx.shadowColor=cpal.bar1; ctx.shadowBlur=22;
        ctx.beginPath(); ctx.arc(W/2,cY+CPHOTO_R,CPHOTO_R+4,0,Math.PI*2);
        ctx.strokeStyle=cpal.bar1; ctx.lineWidth=3; ctx.stroke(); ctx.restore();
        // Clip and draw photo
        ctx.save(); ctx.beginPath(); ctx.arc(W/2,cY+CPHOTO_R,CPHOTO_R,0,Math.PI*2); ctx.clip();
        ctx.drawImage(champPhotoImg,W/2-CPHOTO_R,cY,CPHOTO_R*2,CPHOTO_R*2); ctx.restore();
      } else {
        // Initials avatar circle
        var col=_AVATAR_COLORS[(champion.p&&champion.p.chestNo||0)%_AVATAR_COLORS.length];
        ctx.save(); ctx.beginPath(); ctx.arc(W/2,cY+CPHOTO_R,CPHOTO_R,0,Math.PI*2);
        ctx.fillStyle=col; ctx.fill(); ctx.restore();
        // Glow
        ctx.save(); ctx.shadowColor=cpal.bar1; ctx.shadowBlur=18;
        ctx.beginPath(); ctx.arc(W/2,cY+CPHOTO_R,CPHOTO_R+2,0,Math.PI*2);
        ctx.strokeStyle=cpal.bar1+'99'; ctx.lineWidth=2.5; ctx.stroke(); ctx.restore();
        var champInitials=_getInitials(champion.p&&champion.p.name||'');
        ctx.font='bold 30px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='#fff';
        ctx.textAlign='center'; ctx.textBaseline='middle';
        ctx.fillText(champInitials,W/2,cY+CPHOTO_R+1);
      }
      cY+=CPHOTO_R*2+18;
      ctx.textAlign='center'; ctx.textBaseline='top';
      // Champion name — large gold, wrapping
      ctx.font='bold 28px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='#ffd700';
      ctx.shadowColor='rgba(255,215,0,0.4)'; ctx.shadowBlur=16;
      var champName=champion.p.name||'', maxNW=W-PAD*3;
      if(ctx.measureText(champName).width<=maxNW){
        ctx.fillText(champName,W/2,cY); cY+=38;
      } else {
        var cws=champName.split(' '),cl1='',cl2='';
        for(var ci=0;ci<cws.length;ci++){var ct=(cl1?cl1+' ':'')+cws[ci];if(ctx.measureText(ct).width>maxNW&&cl1){cl2=cws.slice(ci).join(' ');break;}cl1=ct;}
        ctx.font='bold 22px "Segoe UI",Arial,sans-serif';
        ctx.fillText(cl1,W/2,cY); if(cl2) ctx.fillText(cl2,W/2,cY+28); cY+=cl2?60:38;
      }
      ctx.shadowBlur=0;
      // Team · section
      ctx.font='14px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(200,185,255,0.75)';
      ctx.fillText([teamOf(champion.p.team),champion.p.section].filter(Boolean).join(' \xb7 '),W/2,cY,W-PAD*3); cY+=26;
      // Points badge
      var ptStr=(champion[ptKey]||0)+' Points';
      ctx.font='bold 17px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='#f0a500';
      ctx.shadowColor='rgba(240,165,0,0.3)'; ctx.shadowBlur=10;
      ctx.fillText(ptStr,W/2,cY);
      ctx.shadowBlur=0; ctx.textBaseline='alphabetic';

      // ── FOOTER: institution left, app credit right ──
      var fY=H-38;
      var fl=ctx.createLinearGradient(0,0,W,0);
      fl.addColorStop(0,'transparent'); fl.addColorStop(0.1,'rgba(240,165,0,0.25)'); fl.addColorStop(0.9,'rgba(240,165,0,0.25)'); fl.addColorStop(1,'transparent');
      ctx.strokeStyle=fl; ctx.lineWidth=1;
      ctx.beginPath(); ctx.moveTo(PAD,fY); ctx.lineTo(W-PAD,fY); ctx.stroke();
      ctx.font='500 11px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(200,190,240,0.7)';
      ctx.textAlign='left';
      if(cfg.institution) ctx.fillText(trunc(cfg.institution,(W-PAD*2)/2-10,'500 11px Arial'),PAD,fY+22);
      ctx.font='500 11px "Segoe UI",Arial,sans-serif'; ctx.fillStyle='rgba(150,130,190,0.6)';
      ctx.textAlign='right'; ctx.fillText('Winzera \xb7 Competition Manager',W-PAD,fY+22);
      var dataUrl=canvas.toDataURL('image/png');
      window._lastShareDataUrl=dataUrl;
      showModal('<div style="text-align:center">'
        +'<div class="modal-handle"></div>'
        +'<div style="font-size:1rem;font-weight:800;margin-bottom:12px"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M5 4H3v2a4 4 0 0 0 4 4"/><path d="M19 4h2v2a4 4 0 0 1-4 4"/></svg> Share Champion Poster</div>'
        +'<img src="'+dataUrl+'" style="width:100%;border-radius:10px;border:1px solid var(--border);margin-bottom:14px">'
        +'<div style="display:flex;gap:8px">'
        +'<button class="btn btn-primary" style="flex:1" onclick="_downloadResultImg(\''+encodeURIComponent(tabLabel.replace(/ /g,'_'))+'\')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg> Download</button>'
        +'<button class="btn btn-success" style="flex:1" onclick="_shareViaAPI(\''+encodeURIComponent(tabLabel.replace(/ /g,'_'))+'\')"><svg viewBox="0 0 24 24" style="width:1em;height:1em;vertical-align:-0.15em;flex-shrink:0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/></svg> Share</button>'
        +'</div>'
        +'<button class="btn btn-secondary" style="width:100%;margin-top:8px" onclick="closeModal()">Close</button>'
        +'</div>');
    }
    if(champPhotoSrc){
      var ci=new Image(); ci.onload=function(){drawChampContent(ci);}; ci.onerror=function(){drawChampContent(null);}; ci.src=champPhotoSrc;
    } else { drawChampContent(null); }
  }
  if(cfg.logo){var li=new Image();li.onload=function(){doDrawChamp(li);};li.onerror=function(){doDrawChamp(null);};li.src=cfg.logo;}
  else{doDrawChamp(null);}
}

async function _launchApp(){
  initTheme();
  var splash=document.getElementById('splash');
  splash.style.opacity='1';
  await _initIDB();
  setTimeout(function(){
    splash.style.opacity='0';
    setTimeout(function(){
      splash.style.display='none';
      document.getElementById('app').style.display='flex';
      navigate('dashboard', {}, false);
    }, 400);
  }, 1400);
}

// Use DOMContentLoaded — fires as soon as HTML is parsed, doesn't wait for fonts/images
// This prevents getting stuck if Google Fonts or other resources are slow/offline
if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded', _launchApp);
} else {
  // Already loaded (e.g. cached page)
  _launchApp();
}

// Extra safety: if somehow still on splash after 5s, force launch
setTimeout(function(){
  if(document.getElementById('splash').style.display!=='none'){
    document.getElementById('splash').style.display='none';
    var app=document.getElementById('app');
    if(app.style.display==='none'){
      app.style.display='flex';
      navigate('dashboard',{},false);
    }
  }
}, 5000);

if('serviceWorker' in navigator){
  window.addEventListener('load', function(){
    navigator.serviceWorker.register('/sw.js').then(function(reg){
      // Check for updates on load
      reg.update();
      // Listen for a new SW waiting to activate
      reg.addEventListener('updatefound', function(){
        var newSW=reg.installing;
        if(!newSW) return;
        newSW.addEventListener('statechange', function(){
          if(newSW.state==='installed' && navigator.serviceWorker.controller){
            // New version is ready — show update banner
            _showUpdateBanner(newSW);
          }
        });
      });
    }).catch(function(){});
    // Also handle the case where SW was already waiting on page load
    navigator.serviceWorker.ready.then(function(reg){
      if(reg.waiting && navigator.serviceWorker.controller){
        _showUpdateBanner(reg.waiting);
      }
    });
  });
}

function _showUpdateBanner(sw){
  var b=document.getElementById('_updateBanner');
  if(!b) return;
  b.style.display='flex';
  document.getElementById('_updateBtn').onclick=function(){
    sw.postMessage({type:'SKIP_WAITING'});
    window.location.reload();
  };
  document.getElementById('_updateDismiss').onclick=function(){
    b.style.display='none';
  };
}
window.addEventListener('beforeinstallprompt', function(e) {

    e.preventDefault();

    deferredPrompt = e;

    if (
        !installBannerClosed &&
        !window.matchMedia('(display-mode: standalone)').matches
    ) {
        document.getElementById('installBanner').style.display = 'block';
    }
});

document.getElementById('installBannerBtn').addEventListener('click', async function() {

    if (!deferredPrompt) return;

    deferredPrompt.prompt();

    await deferredPrompt.userChoice;

    deferredPrompt = null;

    document.getElementById('installBanner').style.display = 'none';
});

window.addEventListener('appinstalled', function() {

    document.getElementById('installBanner').style.display = 'none';

    deferredPrompt = null;
});
