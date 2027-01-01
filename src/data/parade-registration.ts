export type ParadeRegistration = {
  /** Parade year shown on the registration page. */
  year: number
  /** Full parade date, e.g. "Sunday, July 4, 2027". */
  dateLabel: string
  /** Lineup and step-off times as one sentence, or null until they are confirmed. */
  times: string | null
  /** Lineup place and route as one sentence, or null until it is confirmed. */
  route: string | null
  /** Last day for a guaranteed spot, e.g. "June 21, 2027", or null until it is set. */
  deadline: string | null
  /** Google Form that takes registrations. Its own wording must match the year above. */
  formUrl: string
}

/**
 * Facts for the current parade year. Update these once a year: the registration
 * page and the home page's parade box both read them. Leave a fact null until the
 * Parade Committee confirms it, and the pages say it will be posted.
 */
export const paradeRegistration: ParadeRegistration = {
  year: 2027,
  dateLabel: 'Sunday, July 4, 2027',
  times: null,
  route: null,
  deadline: null,
  formUrl: 'https://docs.google.com/forms/d/1nOd0d2YLu6hleTL221UL-ULlrw4A0SqLqiNAHwD-G5Y/viewform',
}
