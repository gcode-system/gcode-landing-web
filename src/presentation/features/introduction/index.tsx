import { COMPANY_NAME } from '@/constants/company';
import { Title } from '@presentation/components/title';
import { TitleType } from '@infrastructure/dtos/common';
import { IntroductionType } from '@infrastructure/dtos/introduction';
import { BusinessType } from '@infrastructure/dtos/business';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { hasIntroductionContent } from './model';
import {
  businessBackgroundImage,
  businessContainer,
  businessItem,
  businessItems,
  introductionBackgroundImage,
  introductionContainer,
  introductionDesc,
  introductionItem,
  introductionItems,
  introductionSub,
} from './styles';

export function Introduction({
  introductionTitle,
  introductionsData,
  businessTitle,
  businessesData,
}: {
  introductionTitle: TitleType;
  introductionsData: IntroductionType[];
  businessTitle: TitleType;
  businessesData: BusinessType[];
}): React.ReactNode {
  const visibleIntroductions = introductionsData.filter(hasIntroductionContent);

  return (
    <>
      <div css={introductionContainer}>
        {introductionTitle && (
          <Title
            pageTitle={businessTitle.pageTitle}
            title_1={introductionTitle.title_1}
            // title_2={introductionTitle.title_2}
            title_2={`${COMPANY_NAME}의 사업을 소개합니다.`}
          />
        )}

        <FadeInContent>
          <div css={introductionItems(visibleIntroductions.length)}>
            {visibleIntroductions.map((d) => (
              <div key={d.id} css={introductionItem}>
                <h1>{d.title}</h1>
                <div css={introductionSub}>
                  <p>{d.subTitle_1}</p>
                  <p>{d.subTitle_2}</p>
                </div>
                <div css={introductionDesc}>
                  <p>{d.desc_1}</p>
                  <p>{d.desc_2}</p>
                </div>

                <img
                  src={d.imgUrl}
                  alt="image"
                  css={introductionBackgroundImage}
                />
              </div>
            ))}
          </div>
        </FadeInContent>
      </div>

      <div css={businessContainer}>
        {businessTitle && (
          <Title
            pageTitle={businessTitle.pageTitle}
            title_1={businessTitle.title_1}
            title_2={businessTitle.title_2}
          />
        )}

        <FadeInContent>
          <div css={businessItems}>
            {businessesData.map((d) => (
              <div key={d.id} css={businessItem}>
                <h1>{d.title}</h1>
                <img src={d.imgUrl} alt="image" css={businessBackgroundImage} />
              </div>
            ))}
          </div>
        </FadeInContent>
      </div>
    </>
  );
}
