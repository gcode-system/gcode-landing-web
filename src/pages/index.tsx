import { GetServerSideProps } from 'next';
import { getSelectorsByUserAgent } from 'react-device-detect';
import { getHistoriesData } from '@application/firebase/services/home';
import { getMachinesData } from '@application/firebase/services/common';
import { HistoriesTypes } from '@infrastructure/dtos/home';
import { MachinesTypes } from '@infrastructure/dtos/common';
import { BaseLayout } from '@presentation/layout/base';
import { Home } from '@presentation/features/home';

export default function HomePage({
  historiesData,
  machinesData,
  isMobile,
  isSkipIntroMotion,
}: {
  historiesData: HistoriesTypes;
  machinesData: MachinesTypes;
  isMobile: boolean;
  isSkipIntroMotion: boolean;
}) {
  return (
    <BaseLayout usePaddingTop={false}>
      <Home
        historiesData={historiesData}
        machinesData={machinesData}
        isMobile={isMobile}
        isSkipIntroMotion={isSkipIntroMotion}
      />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const [historiesData, machinesData] = await Promise.all([
    getHistoriesData(),
    getMachinesData(),
  ]);

  const userAgent = context.req.headers['user-agent'] || '';
  const { isMobile } = getSelectorsByUserAgent(userAgent);

  const isSkipIntroMotion = context.query.intro === 'skip';

  return {
    props: { historiesData, machinesData, isMobile, isSkipIntroMotion },
  };
};
