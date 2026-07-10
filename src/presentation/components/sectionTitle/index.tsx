import Link from 'next/link';
import { SectionTitleProps } from './types';
import { container, desc, link } from './styles';
import { Freesentation } from '@/pages/_app';

export function SectionTitle(props: SectionTitleProps): React.ReactNode {
  const { title, desc_1, desc_2, desc_3, href = '/' } = props;

  return (
    <div css={container} className={Freesentation.className}>
      <Link href={href} css={link}>
        <h1>{title}</h1>
        <svg viewBox="0 0 24 24">
          <path d="M6 6H18M18 6V18M18 6L6 18" />
        </svg>
      </Link>

      <div css={desc}>
        {desc_1 && <span>{desc_1}</span>}
        {desc_2 && <span>{desc_2}</span>}
        {desc_3 && <span>{desc_3}</span>}
      </div>
    </div>
  );
}
