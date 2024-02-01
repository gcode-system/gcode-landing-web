export type headerNavItemsTypes = {
  title: string;
  link: string;
  items?: Array<{ title: string; link: string; description: string }>;
};

export const headerNavItems: headerNavItemsTypes[] = [
  {
    title: 'Subject-1',
    link: 'https://www.naver.com',
  },
  {
    title: 'Subject-2',
    link: '/test',
    items: [
      {
        title: 'Menu-2-1',
        link: '/test',
        description: 'Lorem Ipsum.',
      },
      {
        title: 'Menu-2-2',
        link: '/test',
        description:
          'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
      },
      {
        title: 'Menu-2-3',
        link: '/test',
        description: 'Lorem Ipsum is simply dummy text.',
      },
    ],
  },
  {
    title: 'Subject-3',
    link: '/test',
    items: [
      {
        title: 'Menu-3-1',
        link: '/test',
        description: 'Lorem Ipsum.',
      },
      {
        title: 'Menu-3-2',
        link: '/test',
        description:
          'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
      },
      {
        title: 'Menu-3-3',
        link: '/test',
        description: 'Lorem Ipsum is simply dummy text.',
      },
    ],
  },
];
