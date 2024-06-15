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
  HomeHeroMessageType,
  HomeBannerType,
} from '@infrastructure/dtos/home';
import { Banner } from './banner';
import { Hero } from './hero';
import { Message } from './message';
import { Solution } from './solution';
import { Service } from './service';
import { Merit } from './merit';
import { Comparison } from './comparison';
import { Store } from './store';
import { Review } from './review';
import { Partner } from './partner';
import { Map } from './map';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export function Home({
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
}): React.ReactNode {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);

  useEffect(() => {
    setIsEndedIntroMotion(isSkipIntroMotion);
  }, []);

  return (
    <>
      <Hero isMobile={isMobile} data={homeHeroMessagesData} />
      {homeMessagesHeroData.length > 0 && homeMessagesData.length > 0 && (
        <Message
          heroData={homeMessagesHeroData}
          messageData={homeMessagesData}
        />
      )}
      {homeSolutionsData.length > 0 && <Solution data={homeSolutionsData} />}
      {homeServicesData.length > 0 && <Service data={homeServicesData} />}
      {homeMeritsData.length > 0 && <Merit data={homeMeritsData} />}
      {homeComparisonsData.length > 0 && (
        <Comparison data={homeComparisonsData.slice(0, 2)} />
      )}
      {homeStoresData.length > 0 && <Store data={homeStoresData} />}
      {homeReviewsData.length > 0 && <Review data={homeReviewsData} />}
      {homePartnersData.length > 0 && <Partner data={homePartnersData} />}
      <Map />

      {homeBannersData.length > 0 && <Banner data={homeBannersData} />}
    </>
  );
}
