import { css } from '@emotion/css';
import { FaqTypes } from '@infrastructure/dtos/faq';
import { Title } from '@presentation/components/title';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { breakPoints } from '@presentation/assets/styles/responsive';

export function FAQ({ data }: { data: FaqTypes[] }): React.ReactNode {
  return (
    <div className={container}>
      <Title
        pageTitle="❣️ 자주묻는질문"
        title_1={`궁금증이 해소되지 않으시다면`}
        title_2={`1688-2283으로 문의 부탁드립니다.`}
      />

      <FadeInContent>
        <div className={items}>
          {data.map((d) => (
            <details className={item}>
              <summary>
                <h1>{`${d.question}`}</h1>

                <svg viewBox="0 0 36 36">
                  <path d="M6.68176 11.7443C7.34077 11.0852 8.40923 11.0852 9.06824 11.7443L18 20.676L26.9318 11.7443C27.5908 11.0852 28.6592 11.0852 29.3182 11.7443C29.9773 12.4033 29.9773 13.4717 29.3182 14.1307L19.1932 24.2557C18.5342 24.9148 17.4658 24.9148 16.8068 24.2557L6.68176 14.1307C6.02275 13.4717 6.02275 12.4033 6.68176 11.7443Z" />
                </svg>
              </summary>
              <p>{d.answer}</p>
            </details>
          ))}
        </div>
      </FadeInContent>
    </div>
  );
}

export const container = css``;

export const items = css`
  display: flex;
  flex-direction: column;
  border: 0.1rem solid #eeeeee;
  border-radius: 0.5rem;
  overflow: hidden;
`;

export const item = css`
  position: relative;
  border: 0.2rem solid transparent;
  border-radius: 0.5rem;
  transition: all 0.15s ease;
  overflow: hidden;

  &:nth-of-type(even) {
    background: #f5f5f5;
  }

  &:not(:last-child) {
    p {
      border-bottom: 0.1rem solid #eeeeee;
    }
  }

  summary {
    position: relative;
    list-style: none;
    outline: unset;
    padding: 2rem 2.4rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;

    h1 {
      font-weight: 500;
      font-size: max(1.7rem, 1.2vw);
    }

    svg {
      position: relative;
      width: max(2.4rem, 1vw);
      aspect-ratio: 1 / 1;
      fill: none;
      transition: all 0.15s ease;
    }

    path {
      fill-rule: evenodd;
      clip-rule: evenodd;
      fill: #000000;
    }
  }

  p {
    padding: 2rem 2.4rem;
    background: #ffffff;
    line-height: 160%;
    font-size: max(1.6rem, 1.15vw);
  }

  &[open] {
    background: #2d5af0;
    border-color: #2d5af0;

    summary {
      font-weight: 600;
      color: #ffffff;
    }

    svg {
      transform: scaleY(-1);
    }

    path {
      fill: #ffffff;
    }

    p {
      font-weight: 500;
    }
  }

  &[open]:first-of-type {
    margin-bottom: 2rem;
  }

  &[open]:last-of-type {
    margin-top: 2rem;
  }

  &[open]:not(:first-of-type):not(:last-of-type) {
    margin: 2rem 0;
  }

  @media ${breakPoints.lgDown} {
    &[open]:first-of-type {
      margin-bottom: 1rem;
    }

    &[open]:last-of-type {
      margin-top: 1rem;
    }

    &[open]:not(:first-of-type):not(:last-of-type) {
      margin: 1rem 0;
    }

    summary {
      padding: 1.6rem 1.8rem;
    }

    p {
      padding: 1.6rem 1.8rem;
    }
  }
`;
