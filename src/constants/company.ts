/**
 * Each independent Git repository owns its own company name.
 * To rebrand a copied repository, change ONLY COMPANY_NAME below.
 * No Vercel brand environment variable is required.
 */
export const COMPANY_NAME = '부경포스넷';

/**
 * Preserve the current site's legacy shortened customer-review heading.
 * When COMPANY_NAME is changed in a copied repository, that heading
 * automatically uses the new full company name.
 */
export const COMPANY_REVIEW_NAME =
  COMPANY_NAME === '부경포스넷' ? '포스넷' : COMPANY_NAME;
