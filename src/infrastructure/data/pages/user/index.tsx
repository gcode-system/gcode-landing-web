import { UserPageTypes } from './types';

export const userPages: UserPageTypes[] = [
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
      },
      {
        title: 'Menu-2-2',
        link: '/test',
      },
      {
        title: 'Menu-2-3',
        link: '/test',
      },
      {
        title: 'Menu-2-4',
        link: '/test',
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
      },
      {
        title: 'Menu-3-2',
        link: '/test',
      },
      {
        title: 'Menu-3-3',
        link: '/test',
      },
    ],
  },
];
