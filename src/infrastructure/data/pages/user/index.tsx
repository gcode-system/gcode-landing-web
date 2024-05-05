import { UserPageTypes } from './types';

export const userPages: UserPageTypes[] = [
  {
    title: '제품소개',
    link: '/product?type=pos',
    items: [
      {
        title: '포스',
        link: '/product?type=pos',
      },
      {
        title: '카드단말기',
        link: '/product?type=card',
      },
      {
        title: '테이블오더',
        link: '/product?type=table',
      },
      {
        title: '키오스크',
        link: '/product?type=kiosk',
      },
      {
        title: '서빙로봇',
        link: '/product?type=robot',
      },
    ],
  },
  {
    title: '설치사례',
    link: '/review',
    items: [
      {
        title: '설치 가맹점',
        link: '/review',
      },
      {
        title: '설치 블로그',
        link: 'https://blog.naver.com/gcodenet',
      },
    ],
  },
  {
    title: '회사소개',
    link: '/introduction',
    items: [
      {
        title: '지코드인사',
        link: '/introduction',
      },
      {
        title: '사업 소개',
        link: '/business',
      },
    ],
  },
  {
    title: '고객센터',
    link: '/contact',
    items: [
      {
        title: '상담신청',
        link: '/contact',
      },
      {
        title: '자주 묻는 질문',
        link: '/faq',
      },
    ],
  },
];
