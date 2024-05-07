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
    title: '프로그램소개',
    link: '/pos?type=food',
    items: [
      {
        title: '외식업',
        link: '/pos?type=food',
      },
      {
        title: '편의점/마트',
        link: '/pos?type=mart',
      },
      {
        title: '프로그램개발',
        link: '/pos?type=program',
      },
    ],
  },
  {
    title: '설치사례',
    link: '/review',
    items: [
      {
        title: '설치 가맹점 (X)',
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
        title: '지코드인사 (X)',
        link: '/introduction',
      },
      {
        title: '사업 소개 (X)',
        link: '/business',
      },
      {
        title: '쇼핑몰',
        link: 'https://smartstore.naver.com/busanpos',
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
