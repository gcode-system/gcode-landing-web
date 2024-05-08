import { CaseType } from '@infrastructure/dtos/case';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { PrevButton } from '@presentation/components/prevButton';
import { Title } from '@presentation/components/title';
import { container, content } from './styles';

export function Story({ data }: { data: CaseType }): JSX.Element {
  return (
    <div className={container}>
      <PrevButton />

      <Title title_1={data.title} title_2={`이야기를 소개합니다.`} />

      <FadeInContent>
        <div className={content}>
          <img src={data.thumbnailUrl} alt="storyImage" />
        </div>
      </FadeInContent>
    </div>
  );
}
