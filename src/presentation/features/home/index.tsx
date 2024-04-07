import { MachinesTypes } from '@infrastructure/dtos/common';
import { HistoriesTypes } from '@infrastructure/dtos/home';
import { Hero } from './hero';
import { Message } from './message';
import { Solution } from './solution';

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
      <Message />
      <Solution />
    </>
  );
}
