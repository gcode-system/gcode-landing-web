import { Title } from '@presentation/components/title';
import { TitleType } from '@infrastructure/dtos/common';
import { IntroductionType } from '@infrastructure/dtos/introduction';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { backgroundImage, container, desc, item, items, sub } from './styles';

export function Introduction({
  title,
  data,
}: {
  title: TitleType;
  data: IntroductionType[];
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
