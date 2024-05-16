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
} from '@infrastructure/dtos/home';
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
      <Hero />
      <Message />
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
    </>
  );
}
