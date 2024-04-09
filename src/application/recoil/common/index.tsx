import { atom } from 'recoil';
import { RecoilEnum } from '@application/recoil/constants';
import { CommonTypes } from '@infrastructure/dtos/common';

export const commonState = atom<CommonTypes | null>({
  key: RecoilEnum.COMMON,
  default: null,
});
