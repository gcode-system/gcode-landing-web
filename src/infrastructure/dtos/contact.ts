export type ContactType = {
  id: string;
  name: string;
  location: string;
  email?: string;
  tel: string;
  inquiry: string;
  sourcePage?: string;
  product?: string;
  productId?: string;
  productIds?: string[];
  createdAt: string;
  updatedAt: string;
};
