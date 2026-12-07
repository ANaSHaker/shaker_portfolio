/**
 * Visitor analytics. Leave an ID empty to turn that service off.
 *
 * - Microsoft Clarity: session recordings, heatmaps, rage/dead clicks.  https://clarity.microsoft.com
 * - Google Analytics 4: visitors, countries, sources, pages, events.    https://analytics.google.com
 * - Search console tokens: proves site ownership to Google / Bing so you can see search queries.
 *
 * Nothing loads on localhost, or when the URL has ?shot or ?notrack (open any page once with
 * ?notrack to stop counting your own visits on that browser; ?track turns it back on).
 */
export const analytics = {
  clarityId: 'zpf7014o84',
  gaId: 'G-8EP29R6LNL',
  googleSiteVerification: 'rlRTR4t2RFUBR1tjKsISe0_XWQzOALGlTOyo4AN6kHE',
  bingSiteVerification: '',
};
