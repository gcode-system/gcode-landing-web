export type ProgramFaqType = {
  id: string;
  question: string;
  answer: string;
  order: number;
};
export type ProgramInquiryProgramType = {
  id: string;
  name: string;
  order: number;
};

/** programsRenew: legacy title/imgUrl remain readable during the card migration. */
export type ProgramRenewTypes = {
  id: string;
  type: string;
  /** Legacy tab label; new tab labels live in programTypesRenew. */
  title?: string;
  name?: string;
  desc?: string;
  parentId?: string;
  slug?: string;
  thumbnailUrl?: string;
  /** Legacy detail image; retained to avoid breaking existing documents. */
  imgUrl?: string;
  content?: string;
  faqTitle?: string;
  faqs?: ProgramFaqType[];
  inquiryEnabled?: boolean;
  inquiryPrograms?: ProgramInquiryProgramType[];
  inquiryLabel?: string;
  inquiryOptions?: string[];
  order: number;
  createdAt: string;
  updatedAt: string;
};
