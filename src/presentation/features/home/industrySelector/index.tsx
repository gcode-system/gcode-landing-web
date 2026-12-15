import { industryLink, sortIndustryTypes } from '@/application/industry/model';
import type { ProductTypeRenewType } from '@/infrastructure/dtos/product_type_renew';
import { css } from '@emotion/react';
import { breakPoints } from '@presentation/assets/styles/responsive';
import Link from 'next/link';

export function IndustrySelector({ types }: { types: ProductTypeRenewType[] }) {
  if (!types.length) return null;
  return (
    <section css={section} aria-labelledby="home-industry-title">
      <h2 id="home-industry-title">어떤 매장을 운영하시나요?</h2>
      <nav css={list} aria-label="업종 바로가기">
        {sortIndustryTypes(types).map((type) => (
          <Link key={type.id} href={industryLink(type.type)}>
            {type.title}
          </Link>
        ))}
      </nav>
    </section>
  );
}

const section = css`
  margin: 0 auto;
  max-width: 128rem;
  padding: 16.4rem 6.4rem 2.8rem;
  text-align: center;
  background: #fff;

  h2 {
    font-size: 4.8rem;
    font-weight: 600;
  }

  @media ${breakPoints.lgDown} {
    padding: 10.4rem 3.2rem 3.6rem;

    h2 {
      font-size: 3.2rem;
    }
  }
`;
const list = css`
  max-width: 90rem;
  margin: 4.8rem auto 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.4rem;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 5.6rem;
    max-width: 100%;
    padding: 1.8rem 3.6rem;
    border-radius: 20rem;
    background: #f3f4f6;
    color: #616b78;
    font-size: clamp(1.8rem, 1.2vw, 2.4rem);
    font-weight: 600;
    word-break: keep-all;
    overflow-wrap: anywhere;
    transition:
      background 0.15s,
      color 0.15s;
    &:hover,
    &:focus-visible {
      background: #2d5af0;
      color: #fff;
    }
  }

  @media ${breakPoints.lgDown} {
    margin-top: 3.2rem;
    gap: 1.2rem;

    a {
      min-width: 0;
      min-height: 4.6rem;
      padding: 1.6rem 2.8rem;
    }
  }
`;
