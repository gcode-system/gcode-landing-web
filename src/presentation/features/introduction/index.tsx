import { Title } from '@presentation/components/title';
import { IntroductionType } from '@infrastructure/dtos/introduction';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { backgroundImage, container, desc, item, items, sub } from './styles';

export function Introduction({
  data,
}: {
  data: IntroductionType[];
}): React.ReactNode {
  return (
    <div css={container}>
      <Title
        pageTitle="👋 지코드소개"
        title_1={`여러분의 성공 파트너!`}
        title_2={`지코드시스템을 소개합니다.`}
      />

      <FadeInContent>
        <div css={items}>
          {data.map((d) => (
            <div key={d.id} css={item}>
              <h1>{d.title}</h1>
              <div css={sub}>
                <p>{d.subTitle_1}</p>
                <p>{d.subTitle_2}</p>
              </div>
              <div css={desc}>
                <p>{d.desc_1}</p>
                <p>{d.desc_2}</p>
              </div>

              <img src={d.imgUrl} alt="image" css={backgroundImage} />
            </div>
          ))}
        </div>
      </FadeInContent>
    </div>
  );
}
