export type ProductFaqType = {
  id: string;
  question: string;
  answer: string;
  order: number;
};

export type ProductInquiryProductType = {
  id: string;
  name: string;
  order: number;
};

export type ProductRenewType = {
  id: string;
  type: string;
  parentId?: string;
  slug?: string;
  thumbnailUrl: string;
  content?: string;
  name: string;
  desc: string;
  order: number;
  faqTitle?: string;
  faqs?: ProductFaqType[];
  inquiryEnabled?: boolean;
  inquiryProducts?: ProductInquiryProductType[];
  inquiryLabel?: string;
  inquiryOptions?: string[];
  createdAt: string;
  updatedAt: string;
};
