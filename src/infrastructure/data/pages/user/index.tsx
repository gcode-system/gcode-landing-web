import { DEFAULT_INDUSTRY_TYPES, industryLink, sortIndustryTypes } from '@/application/industry/model';
import type { ProductTypeRenewType } from '@/infrastructure/dtos/product_type_renew';
import type { ProgramRenewTypes } from '@/infrastructure/dtos/program_renew';
import type { ProgramTypeRenewType } from '@/infrastructure/dtos/program_type_renew';
import { programTypeOptions } from '@presentation/features/program/model';
import { UserPageTypes } from './types';

type UserPageItemType = {
  title: string;
  link: string;
};

type CreateUserPagesParams = {
  industryTypes?: ProductTypeRenewType[];
  productTypes?: ProductTypeRenewType[];
  programs?: ProgramRenewTypes[];
  programTypes?: ProgramTypeRenewType[];
};

const fallbackProductItems: UserPageItemType[] = [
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
    title: '프로모션',
    link: '/product?type=promotion',
  },
];

const fallbackProgramItems: UserPageItemType[] = [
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
];

const sortByOrder = <T extends { order: number }>(items: T[]): T[] => {
  return [...items].sort((a, b) => Number(a.order) - Number(b.order));
};

const createProductItems = (
  productTypes: ProductTypeRenewType[] = [],
): UserPageItemType[] => {
  const items = sortByOrder(productTypes)
    .filter((productType) => productType.title && productType.type)
    .map((productType) => ({
      title: productType.title,
      link: `/product?type=${encodeURIComponent(productType.type)}`,
    }));

  return items.length > 0 ? items : [...fallbackProductItems];
};

const createProgramItems = (
  programs: ProgramRenewTypes[] = [],
  programTypes: ProgramTypeRenewType[] = [],
): UserPageItemType[] => {
  const items = programTypeOptions(programs, programTypes)
    .filter((programType) => programType.title && programType.type)
    .map((programType) => ({
      title: programType.title,
      link: `/program?type=${encodeURIComponent(programType.type)}`,
    }));
  return items.length ? items : [...fallbackProgramItems];
};

export const createUserPages = ({
  industryTypes = DEFAULT_INDUSTRY_TYPES,
  productTypes = [],
  programs = [],
  programTypes = [],
}: CreateUserPagesParams = {}): UserPageTypes[] => {
  const productItems = createProductItems(productTypes);
  const programItems = createProgramItems(programs, programTypes);

  const industryItems = sortIndustryTypes(industryTypes).map((item) => ({ title: item.title, link: industryLink(item.type) }));
  return [
    { title: '업종선택', link: industryItems[0]?.link || industryLink(), items: industryItems },
    {
      title: '제품소개',
      link: productItems[0]?.link || '/product?type=pos',
      items: productItems,
    },
    {
      title: '프로그램소개',
      link: programItems[0]?.link || '/program?type=food',
      items: programItems,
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
      link: '/greeting',
      items: [
        {
          title: '대표인사말',
          link: '/greeting',
        },
        {
          title: '사업소개',
          link: '/introduction',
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
};

export const userPages: UserPageTypes[] = createUserPages();
