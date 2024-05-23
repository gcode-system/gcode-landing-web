import { BusinessType } from '@infrastructure/dtos/business';
import { Title } from '@presentation/components/title';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { backgroundImage, container, item, items } from './styles';

export function Business({ data }: { data: BusinessType[] }): React.ReactNode {
  return (
    <div css={container}>
      <Title
        pageTitle="💼 사업소개"
        title_1={`최신 기술과 전문 지식을 바탕으로`}
        title_2={`업종별 맞춤형 솔루션을 제공합니다.`}
      />

      <FadeInContent>
        <div css={items}>
          {data.map((d) => (
            <div key={d.id} css={item}>
              <h1>{d.title}</h1>
              <img src={d.imgUrl} alt="image" css={backgroundImage} />
            </div>
          ))}
        </div>
      </FadeInContent>
    </div>
  );
}
