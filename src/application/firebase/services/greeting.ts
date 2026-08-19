import { COMPANY_NAME } from '@/constants/company';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import {
  GreetingType,
  LegacyGreetingType,
} from '@infrastructure/dtos/greeting';
import { CollectionEnum } from '@infrastructure/enums/collections';

const createDefaultContent = (): string => `
  <p><strong>${COMPANY_NAME}을 찾아주셔서 감사합니다.</strong></p>
  <h1>CEO 인사말</h1>
  <p></p>
  <h3>고객의 더 나은 매장 운영을 함께 고민하겠습니다.</h3>
  <p>${COMPANY_NAME}은 고객의 매장 운영에 필요한 결제 환경과 다양한 솔루션을 더 편리하고 안정적으로 제공하기 위해 노력하고 있습니다.</p>
  <p>앞으로도 현장의 목소리에 귀 기울이며 신뢰할 수 있는 제품과 서비스로 함께 성장하는 파트너가 되겠습니다.</p>
  <p></p>
  <p><strong>${COMPANY_NAME} 대표</strong></p>
`.trim();

const createLegacyContent = (data: LegacyGreetingType): string => {
  const hasLegacyBody = data.body_1 || data.body_2 || data.signature;

  if (!hasLegacyBody) {
    return createDefaultContent();
  }

  const sections = [
    data.body_1 ? `<p>${data.body_1}</p>` : '',
    data.body_2 ? `<p>${data.body_2}</p>` : '',
    data.signature ? `<p><strong>${data.signature}</strong></p>` : '',
  ];

  return sections.filter(Boolean).join('');
};

export function createDefaultGreetingData(): GreetingType {
  return {
    id: 'main',
    content: createDefaultContent(),
    desktopImgUrl: '',
    mobileImgUrl: '',
    createdAt: '',
    updatedAt: '',
  };
}

export function normalizeGreetingData(
  rawData?: LegacyGreetingType | null,
): GreetingType {
  const data = rawData ?? {};

  return {
    id: 'main',
    content: data.content?.trim() ? data.content : createLegacyContent(data),
    desktopImgUrl: data.desktopImgUrl || data.imgUrl || '',
    mobileImgUrl: data.mobileImgUrl || '',
    createdAt: data.createdAt || '',
    updatedAt: data.updatedAt || '',
  };
}

export async function getGreetingData(): Promise<GreetingType> {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.GREETINGS)
    .doc('main')
    .get();

  if (!dataRef.exists) {
    return createDefaultGreetingData();
  }

  return normalizeGreetingData(dataRef.data() as LegacyGreetingType);
}
