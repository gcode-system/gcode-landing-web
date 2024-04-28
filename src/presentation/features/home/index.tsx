import { useEffect } from 'react';
import { useSetRecoilState } from 'recoil';
import { introMotionState } from '@application/recoil/IntroMotion';
import {
  CompareType,
  MapType,
  PartnerType,
  PointType,
  ReviewType,
  ServiceType,
  SolutionType,
  StoreType,
} from '@infrastructure/dtos/home';
import { Hero } from './hero';
import { Message } from './message';
import { Solution } from './solution';
import { Service } from './service';
import { Point } from './point';
import { Compare } from './compare';
import { Store } from './store';
import { Review } from './review';
import { Partner } from './partner';
import { Map } from './map';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/grid';

export function Home({
  solutionData,
  serviceData,
  pointData,
  compareData,
  storeData,
  reviewData,
  partnerData,
  mapData,
  isMobile,
  isSkipIntroMotion,
}: {
  solutionData: SolutionType[];
  serviceData: ServiceType[];
  pointData: PointType[];
  compareData: CompareType[];
  storeData: StoreType[];
  reviewData: ReviewType[];
  partnerData: PartnerType[];
  mapData: MapType;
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
      <Solution data={solutionData} />
      <Service data={serviceData} />
      <Point data={pointData} />
      <Compare data={compareData.slice(0, 2)} />
      <Store data={storeData} />
      <Review data={reviewData} />
      <Partner data={partnerData} />
      {/* <Map data={mapData} /> */}
    </>
  );
}
