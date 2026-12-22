import { ConferenceConfig } from '../types/conference';
import { defaultConferenceData } from './defaultConferenceData';

// Unlisted page for international guests: cite4d.com/citas/international/
// Everything comes from the main data; only what differs for international guests is set here.
export const internationalConferenceData: ConferenceConfig = {
  ...defaultConferenceData,
  datesText: 'February 23–25, 2027',
  importantDates: defaultConferenceData.importantDates.map((item) =>
    item.id === 'd4'
      ? { ...item, dateStr: 'February 23–25, 2027 (Tuesday–Thursday)' }
      : item
  ),
  // International program flow Google Doc (the page adds ?embedded=true itself).
  scheduleEmbedUrl: 'https://docs.google.com/document/d/e/2PACX-1vQSUjesMaerHnzu_732hLA8bCRl22hpuki9IqQbthngcu9D3NcEqL_jnf8fjL8BJYnmaznM_6YxPou_/pub',
};
