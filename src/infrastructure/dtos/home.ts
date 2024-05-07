export type SolutionType = {
  id: string;
  imgUrl: string;
  type: string;
  title: string;
  desc: string;
  order: number;
  href: string;
  createdAt: string;
  updatedAt: string;
};

export type ServiceType = {
  id: string;
  imgUrl: string;
  title: string;
  desc: string;
  order: number;
  createdAt: string;
  updatedAt: string;
};

export type PointType = {
  id: string;
  imgUrl: string;
  title: string;
  desc: string;
  order: number;
  createdAt: string;
  updatedAt: string;
};

export type CompareType = {
  id: string;
  title: string;
  desc: string;
  item_1_title: string;
  item_1_desc: string;
  item_2_title: string;
  item_2_desc: string;
  item_3_title: string;
  item_3_desc: string;
  item_4_title: string;
  item_4_desc: string;
  createdAt: string;
  updatedAt: string;
};

export type StoreType = {
  id: string;
  type: string;
  name: string;
  imgUrl: string;
  order: number;
  href: string;
  createdAt: string;
  updatedAt: string;
};

export type ReviewType = {
  id: string;
  name: string;
  comment: string;
  order: number;
  rating: string;
  createdAt: string;
  updatedAt: string;
};

export type PartnerType = {
  id: string;
  name: string;
  imgUrl: string;
  order: number;
  createdAt: string;
  updatedAt: string;
};
