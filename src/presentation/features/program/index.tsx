import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { css } from '@emotion/react';
import { ProgramTypes } from '@infrastructure/dtos/program';
import { getTypeTitle } from '@presentation/utils/getTypeTitle';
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
  data,
}: {
  type: string;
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
      <Title
        pageTitle="⚙️ 프로그램소개"
        title_1={`풍부한 경험을 바탕으로 차별화된`}
        title_2={`기술력과 전문성을 제공하겠습니다.`}
      />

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
