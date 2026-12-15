import type { ProductTypeRenewType } from '@/infrastructure/dtos/product_type_renew';
import { IndustrySelector } from './industrySelector';
import { useEffect } from 'react';
import { useMediaQuery } from '@/hooks/use-media-query';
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
  HomeBannerType,
  HomeVendorType,
  HomeAdvantageType,
} from '@infrastructure/dtos/home';
import { breakPoints } from '@presentation/assets/styles/responsive';
import { Banner } from './banner';
import { Hero } from './hero';
import { Advantage } from './advantage';
// import { Message } from './message';
import { Solution } from './solution';
import { Service } from './service';
import { Merit } from './merit';
import { Comparison } from './comparison';
import { Store } from './store';
import { Partner } from './partner';
import { Vendor } from './vendor';
import { Map } from './map';
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export function Home({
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
}): React.ReactNode {
  const setIsEndedIntroMotion = useSetRecoilState(introMotionState);
  const isViewportMobile = useMediaQuery(breakPoints.lgDown, isMobile);

  useEffect(() => {
    setIsEndedIntroMotion(isSkipIntroMotion);
  }, []);

  return (
    <>
      <Hero isMobile={isViewportMobile} />
      <IndustrySelector types={industryTypesData} />

      {/* 25.05.15 제거
      {homeMessagesHeroData.length > 0 && homeMessagesData.length > 0 && (
        <Message
          isMobile={isViewportMobile}
          heroData={homeMessagesHeroData}
          messageData={homeMessagesData}
        />
      )}
      */}

      <Advantage
        isMobile={isViewportMobile}
        data={homeAdvantageData}
        reviewData={homeReviewsData}
        isReviewVisible={isHomeReviewSectionVisible}
      />

      {homeSolutionsData.length > 0 && (
        <Solution isMobile={isViewportMobile} data={homeSolutionsData} />
      )}

      {homeServicesData.length > 0 && (
        <Service isMobile={isViewportMobile} data={homeServicesData} />
      )}

      {homeMeritsData.length > 0 && (
        <Merit isMobile={isViewportMobile} data={homeMeritsData} />
      )}

      {homeComparisonsData.length > 0 && (
        <Comparison
          isMobile={isViewportMobile}
          data={homeComparisonsData.slice(0, 2)}
        />
      )}

      {homeStoresData.length > 0 && (
        <Store isMobile={isViewportMobile} data={homeStoresData} />
      )}

      {homePartnersData.length > 0 && <Partner data={homePartnersData} />}

      {homeVendorsData.length > 0 && <Vendor data={homeVendorsData} />}

      <Map />

      {homeBannersData.length > 0 && (
        <Banner isMobile={isViewportMobile} data={homeBannersData} />
      )}
    </>
  );
}
