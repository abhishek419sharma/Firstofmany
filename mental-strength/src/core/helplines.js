// Helplines and country detection.
// FALLBACK mirrors content/en/helplines.json so the help screen works even if that file can't load.
// tests/check-content.js fails if the numbers here and in the JSON drift apart.

export const FALLBACK_HELPLINES = {
  version: 1,
  verifiedOn: '2026-12-10',
  defaultRegion: 'IN',
  regions: [
    {
      region: 'IN',
      name: 'India',
      emergency: { dial: '112', label: '112' },
      lines: [
        {
          name: 'Tele-MANAS',
          about: 'Free mental health support from the Government of India, in 20 languages.',
          hours: '24 hours, every day',
          phone: { dial: '14416', label: '14416' },
          altPhone: { dial: '18008914416', label: '1-800-891-4416' },
          url: 'https://telemanas.mohfw.gov.in/',
        },
      ],
    },
    {
      region: 'US',
      name: 'United States',
      emergency: { dial: '911', label: '911' },
      lines: [
        {
          name: '988 Suicide & Crisis Lifeline',
          about: 'Free, confidential support for anyone in emotional distress or a suicidal crisis. Chat is available on the website.',
          hours: '24 hours, every day',
          phone: { dial: '988', label: '988' },
          sms: { dial: '988', label: '988' },
          url: 'https://988lifeline.org/',
        },
      ],
    },
    {
      region: 'CA',
      name: 'Canada',
      emergency: { dial: '911', label: '911' },
      lines: [
        {
          name: '9-8-8: Suicide Crisis Helpline',
          about: 'Free support in English and French for anyone thinking about suicide, or worried about someone who is.',
          hours: '24 hours, every day',
          phone: { dial: '988', label: '9-8-8' },
          sms: { dial: '988', label: '9-8-8' },
          url: 'https://988.ca/',
        },
      ],
    },
    {
      region: 'GB',
      name: 'United Kingdom',
      emergency: { dial: '999', label: '999' },
      lines: [
        {
          name: 'Samaritans',
          about: "Free from any phone, whatever you’re going through.",
          hours: '24 hours, every day',
          phone: { dial: '116123', label: '116 123' },
          url: 'https://www.samaritans.org/',
        },
        {
          name: 'Shout',
          about: 'Text support for anyone who is struggling. Text the word SHOUT to start.',
          hours: '24 hours, every day',
          sms: { dial: '85258', label: '85258' },
        },
      ],
    },
    {
      region: 'IE',
      name: 'Ireland',
      emergency: { dial: '112', label: '112 or 999' },
      lines: [
        {
          name: 'Samaritans',
          about: "Free from any phone, whatever you’re going through.",
          hours: '24 hours, every day',
          phone: { dial: '116123', label: '116 123' },
          url: 'https://www.samaritans.org/',
        },
      ],
    },
    {
      region: 'AU',
      name: 'Australia',
      emergency: { dial: '000', label: '000' },
      lines: [
        {
          name: 'Lifeline',
          about: 'Free crisis support from any phone in Australia. Chat is available on the website.',
          hours: '24 hours, every day',
          phone: { dial: '131114', label: '13 11 14' },
          sms: { dial: '0477131114', label: '0477 13 11 14' },
          url: 'https://www.lifeline.org.au/',
        },
      ],
    },
    {
      region: 'NZ',
      name: 'New Zealand',
      emergency: { dial: '111', label: '111' },
      lines: [
        {
          name: '1737, Need to talk?',
          about: 'Free call or text to talk with a trained counsellor.',
          hours: '24 hours, every day',
          phone: { dial: '1737', label: '1737' },
          sms: { dial: '1737', label: '1737' },
          url: 'https://1737.org.nz/',
        },
      ],
    },
    {
      region: 'OTHER',
      name: 'Somewhere else',
      emergency: null,
      lines: [
        {
          name: 'Find A Helpline',
          about: 'A directory of helplines around the world. Search for your country.',
          url: 'https://findahelpline.com/',
        },
      ],
    },
  ],
};

export const FIND_A_HELPLINE_URL = 'https://findahelpline.com/';

// Time zones that identify a supported country. Australia/* is matched by prefix.
const ZONES = {
  IN: ['Asia/Kolkata', 'Asia/Calcutta'],
  GB: ['Europe/London', 'Europe/Belfast', 'GB', 'GB-Eire'],
  IE: ['Europe/Dublin', 'Eire'],
  NZ: ['Pacific/Auckland', 'Pacific/Chatham', 'NZ', 'NZ-CHAT', 'Antarctica/McMurdo'],
  CA: [
    'America/Toronto', 'America/Montreal', 'America/Vancouver', 'America/Edmonton', 'America/Winnipeg',
    'America/Halifax', 'America/St_Johns', 'America/Regina', 'America/Moncton', 'America/Glace_Bay',
    'America/Goose_Bay', 'America/Whitehorse', 'America/Dawson', 'America/Dawson_Creek',
    'America/Fort_Nelson', 'America/Creston', 'America/Yellowknife', 'America/Inuvik',
    'America/Cambridge_Bay', 'America/Rankin_Inlet', 'America/Resolute', 'America/Iqaluit',
    'America/Swift_Current', 'America/Atikokan', 'America/Blanc-Sablon', 'America/Thunder_Bay',
    'America/Nipigon', 'America/Rainy_River', 'America/Pangnirtung',
  ],
  US: [
    'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'America/Phoenix',
    'America/Anchorage', 'America/Juneau', 'America/Sitka', 'America/Nome', 'America/Yakutat',
    'America/Metlakatla', 'America/Adak', 'Pacific/Honolulu', 'America/Detroit', 'America/Boise',
    'America/Menominee', 'America/Fort_Wayne', 'America/Indianapolis', 'America/Louisville',
  ],
};
const ZONE_PREFIXES = [
  ['Australia/', 'AU'],
  ['Canada/', 'CA'],
  ['US/', 'US'],
  ['America/Indiana/', 'US'],
  ['America/Kentucky/', 'US'],
  ['America/North_Dakota/', 'US'],
];

export function regionCodes(helplines = FALLBACK_HELPLINES) {
  return helplines.regions.map((r) => r.region);
}

export function isRegion(code, helplines = FALLBACK_HELPLINES) {
  return regionCodes(helplines).includes(code);
}

/** The country a time zone belongs to, if it's one with its own helplines. */
export function regionFromTimeZone(tz) {
  if (!tz) return null;
  for (const [region, zones] of Object.entries(ZONES)) {
    if (zones.includes(tz)) return region;
  }
  for (const [prefix, region] of ZONE_PREFIXES) {
    if (tz.startsWith(prefix)) return region;
  }
  return null;
}

/** Time zones that say nothing about where someone is (privacy modes often report UTC). */
function isVagueZone(tz) {
  return !tz || /^(UTC|GMT|Etc\/.*|Universal|Zulu|UCT)$/i.test(tz);
}

/**
 * Best guess at the user's country, which they confirm during onboarding.
 * Order: the host's region attribute; the device time zone (a known zone without its own
 * helplines means "somewhere else"); the browser language if the zone is vague; then the default.
 */
export function detectRegion({ preferred, timeZone, languages = [], helplines = FALLBACK_HELPLINES } = {}) {
  const codes = regionCodes(helplines);
  const pref = typeof preferred === 'string' ? preferred.toUpperCase() : '';
  if (codes.includes(pref)) return pref;
  if (pref === 'UK' && codes.includes('GB')) return 'GB';
  if (!isVagueZone(timeZone)) {
    const fromZone = regionFromTimeZone(timeZone);
    return fromZone && codes.includes(fromZone) ? fromZone : 'OTHER';
  }
  for (const lang of languages) {
    const parts = String(lang).split('-');
    const region = parts.length > 1 ? parts[parts.length - 1].toUpperCase() : '';
    if (region && region !== 'OTHER' && codes.includes(region)) return region;
  }
  return helplines.defaultRegion || 'IN';
}

export function regionInfo(helplines, region) {
  const list = (helplines && helplines.regions) || FALLBACK_HELPLINES.regions;
  return list.find((r) => r.region === region) || list.find((r) => r.region === 'OTHER') || list[0];
}

/** The first phone number to show in short previews. */
export function primaryLine(info) {
  return info?.lines?.find((l) => l.phone || l.sms) || info?.lines?.[0] || null;
}

export function telHref(dial) {
  return `tel:${String(dial).replace(/[^\d+*#]/g, '')}`;
}

export function smsHref(dial) {
  return `sms:${String(dial).replace(/[^\d+]/g, '')}`;
}

/** Use the loaded helplines if they look sound, otherwise the built-in copy. */
export function usableHelplines(data) {
  const ok =
    data &&
    Array.isArray(data.regions) &&
    data.regions.length > 0 &&
    data.regions.every((r) => typeof r.region === 'string' && Array.isArray(r.lines));
  return ok ? data : FALLBACK_HELPLINES;
}

/** Phone numbers a person can call: digits, spaces, +, -, brackets and dots, with at least 3 digits. */
export function isPhoneNumber(value) {
  const s = String(value || '').trim();
  return /^[+(\d][\d\s().-]*$/.test(s) && (s.match(/\d/g) || []).length >= 3;
}
