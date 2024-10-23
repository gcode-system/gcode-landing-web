import { GetServerSideProps } from 'next';
import { getSelectorsByUserAgent } from 'react-device-detect';
import {
  getHomeMeritsData,
  getHomeServicesData,
  getHomeSolutionsData,
  getHomeComparisonsData,
  getHomeStoresData,
  getHomeReviewsData,
  getHomePartnersData,
  getHomeMessagesHeroData,
  getHomeMessagesData,
  getHomeBannersData,
  getHomeVendorsData,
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
} from '@infrastructure/dtos/home';
import { BaseLayout } from '@presentation/layout/base';
import { Home } from '@presentation/features/home';

export default function HomePage({
  homeBannersData,
  homeMessagesHeroData,
  homeMessagesData,
  homeSolutionsData,
  homeServicesData,
  homeMeritsData,
  homeComparisonsData,
  homeStoresData,
  homeReviewsData,
  homePartnersData,
  homeVendorsData,
  isMobile,
  isSkipIntroMotion,
}: {
  homeBannersData: HomeBannerType[];
  homeMessagesHeroData: HomeMessageHeroType[];
  homeMessagesData: HomeMessageType[];
  homeSolutionsData: HomeSolutionType[];
  homeServicesData: HomeServiceType[];
  homeMeritsData: HomeMeritType[];
  homeComparisonsData: HomeComparisonType[];
  homeStoresData: HomeStoreType[];
  homeReviewsData: HomeReviewType[];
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
      <Home
        homeBannersData={homeBannersData}
        homeMessagesHeroData={homeMessagesHeroData}
        homeMessagesData={homeMessagesData}
        homeSolutionsData={homeSolutionsData}
        homeServicesData={homeServicesData}
        homeMeritsData={homeMeritsData}
        homeComparisonsData={homeComparisonsData}
        homeStoresData={homeStoresData}
        homeReviewsData={homeReviewsData}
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
    homeMessagesHeroData,
    homeMessagesData,
    homeSolutionsData,
    homeServicesData,
    homeMeritsData,
    homeComparisonsData,
    homeStoresData,
    homeReviewsData,
    homePartnersData,
    homeVendorsData,
  ] = await Promise.all([
    getHomeBannersData(),
    getHomeMessagesHeroData(),
    getHomeMessagesData(),
    getHomeSolutionsData(),
    getHomeServicesData(),
    getHomeMeritsData(),
    getHomeComparisonsData(),
    getHomeStoresData(),
    getHomeReviewsData(),
    getHomePartnersData(),
    getHomeVendorsData(),
  ]);

  const userAgent = context.req.headers['user-agent'] || '';
  const { isMobile } = getSelectorsByUserAgent(userAgent);

  const isSkipIntroMotion = context.query.intro === 'skip';

  return {
    props: {
      homeBannersData,
      homeMessagesHeroData,
      homeMessagesData,
      homeSolutionsData,
      homeServicesData,
      homeMeritsData,
      homeComparisonsData,
      homeStoresData,
      homeReviewsData,
      homePartnersData,
      homeVendorsData,
      isMobile,
      isSkipIntroMotion,
    },
  };
};
