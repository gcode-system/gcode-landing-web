export type CommonPageKey =
  | 'product'
  | 'program'
  | 'store'
  | 'introduction'
  | 'contact';

export type CommonPageFaq = {
  id: string;
  question: string;
  answer: string;
  order: number;
};

export type CommonPageProduct = {
  id: string;
  label: string;
  order: number;
};

export type CommonPageType = {
  pageKey: CommonPageKey;
  faqTitle: string;
  productTitle: string;
  inquiryEnabled: boolean;
  faqs: CommonPageFaq[];
  products: CommonPageProduct[];
  createdAt: string;
  updatedAt: string;
};
