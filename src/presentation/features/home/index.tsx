import { useMediaQuery } from '@/hooks/use-media-query';
import type { ProductTypeRenewType } from '@/infrastructure/dtos/product_type_renew';
import { introMotionState } from '@application/recoil/IntroMotion';
import {
  HomeAdvantageType,
  HomeBannerType,
  HomeComparisonType,
  HomeMeritType,
  HomePartnerType,
  HomeReviewType,
  HomeServiceType,
  HomeSolutionType,
  HomeStoreType,
  HomeVendorType,
} from '@infrastructure/dtos/home';
import { breakPoints } from '@presentation/assets/styles/responsive';
import { useEffect } from 'react';
import { useSetRecoilState } from 'recoil';
import { Advantage } from './advantage';
import { Banner } from './banner';
import { Hero } from './hero';
// import { Message } from './message';
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Comparison } from './comparison';
import { Map } from './map';
import { Merit } from './merit';
import { Partner } from './partner';
import { Service } from './service';
import { Solution } from './solution';
import { Store } from './store';
import { Vendor } from './vendor';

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
      {/* 26.12.16 데이터가 확정되지 않아 메인에서는 임시 비노출 처리 */}
      {/* <IndustrySelector types={industryTypesData} /> */}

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
