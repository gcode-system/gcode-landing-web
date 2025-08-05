import Link from 'next/link';
import { css } from '@emotion/react';
import { useRecoilValue } from 'recoil';
import { hamburgerState } from '@application/recoil/hamburger';
import {
  address,
  company,
  container,
  copyright,
  hiddenContainer,
  info,
  link,
  logo,
  tel,
} from './styles';

export function Footer(): React.ReactNode {
  const isHamburgerOpen = useRecoilValue(hamburgerState);

  return (
    <footer
      css={css`
        ${container};
        ${isHamburgerOpen ? hiddenContainer : ''};
      `}
    >
      <div css={company}>
        <div css={logo}>
          <img src={'/logo_white.png'} />
        </div>

        <div css={tel}>
          <a href="tel:1688-2283">1688-2283</a>
        </div>
      </div>

      <div css={address}>
        <span>주소:</span>
        <ul>
          <li>
            <span>서울시 강남구 광평로 295, 동관동 1518호 (사이룩스 O/T)</span>
          </li>
          <li>
            <span>부산시 부산진구 백양대로 34번길 18-5 지안 B/D 1,2F</span>
          </li>
          <li>
            <span>경남 창원시 성산구 상남동</span>
          </li>
          <li>
            <span>경남 양산시 양주동</span>
          </li>
          <li>
            <span>울산 남구 삼산동</span>
          </li>
          <li>
            <span>경남 김해시 장유동</span>
          </li>
        </ul>
      </div>

      <ul css={info}>
        {/* 
        <li>
          <span>사업자등록번호:</span>
          <span>606-07-52789</span>
        </li>
         */}
        <li>
          <span>대표자:</span>
          <span>고태준</span>
        </li>
        <li>
          <span>이메일:</span>
          <span>
            <a href="mailto:bnksys@naver.com">bnksys@naver.com</a>
          </span>
        </li>
      </ul>

      <ul css={link}>
        <li>
          <Link href={`/policy`}>
            <span>서비스이용약관</span>
          </Link>
        </li>
        <li>
          <Link href={`/privacy`}>
            <span>개인정보취급방침</span>
          </Link>
        </li>
      </ul>

      <p css={copyright}>
        {`Copyright ${new Date().getFullYear()} bnksystem.co.LTD All right reserved.`}
      </p>
    </footer>
  );
}
