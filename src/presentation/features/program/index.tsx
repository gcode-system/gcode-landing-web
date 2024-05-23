import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { css } from '@emotion/react';
import { TitleType } from '@infrastructure/dtos/common';
import { ProgramTypes } from '@infrastructure/dtos/program';
import { Title } from '@presentation/components/title';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { Empty } from '@presentation/components/empty';
import {
  activeTypeButton,
  container,
  typeButton,
  types,
} from '../product/styles';
import { content } from './styles';

export function Program({
  type,
  title,
  data,
}: {
  type: string;
  title: TitleType;
  data: ProgramTypes[];
}): React.ReactNode {
  const router = useRouter();
  const { type: queryType } = router.query;
  const initialType = typeof queryType === 'string' ? queryType : type;
  const [activeTypes, setActiveTypes] = useState<string[]>([initialType]);

  useEffect(() => {
    if (typeof queryType === 'string' && !activeTypes.includes(queryType)) {
      setActiveTypes([queryType]);
    }
  }, [queryType]);

  const sortedData = data.sort((a, b) => a.order - b.order);

  const uniqueTypes = Array.from(new Set(data.map((d) => d.type)));
  const filteredData = sortedData.filter((d) => activeTypes.includes(d.type));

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
        {data.length > 0 && (
          <div css={types}>
            {uniqueTypes.map((uniqueType) => {
              const program = data.find((d) => d.type === uniqueType);
              const title = program ? program.title : uniqueType;

              return (
                <Link
                  href={`/program?type=${uniqueType}`}
                  key={uniqueType}
                  css={css`
                    ${typeButton};
                    ${activeTypes.includes(uniqueType) ? activeTypeButton : ''};
                  `}
                >
                  <span>{title}</span>
                </Link>
              );
            })}
          </div>
        )}

        {filteredData.length > 0 ? (
          <div css={content}>
            <img src={filteredData[0].imgUrl} alt="image" />
          </div>
        ) : (
          <Empty message="😭 등록된 제품이 없습니다." />
        )}
      </FadeInContent>
    </div>
  );
}
