/**
 * ============================================================================
 * JLS SENIORS 2027 — THE FINAL COUNTDOWN CONFIGURATION
 * ============================================================================
 *
 * This file serves as the SINGLE SOURCE OF TRUTH for all countdown target
 * dates, timezone settings, labels, and celebration messaging.
 *
 * DATE VERIFICATION & RESEARCH NOTES:
 * ----------------------------------------------------------------------------
 * Based on the official framework published by the Egyptian Ministry of Education
 * and Technical Education for the 2026/2027 academic year:
 * - General examination window begins: June 26, 2027.
 * - Final calendar examination day: July 21, 2027.
 * - Typical exam conclusion time: 13:00 (1:00 PM) Egypt Local Time.
 *
 * IMPORTANT NOTE ON PROVISIONAL TARGET:
 * The detailed division-specific schedule (Scientific - Math / Science,
 * or Literary) will be published by the Ministry closer to Spring 2027.
 * Until the student's personal final subject paper is confirmed, the provisional
 * target is set to the final day of the examination period:
 * Wednesday, July 21, 2027 at 13:00:00 (Africa/Cairo time).
 *
 * TIMEZONE & DST HANDLING:
 * Egypt observes Daylight Saving Time (EEST, UTC+3) from late April to late
 * October. The ISO 8601 string below explicitly includes the '+03:00' offset,
 * ensuring accurate calculation across all client timezones worldwide without
 * drift or ambiguity.
 */

export interface CountdownConfig {
  /** Target timestamp in ISO 8601 format with explicit timezone offset */
  targetDateIso: string;
  /** Human-readable target date display */
  targetDisplayDate: string;
  /** Human-readable target time display */
  targetDisplayTime: string;
  /** Timezone identifier */
  timeZone: string;
  /** Timezone label for display */
  timeZoneLabel: string;
  /** Whether the target is officially finalized or provisional */
  isProvisional: boolean;
  /** Reference start date for calculating journey progress percentage (e.g. start of Grade 12 or project deployment) */
  journeyStartDateIso: string;

  /** Banner copy */
  banner: {
    label: string;
    subLabel: string;
    ctaText: string;
  };

  /** Main countdown page copy */
  page: {
    badge: string;
    headline: string;
    supportingText: string;
    secondaryLabel: string;
    targetDescription: string;
  };

  /** Celebration / Zero Moment copy */
  celebration: {
    headline: string;
    batchTitle: string;
    tagline: string;
    reflection: string;
    memoriesCta: string;
  };
}

export const COUNTDOWN_CONFIG: CountdownConfig = {
  // Target: July 21, 2027 at 13:00 (1:00 PM) Cairo Time (UTC+3)
  targetDateIso: '2027-07-21T13:00:00+03:00',
  targetDisplayDate: 'July 21, 2027',
  targetDisplayTime: '1:00 PM Cairo Time',
  timeZone: 'Africa/Cairo',
  timeZoneLabel: 'EEST (UTC+3)',
  isProvisional: true,

  // Reference start: October 1, 2026 (Senior year kickoff)
  journeyStartDateIso: '2026-10-01T00:00:00+03:00',

  banner: {
    label: 'THE FINAL COUNTDOWN',
    subLabel: 'Until Our Final Exam',
    ctaText: 'COUNTDOWN',
  },

  page: {
    badge: 'JLS SENIORS 2027',
    headline: 'THE FINAL COUNTDOWN',
    supportingText: 'OUR LAST CHAPTER STARTS NOW',
    secondaryLabel: 'UNTIL OUR FINAL EXAM',
    targetDescription: 'Egyptian Thanaweya Amma 2027 Final Examination Day',
  },

  celebration: {
    headline: "WE'RE OFFICIALLY SENIORS.",
    batchTitle: 'JLS CLASS OF 2027',
    tagline: 'The end of an era. The beginning of our story.',
    reflection: 'Years of hard work, lifelong friendships, and unforgettable memories have led to this moment. Congratulations Seniors!',
    memoriesCta: 'EXPLORE MEMORIES',
  },
};
