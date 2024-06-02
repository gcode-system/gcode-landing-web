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
  getHomeHeroMessagesData,
  getHomeBannersData,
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
  HomeHeroMessageType,
  HomeBannerType,
} from '@infrastructure/dtos/home';
import { BaseLayout } from '@presentation/layout/base';
import { Home } from '@presentation/features/home';

export default function HomePage({
  homeBannersData,
  homeHeroMessagesData,
  homeMessagesHeroData,
  homeMessagesData,
  homeSolutionsData,
  homeServicesData,
  homeMeritsData,
  homeComparisonsData,
  homeStoresData,
  homeReviewsData,
  homePartnersData,
  isMobile,
  isSkipIntroMotion,
}: {
  homeBannersData: HomeBannerType[];
  homeHeroMessagesData: HomeHeroMessageType[];
  homeMessagesHeroData: HomeMessageHeroType[];
  homeMessagesData: HomeMessageType[];
  homeSolutionsData: HomeSolutionType[];
  homeServicesData: HomeServiceType[];
  homeMeritsData: HomeMeritType[];
  homeComparisonsData: HomeComparisonType[];
  homeStoresData: HomeStoreType[];
  homeReviewsData: HomeReviewType[];
  homePartnersData: HomePartnerType[];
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
        homeHeroMessagesData={homeHeroMessagesData}
        homeMessagesHeroData={homeMessagesHeroData}
        homeMessagesData={homeMessagesData}
        homeSolutionsData={homeSolutionsData}
        homeServicesData={homeServicesData}
        homeMeritsData={homeMeritsData}
        homeComparisonsData={homeComparisonsData}
        homeStoresData={homeStoresData}
        homeReviewsData={homeReviewsData}
        homePartnersData={homePartnersData}
        isMobile={isMobile}
        isSkipIntroMotion={isSkipIntroMotion}
      />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const [
    homeBannersData,
    homeHeroMessagesData,
    homeMessagesHeroData,
    homeMessagesData,
    homeSolutionsData,
    homeServicesData,
    homeMeritsData,
    homeComparisonsData,
    homeStoresData,
    homeReviewsData,
    homePartnersData,
  ] = await Promise.all([
    getHomeBannersData(),
    getHomeHeroMessagesData(),
    getHomeMessagesHeroData(),
    getHomeMessagesData(),
    getHomeSolutionsData(),
    getHomeServicesData(),
    getHomeMeritsData(),
    getHomeComparisonsData(),
    getHomeStoresData(),
    getHomeReviewsData(),
    getHomePartnersData(),
  ]);

  const userAgent = context.req.headers['user-agent'] || '';
  const { isMobile } = getSelectorsByUserAgent(userAgent);

  const isSkipIntroMotion = context.query.intro === 'skip';

  return {
    props: {
      homeBannersData,
      homeHeroMessagesData,
      homeMessagesHeroData,
      homeMessagesData,
      homeSolutionsData,
      homeServicesData,
      homeMeritsData,
      homeComparisonsData,
      homeStoresData,
      homeReviewsData,
      homePartnersData,
      isMobile,
      isSkipIntroMotion,
    },
  };
};
