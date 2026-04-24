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
        title: 'QR오더',
        link: '/product?type=qr',
      },
      {
        title: '키오스크',
        link: '/product?type=kiosk',
      },
      {
        title: '주변기기',
        link: '/product?type=near',
      },
      {
        title: 'PG결제',
        link: '/product?type=pg',
      },
      {
        title: '프랜차이즈 어플',
        link: '/product?type=franchise',
      },
      {
        title: '택스리펀드&해외결제서비스',
        link: '/product?type=tax',
      },
      {
        title: '지역축제 QR오더&키오스크',
        link: '/product?type=region',
      },
      {
        title: '서빙로봇',
        link: '/product?type=robot',
      },
    ],
  },
  {
    title: '프로그램소개',
    link: '/program?type=food',
    items: [
      {
        title: '외식업',
        link: '/program?type=food',
      },
      {
        title: '배달업',
        link: '/program?type=delivery',
      },
      {
        title: '편의점/마트',
        link: '/program?type=mart',
      },
      {
        title: '프렌차이즈 솔루션',
        link: '/program?type=franchise',
      },
    ],
  },
  {
    title: '설치사례',
    link: '/store',
    items: [
      {
        title: '설치 매장',
        link: '/store',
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
        title: '회사소개',
        link: '/introduction',
      },
      /* 
      {
        title: '사업소개',
        link: '/business',
      },
      {
        title: '쇼핑몰.',
        link: 'https://smartstore.naver.com/busanpos',
      },
      {
        title: '테이블팟',
        link: 'https://tablepot.com',
      },
      */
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
