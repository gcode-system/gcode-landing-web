import { TitleType } from '@infrastructure/dtos/common';
import { BusinessType } from '@infrastructure/dtos/business';
import { Title } from '@presentation/components/title';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { backgroundImage, container, item, items } from './styles';

export function Business({
  title,
  data,
}: {
  title: TitleType;
  data: BusinessType[];
}): React.ReactNode {
  return (
    <div css={container}>
      {title && (
        <Title
          pageTitle={title.pageTitle}
          title_1={title.title_1}
          title_2={title.title_2}
        />
      )}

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
