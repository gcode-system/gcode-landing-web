import { COMPANY_NAME } from '@/constants/company';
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
        title: `🏆 ${COMPANY_NAME} 혜택`,
      },
      {
        id: 'homeSolutions',
        url: '/admin/home/solution',
        title: `📦 ${COMPANY_NAME} 제품`,
      },
      {
        id: 'homeServices',
        url: '/admin/home/service',
        title: `🛠️ ${COMPANY_NAME} 서비스`,
      },
      {
        id: 'homeMerits',
        url: '/admin/home/merit',
        title: `👍 ${COMPANY_NAME} 장점`,
      },
      {
        id: 'homeComparisons',
        url: '/admin/home/comparison',
        title: '👀 렌탈/온라인 비교',
      },
      {
        id: 'homeStores',
        url: '/admin/home/store',
        title: `🤝 ${COMPANY_NAME} 가맹점`,
      },
      {
        id: 'homeReviews',
        url: '/admin/home/review',
        title: '💬 실제 사용 후기',
      },
      {
        id: 'homePartners',
        url: '/admin/home/partner',
        title: `⭐️ ${COMPANY_NAME} 파트너`,
      },
      {
        id: 'homeVendors',
        url: '/admin/home/vendor',
        title: `📌 ${COMPANY_NAME} 벤사`,
      },
    ],
  },
  {
    id: 'pages',
    title: '상세페이지',
    children: [
      {
        id: 'greeting',
        url: '/admin/greeting',
        title: '👋 대표인사말',
      },
      {
        id: 'introduction',
        url: '/admin/introduction',
        title: '🏢 사업소개',
      },
      {
        id: 'industryTypes',
        url: '/admin/industry-type',
        title: '🗂️ 업종구분',
      },
      {
        id: 'industries',
        url: '/admin/industry',
        title: '🏪 업종소개',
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
        id: 'programTypes',
        url: '/admin/program-type',
        title: '🗂️ 프로그램구분',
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
