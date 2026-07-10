import { AdminPageTypes } from './types';

export const adminPages: AdminPageTypes[] = [
  {
    id: 'home',
    title: '메인페이지',
    children: [
      {
        id: 'homeBanners',
        url: '/admin/home/banner',
        title: '🔖 팝업 배너',
      },
      {
        id: 'homeAdvantage',
        url: '/admin/home/advantage',
        title: '🏆 부경포스넷 혜택',
      },
      {
        id: 'homeSolutions',
        url: '/admin/home/solution',
        title: '📦 부경포스넷 제품',
      },
      {
        id: 'homeServices',
        url: '/admin/home/service',
        title: '🛠️ 부경포스넷 서비스',
      },
      {
        id: 'homeMerits',
        url: '/admin/home/merit',
        title: '👍 부경포스넷 장점',
      },
      {
        id: 'homeComparisons',
        url: '/admin/home/comparison',
        title: '👀 렌탈/온라인 비교',
      },
      {
        id: 'homeStores',
        url: '/admin/home/store',
        title: '🤝 부경포스넷 가맹점',
      },
      {
        id: 'homeReviews',
        url: '/admin/home/review',
        title: '💬 실제 사용 후기',
      },
      {
        id: 'homePartners',
        url: '/admin/home/partner',
        title: '⭐️ 부경포스넷 파트너',
      },
      {
        id: 'homeVendors',
        url: '/admin/home/vendor',
        title: '📌 부경포스넷 벤사',
      },
    ],
  },
  {
    id: 'pages',
    title: '상세페이지',
    children: [
      {
        id: 'introduction',
        url: '/admin/introduction',
        title: '🏢 부경포스넷소개',
      },
      {
        id: 'productTypes',
        url: '/admin/product-type',
        title: '🗂️ 제품구분',
      },
      {
        id: 'products',
        url: '/admin/product',
        title: '💡 제품소개',
      },
      {
        id: 'programs',
        url: '/admin/program',
        title: '⚙️ 프로그램소개',
      },
      {
        id: 'stores',
        url: '/admin/store',
        title: '🙌 설치가맹점',
      },
      {
        id: 'faqs',
        url: '/admin/faq',
        title: '❣️ 자주묻는질문',
      },
    ],
  },
  {
    id: 'pos',
    title: '포스기',
    children: [
      {
        id: 'posCovers',
        url: '/admin/pos/cover',
        title: '🖼 커버 페이지',
      },
    ],
  },
];
