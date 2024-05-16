export type AdminPageTypes = {
  id: string;
  url?: string;
  title: string;
  children?: AdminPageTypes[];
};
