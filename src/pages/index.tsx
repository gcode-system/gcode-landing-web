import { GetServerSideProps } from 'next';
import { getHistoriesData } from '@application/firebase/services/home';
import { getMachinesData } from '@application/firebase/services/common';
import { HistoriesTypes } from '@infrastructure/dtos/home';
import { MachinesTypes } from '@infrastructure/dtos/common';
import { BaseLayout } from '@presentation/layout/base';
import { Home } from '@presentation/features/home';

export default function HomePage({
  historiesData,
  machinesData,
}: {
  historiesData: HistoriesTypes;
  machinesData: MachinesTypes;
}) {
  return (
    <BaseLayout usePaddingTop={false}>
      <Home historiesData={historiesData} machinesData={machinesData} />
    </BaseLayout>
  );
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const [historiesData, machinesData] = await Promise.all([
    getHistoriesData(),
    getMachinesData(),
  ]);

  return {
    props: { historiesData, machinesData },
  };
};
