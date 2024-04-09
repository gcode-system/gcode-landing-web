import { atom } from 'recoil';
import { RecoilEnum } from '@application/recoil/constants';

export const introMotionState = atom<boolean>({
  key: RecoilEnum.IS_ENDED_INTRO_MOTION,
  default: false,
});
