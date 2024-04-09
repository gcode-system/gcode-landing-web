import { atom } from 'recoil';
import { RecoilEnum } from '@application/recoil/constants';

export const hamburgerState = atom<boolean>({
  key: RecoilEnum.HAMBURGER,
  default: false,
});
