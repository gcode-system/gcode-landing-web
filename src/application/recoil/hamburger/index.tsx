import { atom } from 'recoil';
import { RecoilEnum } from '@application/recoil/constants';

export const HamburgerState = atom<boolean>({
  key: RecoilEnum.HAMBURGER,
  default: false,
});
