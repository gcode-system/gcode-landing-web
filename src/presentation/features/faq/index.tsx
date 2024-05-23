import Link from 'next/link';
import { useRouter } from 'next/router';
import { css } from '@emotion/react';
import { TitleType } from '@infrastructure/dtos/common';
import { FaqTypes } from '@infrastructure/dtos/faq';
import { Title } from '@presentation/components/title';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { Empty } from '@presentation/components/empty';
import {
  activeTypeButton,
  container,
  typeButton,
  types,
} from '../product/styles';
import { item, items, withoutBorderItems } from './styles';

interface UniqueType {
  name: string;
  count: number;
}

export function FAQ({
  type,
  title,
  data,
}: {
  type: string;
  title: TitleType;
  data: FaqTypes[];
}): React.ReactNode {
  const router = useRouter();
  const { type: queryType } = router.query;
  const initialType = typeof queryType === 'string' ? queryType : type;
  const sortedData = data.sort((a, b) => a.order - b.order);

  const uniqueTypes = sortedData.reduce<UniqueType[]>((acc, current) => {
    const existingType = acc.find((t) => t.name === current.type);
    if (existingType) {
      existingType.count++;
    } else {
      acc.push({ name: current.type, count: 1 });
    }
    return acc;
  }, []);

  const filteredData = sortedData.filter((d) => d.type === initialType);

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
        {data.length > 0 ? (
          <>
            <div css={types}>
              {uniqueTypes.map(({ name, count }) => (
                <Link
                  href={`/faq?type=${name}`}
                  key={name}
                  css={css`
                    ${typeButton};
                    ${name === initialType ? activeTypeButton : ''};
                  `}
                >
                  <span>{`${name} (${count})`}</span>
                </Link>
              ))}
            </div>
            <div
              css={css`
                ${items};
                ${filteredData.length === 0 ? withoutBorderItems : ''};
              `}
            >
              {filteredData.map((faq) => (
                <details css={item} key={faq.id}>
                  <summary>
                    <h1>{`${faq.question}`}</h1>

                    <svg viewBox="0 0 36 36">
                      <path d="M6.68176 11.7443C7.34077 11.0852 8.40923 11.0852 9.06824 11.7443L18 20.676L26.9318 11.7443C27.5908 11.0852 28.6592 11.0852 29.3182 11.7443C29.9773 12.4033 29.9773 13.4717 29.3182 14.1307L19.1932 24.2557C18.5342 24.9148 17.4658 24.9148 16.8068 24.2557L6.68176 14.1307C6.02275 13.4717 6.02275 12.4033 6.68176 11.7443Z" />
                    </svg>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </>
        ) : (
          <Empty message="😭 등록된 내용이 없습니다." />
        )}
      </FadeInContent>
    </div>
  );
}
