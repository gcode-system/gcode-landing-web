import { userPages } from '@infrastructure/data/pages/user';

export const getTypeTitle = (type: string) => {
  for (const page of userPages) {
    if (page.title === '업종선택') continue;
    switch (true) {
      case Array.isArray(page.items):
        for (const item of page.items!) {
          if (item.link.includes(`type=${type}`)) {
            return item.title;
          }
        }
        break;
      default:
        break;
    }
  }
  return type;
};
