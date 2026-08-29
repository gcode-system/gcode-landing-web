import { COMPANY_NAME } from '@/constants/company';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import { getSelectorsByUserAgent } from 'react-device-detect';
import {
  getHomeMeritsData,
  getHomeServicesData,
  getHomeSolutionsData,
  getHomeComparisonsData,
  getHomeStoresData,
  getHomeReviewsData,
  getHomeReviewSectionVisibility,
  getHomePartnersData,
  getHomeMessagesHeroData,
  getHomeMessagesData,
  getHomeBannersData,
  getHomeVendorsData,
  getHomeAdvantageData,
} from '@application/firebase/services/home';
import {
  HomeServiceType,
  HomeSolutionType,
  HomeMeritType,
  HomeComparisonType,
  HomeStoreType,
  HomeReviewType,
  HomePartnerType,
  HomeMessageType,
  HomeMessageHeroType,
  HomeBannerType,
  HomeVendorType,
  HomeAdvantageType,
} from '@infrastructure/dtos/home';
import { BaseLayout } from '@presentation/layout/base';
import { Home } from '@presentation/features/home';

export default function HomePage({
  homeBannersData,
  homeAdvantageData,
  homeMessagesHeroData,
  homeMessagesData,
  homeSolutionsData,
  homeServicesData,
  homeMeritsData,
  homeComparisonsData,
  homeStoresData,
  homeReviewsData,
  isHomeReviewSectionVisible,
  homePartnersData,
  homeVendorsData,
  isMobile,
  isSkipIntroMotion,
}: {
  homeBannersData: HomeBannerType[];
  homeAdvantageData: HomeAdvantageType[];
  homeMessagesHeroData: HomeMessageHeroType[];
  homeMessagesData: HomeMessageType[];
  homeSolutionsData: HomeSolutionType[];
  homeServicesData: HomeServiceType[];
  homeMeritsData: HomeMeritType[];
  homeComparisonsData: HomeComparisonType[];
  homeStoresData: HomeStoreType[];
  homeReviewsData: HomeReviewType[];
  isHomeReviewSectionVisible: boolean;
  homePartnersData: HomePartnerType[];
  homeVendorsData: HomeVendorType[];
  isMobile: boolean;
  isSkipIntroMotion: boolean;
}) {
  return (
    <BaseLayout
      usePaddingVertical={false}
      usePaddingHorizontal={false}
      useLenis
    >
      <Head>
        <title>{COMPANY_NAME}</title>
        <meta name="description" content="POS. 카드기. 테이블오더 전문기업" />
      </Head>

      <Home
        homeBannersData={homeBannersData}
        homeAdvantageData={homeAdvantageData}
        homeMessagesHeroData={homeMessagesHeroData}
        homeMessagesData={homeMessagesData}
        homeSolutionsData={homeSolutionsData}
        homeServicesData={homeServicesData}
        homeMeritsData={homeMeritsData}
        homeComparisonsData={homeComparisonsData}
        homeStoresData={homeStoresData}
        homeReviewsData={homeReviewsData}
        isHomeReviewSectionVisible={isHomeReviewSectionVisible}
        homePartnersData={homePartnersData}
        homeVendorsData={homeVendorsData}
        isMobile={isMobile}
        isSkipIntroMotion={isSkipIntroMotion}
      />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const [
    homeBannersData,
    homeAdvantageData,
    homeMessagesHeroData,
    homeMessagesData,
    homeSolutionsData,
    homeServicesData,
    homeMeritsData,
    homeComparisonsData,
    homeStoresData,
    homeReviewsData,
    isHomeReviewSectionVisible,
    homePartnersData,
    homeVendorsData,
  ] = await Promise.all([
    getHomeBannersData(),
    getHomeAdvantageData(),
    getHomeMessagesHeroData(),
    getHomeMessagesData(),
    getHomeSolutionsData(),
    getHomeServicesData(),
    getHomeMeritsData(),
    getHomeComparisonsData(),
    getHomeStoresData(),
    getHomeReviewsData(),
    getHomeReviewSectionVisibility(),
    getHomePartnersData(),
    getHomeVendorsData(),
  ]);

  const userAgent = context.req.headers['user-agent'] || '';
  const { isMobile } = getSelectorsByUserAgent(userAgent);

  const isSkipIntroMotion = context.query.intro === 'skip';

  return {
    props: {
      homeBannersData,
      homeAdvantageData,
      homeMessagesHeroData,
      homeMessagesData,
      homeSolutionsData,
      homeServicesData,
      homeMeritsData,
      homeComparisonsData,
      homeStoresData,
      homeReviewsData,
      isHomeReviewSectionVisible,
      homePartnersData,
      homeVendorsData,
      isMobile,
      isSkipIntroMotion,
    },
  };
};
