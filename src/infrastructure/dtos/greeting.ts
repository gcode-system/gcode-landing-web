export type GreetingType = {
  id: string;
  content: string;
  desktopImgUrl: string;
  mobileImgUrl: string;
  createdAt: string;
  updatedAt: string;
};

export type LegacyGreetingType = Partial<GreetingType> & {
  pageTitle?: string;
  title_1?: string;
  title_2?: string;
  imgUrl?: string;
  body_1?: string;
  body_2?: string;
  signature?: string;
};
