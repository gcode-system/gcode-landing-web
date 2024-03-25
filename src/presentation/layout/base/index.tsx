import { useRecoilValue } from 'recoil';
import { HamburgerState } from '@application/recoil/hamburger';
import { Header } from '@presentation/components/header';
import { MobileNavs } from '@presentation/components/nav/mobile';
import { Footer } from '@presentation/components/footer';
import { BaseLayoutProps } from './types';
import {
  container,
  containerWithPaddingTop,
  main,
  mainTranslate,
} from './styles';

/* 
섹션 1.
애니메이션으로 한 눈에 시선을 집중시키고
로고 부각으로인한 아이덴티티 전달 및 간단한 슬로건 전달
-> 창업의 시작과 성장을 위한 선택
# 아임웹 참고

섹션 1-2.
지코드가 걸어온 길을 소개할게요.
* 누적가맹점 120,000 * 풍부한 업계 경력 20 * 매월 신규 설치 30곳 이상

섹션 3. 핵심적인 질문으로 호기심 유발
-> 수많은 사장님들은 왜 지코드로 시작할까요? 우리는 사장님만의 브랜드를 만들 수 있도록 돕습니다.

섹션 4. 지코드의 제품을 소개합니다.

섹션 5. 지코드와 함께하는 가맹점을 소개합니다. * 더보기 버튼

섹션 6. 섹션 2, 3에서 소개했던 내용 기반으로 조작된 리뷰를 marquee로 동적으로 표현.
* 후기 디자인 제작 필요.
 */

export function BaseLayout(props: BaseLayoutProps) {
  const {
    usePaddingTop = true,
    useHeader = true,
    useFooter = true,
    children,
  } = props;
  const isHamburgerOpen = useRecoilValue(HamburgerState);

  return (
    <div
      className={`${container} ${usePaddingTop ? containerWithPaddingTop : ''}`}
    >
      {useHeader && <Header />}

      {isHamburgerOpen && <MobileNavs />}

      <div className={`${main} ${isHamburgerOpen ? mainTranslate : ''}`}>
        {children}
      </div>

      {useFooter && <Footer />}
    </div>
  );
}
