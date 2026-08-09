import { COMPANY_NAME } from '@/constants/company';
import { hamburgerState } from '@application/recoil/hamburger';
import { css } from '@emotion/react';
import Link from 'next/link';
import { useRecoilValue } from 'recoil';
import {
  address,
  container,
  copyright,
  footerContainer,
  hiddenContainer,
  info,
  inquiry,
  inquiryMessage,
  inquiryTels,
  link,
  logo,
  navs,
} from './styles';

export function Footer(): React.ReactNode {
  const isHamburgerOpen = useRecoilValue(hamburgerState);

  return (
    <>
      <div css={inquiry}>
        <div css={inquiryMessage}>
          <img src="/images/common/footer/tel.png" alt="tel" />
          <p>
            <strong>{COMPANY_NAME}</strong>에게 궁금한 점이 있으신가요?
          </p>
        </div>
        <div css={inquiryTels}>
          <a target="_blank" href="tel:1688-2283">
            <p>신규문의</p>
            <div>
              <span>1688</span>
              <span>·</span>
              <span>2283</span>
            </div>
          </a>
          <div className="division" />
          <a target="_blank" href="tel:1688-4388">
            <p>고객센터</p>
            <div>
              <span>1688</span>
              <span>·</span>
              <span>4388</span>
            </div>
          </a>
        </div>
      </div>

      <footer
        css={css`
          ${footerContainer};
          ${isHamburgerOpen ? hiddenContainer : ''};
        `}
      >
        <div css={container}>
          <img css={logo} src="/logo.png" alt={`${COMPANY_NAME} 로고`} />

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
              <span>이메일:</span>
              <span>
                <a href="mailto:gcode4388@naver.com">gcode4388@naver.com</a>
              </span>
            </li>
            <li>
              <span>제휴문의:</span>
              <span>
                <a href="mailto:gcodehq@gmail.com">gcodehq@gmail.com</a>
              </span>
            </li>
          </ul>

          <ul css={link}>
            <li>
              <Link href="/policy">
                <span>서비스이용약관</span>
              </Link>
            </li>
            <li>
              <Link href="/privacy">
                <span>개인정보취급방침</span>
              </Link>
            </li>
          </ul>

          <div css={copyright}>
            <p>
              {`Copyright ${new Date().getFullYear()} ${COMPANY_NAME}.co.LTD All right reserved.`}
            </p>

            <div css={navs}>
              <Link target="_blank" href={`/`}>
                <img src="/images/common/footer/blog.png" alt="blog" />
              </Link>
              <Link target="_blank" href={`/`}>
                <img src="/images/common/footer/youtube.png" alt="youtube" />
              </Link>
              <Link target="_blank" href={`/`}>
                <img src="/images/common/footer/insta.png" alt="insta" />
              </Link>
              <Link target="_blank" href={`/`}>
                <img src="/images/common/footer/channel.png" alt="channel" />
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
