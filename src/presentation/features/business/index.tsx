import { Title } from '@presentation/components/title';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { backgroundImage, container, item, items } from './styles';

export function Business(): React.ReactNode {
  return (
    <div css={container}>
      <Title
        pageTitle="💼 사업소개"
        title_1={`최신 기술과 전문 지식을 바탕으로`}
        title_2={`업종별 맞춤형 솔루션을 제공합니다.`}
      />

      <FadeInContent>
        <div css={items}>
          <div css={item}>
            <h1>결제 서비스 관리</h1>
            <img
              src="https://firebasestorage.googleapis.com/v0/b/gcode-system-web.appspot.com/o/business%2F01.png?alt=media&token=9789f2aa-8adc-44db-a4f7-6247ea2e34e9"
              alt="image"
              css={backgroundImage}
            />
          </div>

          <div css={item}>
            <h1>유지보수 서비스</h1>
            <img
              src="https://firebasestorage.googleapis.com/v0/b/gcode-system-web.appspot.com/o/business%2F02.png?alt=media&token=101b7534-72fe-45a7-816d-e55994dcf56e"
              alt="image"
              css={backgroundImage}
            />
          </div>

          <div css={item}>
            <h1>VAN 서비스</h1>
            <img
              src="https://firebasestorage.googleapis.com/v0/b/gcode-system-web.appspot.com/o/business%2F03.png?alt=media&token=f59a6672-3678-4375-9765-95856b89aefc"
              alt="image"
              css={backgroundImage}
            />
          </div>

          <div css={item}>
            <h1>보안 관리 시스템</h1>
            <img
              src="https://firebasestorage.googleapis.com/v0/b/gcode-system-web.appspot.com/o/business%2F04.png?alt=media&token=e52c8c0e-2071-46c5-8bb7-895b41fe3f21"
              alt="image"
              css={backgroundImage}
            />
          </div>
        </div>
      </FadeInContent>
    </div>
  );
}
