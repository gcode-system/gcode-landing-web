import { COMPANY_NAME } from '@/constants/company';
import { hamburgerState } from '@application/recoil/hamburger';
import { css } from '@emotion/react';
import Link from 'next/link';
import { useRecoilValue } from 'recoil';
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
          <img src={'/logo.png'} />
        </div>

        <div css={tel}>
          <a href="tel:1688-2283">
            <span>· 신규문의: </span>
            <span>1688-2283</span>
          </a>
          <a href="tel:1688-4388">
            <span>· 고객센터: </span>
            <span>1688-4388</span>
          </a>
        </div>
      </div>

      <div css={address}>
        <span>
          <b>본 사:</b>
        </span>
        <ul>
          <li>
            <span>부산시 부산진구 백양대로 34번길 18-5 지안 B/D 1,2F</span>
          </li>
        </ul>
      </div>

      <div css={address} className="tiny">
        <span>
          <b>서울지사:</b>
        </span>
        <ul>
          <li>
            <span>
              서울시 강남구 광평로 295 동관동 1315호 (사이룩스 오피스텔)
            </span>
          </li>
        </ul>
      </div>

      <div css={address} className="tiny center">
        <span>
          <b>지정센터:</b>
        </span>

        <ul>
          <li>
            <span>양산센터(양주동)</span>
          </li>
          <li>
            <span>울산센터(삼산동)</span>
          </li>
          <li>
            <span>김해센터(장유동)</span>
          </li>
          <li>
            <span>창원센터(상남동)</span>
          </li>
        </ul>
      </div>

      <ul css={info}>
        <li>
          <span>대표자:</span>
          <span>고태준</span>
        </li>
        <li>
          <span>사업자번호:</span>
          <span>606-07-52789</span>
        </li>
        <li>
          <span>이메일:</span>
          <span>
            <a href="mailto:gcodehq@gmail.com">gcodehq@gmail.com</a>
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
        {`Copyright ${new Date().getFullYear()} ${COMPANY_NAME}.co.LTD All right reserved.`}
      </p>
    </footer>
  );
}
