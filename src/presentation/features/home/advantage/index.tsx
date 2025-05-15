import { css } from '@emotion/react';
import { HomeAdvantageType } from '@infrastructure/dtos/home';
import { container, desktopImg, img, mobileImg } from './styles';

export function Advantage({
  data,
}: {
  data: HomeAdvantageType[];
}): React.ReactNode {
  return (
    <div css={container}>
      <img
        src={data[0].desktopImgUrl}
        alt="desktopImgUrl"
        css={css`
          ${img};
          ${desktopImg}
        `}
      />
      <img
        src={data[0].mobileImgUrl}
        alt="mobileImgUrl"
        css={css`
          ${img};
          ${mobileImg}
        `}
      />
    </div>
  );
}
