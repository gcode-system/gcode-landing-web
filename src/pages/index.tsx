import { getIndustryTypes } from '@/application/industry/server';
import type { ProductTypeRenewType } from '@/infrastructure/dtos/product_type_renew';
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
  HomeBannerType,
  HomeVendorType,
  HomeAdvantageType,
} from '@infrastructure/dtos/home';
import { BaseLayout } from '@presentation/layout/base';
import { Home } from '@presentation/features/home';

export default function HomePage({
  industryTypesData,
  homeBannersData,
  homeAdvantageData,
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
  industryTypesData: ProductTypeRenewType[];
  homeBannersData: HomeBannerType[];
  homeAdvantageData: HomeAdvantageType[];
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
        {/* Preload only the first visible hero image for each viewport. Image
            elements, styles and Swiper animation remain unchanged. */}
        <link
          rel="preload"
          as="image"
          href="/images/home/hero/desktop/01.png"
          media="(min-width: 992px)"
        />
        <link
          rel="preload"
          as="image"
          href="/images/home/hero/mobile/01.png"
          media="(max-width: 991px)"
        />
        <title>{COMPANY_NAME}</title>
        <meta name="description" content="POS. 카드기. 테이블오더 전문기업" />
      </Head>

      <Home
        industryTypesData={industryTypesData}
        homeBannersData={homeBannersData}
        homeAdvantageData={homeAdvantageData}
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
    industryTypesData,
    homeBannersData,
    homeAdvantageData,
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
    getIndustryTypes(),
    getHomeBannersData(),
    getHomeAdvantageData(),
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
      industryTypesData,
      homeBannersData,
      homeAdvantageData,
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
