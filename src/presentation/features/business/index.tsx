import { Title } from '@presentation/components/title';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { backgroundImage, container, item, items } from './styles';

export function Business(): React.ReactNode {
  return (
    <div className={container}>
      <Title
        pageTitle="💼 사업소개"
        title_1={`최신 기술과 전문 지식을 바탕으로`}
        title_2={`업종별 맞춤형 솔루션을 제공합니다.`}
      />

      <FadeInContent>
        <div className={items}>
          <div className={item}>
            <h1>결제 서비스 관리</h1>
            <img
              src="https://firebasestorage.googleapis.com/v0/b/gcode-landing-web.appspot.com/o/business%2F01.png?alt=media&token=9159debf-2dcf-49d4-90cb-be9110539656"
              alt="image"
              className={backgroundImage}
            />
          </div>

          <div className={item}>
            <h1>유지보수 서비스</h1>
            <img
              src="https://firebasestorage.googleapis.com/v0/b/gcode-landing-web.appspot.com/o/business%2F02.png?alt=media&token=65dff118-851f-4e81-addd-92144e771d91"
              alt="image"
              className={backgroundImage}
            />
          </div>

          <div className={item}>
            <h1>VAN 서비스</h1>
            <img
              src="https://firebasestorage.googleapis.com/v0/b/gcode-landing-web.appspot.com/o/business%2F03.png?alt=media&token=d1912cbe-5f84-470f-89a1-694cc3bf18c5"
              alt="image"
              className={backgroundImage}
            />
          </div>

          <div className={item}>
            <h1>보안 관리 시스템</h1>
            <img
              src="https://firebasestorage.googleapis.com/v0/b/gcode-landing-web.appspot.com/o/business%2F04.png?alt=media&token=8a721966-1a08-4da9-9436-bb7f565231da"
              alt="image"
              className={backgroundImage}
            />
          </div>
        </div>
      </FadeInContent>
    </div>
  );
}
