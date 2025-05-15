import { useEffect } from 'react';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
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
import { Banner } from './banner';
import { Hero } from './hero';
import { Advantage } from './advantage';
// import { Message } from './message';
import { Solution } from './solution';
import { Service } from './service';
import { Merit } from './merit';
import { Comparison } from './comparison';
import { Store } from './store';
import { Review } from './review';
import { Partner } from './partner';
import { Vendor } from './vendor';
import { Map } from './map';
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export function Home({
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
  homePartnersData: HomePartnerType[];
  homeVendorsData: HomeVendorType[];
  isMobile: boolean;
  isSkipIntroMotion: boolean;
}): React.ReactNode {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(isSkipIntroMotion);
  }, []);

  return (
    <>
      <Hero isMobile={isMobile} />

      {/* 25.05.15 제거
      {homeMessagesHeroData.length > 0 && homeMessagesData.length > 0 && (
        <Message
          isMobile={isMobile}
          heroData={homeMessagesHeroData}
          messageData={homeMessagesData}
        />
      )}
      */}

      <Advantage data={homeAdvantageData} />

      {homeSolutionsData.length > 0 && (
        <Solution isMobile={isMobile} data={homeSolutionsData} />
      )}

      {homeServicesData.length > 0 && (
        <Service isMobile={isMobile} data={homeServicesData} />
      )}

      {homeMeritsData.length > 0 && (
        <Merit isMobile={isMobile} data={homeMeritsData} />
      )}

      {homeComparisonsData.length > 0 && (
        <Comparison
          isMobile={isMobile}
          data={homeComparisonsData.slice(0, 2)}
        />
      )}

      {homeStoresData.length > 0 && (
        <Store isMobile={isMobile} data={homeStoresData} />
      )}

      {homeReviewsData.length > 0 && (
        <Review isMobile={isMobile} data={homeReviewsData} />
      )}

      {homePartnersData.length > 0 && <Partner data={homePartnersData} />}

      {homeVendorsData.length > 0 && <Vendor data={homeVendorsData} />}

      <Map />

      {homeBannersData.length > 0 && (
        <Banner isMobile={isMobile} data={homeBannersData} />
      )}
    </>
  );
}
