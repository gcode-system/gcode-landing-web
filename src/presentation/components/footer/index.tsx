import Link from 'next/link';
import NextImage from 'next/image';
import { useRecoilValue } from 'recoil';
import { hamburgerState } from '@application/recoil/hamburger';
import {
  address,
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
    <footer className={`${container} ${isHamburgerOpen && hiddenContainer}`}>
      <div className={logo}>
        <NextImage src={'/logo.svg'} alt={''} fill />
      </div>

      <div className={tel}>
        <a href="tel:1688-2283">1688-2283</a>
      </div>

      <ul className={info}>
        <li>
          <span>사업자등록증:</span>
          <span>000-00-00000</span>
        </li>
        <li>
          <span>대표자:</span>
          <span>고태준</span>
        </li>
        <li>
          <span>팩스:</span>
          <span>051-315-4606</span>
        </li>
        <li>
          <span>이메일:</span>
          <span>cardpos@naver.com</span>
        </li>
      </ul>

      <div className={address}>
        <span>주소:</span>
        <ul>
          <li>
            <span>
              서울 강남구 광평로 295, 동관동 15층 1518호(수서동, 사이룩스
              오피스텔)
            </span>
          </li>
          <li>
            <span>부산광역시 부산진구 백양대로 34번길 18-5</span>
          </li>
          <li>
            <span>경남 창원시 성산구 상남동 070-8195-8969</span>
          </li>
          <li>
            <span>경남 양산시 양주동 070-8195-3691</span>
          </li>
          <li>
            <span>울산 남구 삼산동 070-8195-3335</span>
          </li>
          <li>
            <span>경남 김해시 장유동 070-8195-9118</span>
          </li>
        </ul>
      </div>

      <ul className={link}>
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

      <p className={copyright}>
        {`Copyright ${new Date().getFullYear()} gcodesystem.co.LTD All right reserved.`}
      </p>
    </footer>
  );
}
