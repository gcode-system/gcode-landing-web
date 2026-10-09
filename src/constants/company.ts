/**
 * Set NEXT_PUBLIC_COMPANY_NAME independently in each Vercel project.
 * The fallback preserves the existing site's name when the variable is unset.
 */
const DEFAULT_COMPANY_NAME = '부경포스넷';

export const COMPANY_NAME =
  process.env.NEXT_PUBLIC_COMPANY_NAME?.trim() || DEFAULT_COMPANY_NAME;

/** Keep the original site's shortened interview heading unchanged.
 * For a new brand, display the complete configured company name.
 */
export const COMPANY_REVIEW_NAME =
  COMPANY_NAME === DEFAULT_COMPANY_NAME ? '포스넷' : COMPANY_NAME;
