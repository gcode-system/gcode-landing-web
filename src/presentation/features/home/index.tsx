import { MachinesTypes } from '@infrastructure/dtos/common';
import { HistoriesTypes } from '@infrastructure/dtos/home';
import { Hero } from './hero';

export function Home({
  historiesData,
  machinesData,
  isMobile,
  isSkipIntroMotion,
}: {
  historiesData: HistoriesTypes;
  machinesData: MachinesTypes;
  isMobile: boolean;
  isSkipIntroMotion: boolean;
}): React.ReactNode {
  console.log('historiesData: ', historiesData);
  console.log('machinesData: ', machinesData);
  console.log('isMobile: ', isMobile);

  return (
    <>
      <Hero isSkipIntroMotion={isSkipIntroMotion} />
      <div style={{ height: '200vh' }}></div>
    </>
  );
}
