import { TitleType } from '@infrastructure/dtos/common';
import { GreetingType } from '@infrastructure/dtos/greeting';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { Title } from '@presentation/components/title';
import {
  container,
  content,
  editorContent,
  image,
  imageArea,
  imagePlaceholder,
  message,
} from './styles';

export function Greeting({
  title,
  data,
}: {
  title: TitleType | null;
  data: GreetingType;
}): React.ReactNode {
  const mobileImgUrl = data.mobileImgUrl || data.desktopImgUrl;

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
        <div css={content}>
          <div css={imageArea}>
            {data.desktopImgUrl ? (
              <picture>
                {mobileImgUrl && (
                  <source media="(max-width: 991px)" srcSet={mobileImgUrl} />
                )}
                <img
                  src={data.desktopImgUrl}
                  alt={`${title?.pageTitle || '대표인사말'} 대표 이미지`}
                  css={image}
                />
              </picture>
            ) : mobileImgUrl ? (
              <img
                src={mobileImgUrl}
                alt={`${title?.pageTitle || '대표인사말'} 대표 이미지`}
                css={image}
              />
            ) : (
              <div css={imagePlaceholder} aria-hidden="true" />
            )}
          </div>

          <div css={message}>
            <div
              css={editorContent}
              dangerouslySetInnerHTML={{ __html: data.content }}
            />
          </div>
        </div>
      </FadeInContent>
    </div>
  );
}
