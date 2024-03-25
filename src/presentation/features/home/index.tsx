import { MachinesTypes } from '@infrastructure/dtos/common';
import { Hero } from './hero';
import { History } from './history';
import { HistoriesTypes } from '@infrastructure/dtos/home';

export function Home({
  historiesData,
  machinesData,
}: {
  historiesData: HistoriesTypes;
  machinesData: MachinesTypes;
}): React.ReactNode {
  console.log('historiesData: ', historiesData);
  console.log('machinesData: ', machinesData);

  return (
    <>
      {/* <Hero /> */}
      <History />
      <></>
    </>
  );
}
