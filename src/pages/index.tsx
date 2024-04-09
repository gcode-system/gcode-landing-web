import { GetServerSideProps } from 'next';
import { getSelectorsByUserAgent } from 'react-device-detect';
import {
  getCompareData,
  getMapData,
  getPartnerData,
  getPointData,
  getReviewData,
  getServiceData,
  getSolutionData,
  getStoreData,
} from '@application/firebase/services/home';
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
import { BaseLayout } from '@presentation/layout/base';
import { Home } from '@presentation/features/home';

export default function HomePage({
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
}) {
  return (
    <BaseLayout usePaddingTop={false}>
      <Home
        solutionData={solutionData}
        serviceData={serviceData}
        pointData={pointData}
        compareData={compareData}
        storeData={storeData}
        reviewData={reviewData}
        partnerData={partnerData}
        mapData={mapData}
        isMobile={isMobile}
        isSkipIntroMotion={isSkipIntroMotion}
      />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const [
    solutionData,
    serviceData,
    pointData,
    compareData,
    storeData,
    reviewData,
    partnerData,
    mapData,
  ] = await Promise.all([
    getSolutionData(),
    getServiceData(),
    getPointData(),
    getCompareData(),
    getStoreData(),
    getReviewData(),
    getPartnerData(),
    getMapData(),
  ]);

  const userAgent = context.req.headers['user-agent'] || '';
  const { isMobile } = getSelectorsByUserAgent(userAgent);

  const isSkipIntroMotion = context.query.intro === 'skip';

  return {
    props: {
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
    },
  };
};
