export type ProductRenewType = {
  id: string;
  type: string;
  thumbnailUrl: string;
  content?: string; // ✅ optional
  name: string;
  desc: string;
  order: number;
  createdAt: string;
  updatedAt: string;
};
