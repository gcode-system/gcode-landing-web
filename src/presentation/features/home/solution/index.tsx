import { COMPANY_NAME } from '@/constants/company';
import { useScroll } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
// import { useLenis } from '@studio-freight/react-lenis';
import { HomeSolutionType } from '@infrastructure/dtos/home';
import { SectionTitle } from '@presentation/components/sectionTitle';
import { container, content, item, row } from './styles';

export function Solution({
  isMobile,
  data,
}: {
  isMobile: boolean;
  data: HomeSolutionType[];
}): React.ReactNode {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [startYRatio, setStartYRatio] = useState<number>(0);
  const [heightRatio, setHeightRatio] = useState<number>(0);
  const contentRef = useRef<HTMLDivElement | null>(null);
  // const lenis = useLenis();
  const { scrollYProgress } = useScroll();

  /* 
  let debounceTimer: NodeJS.Timeout;
  const handleMouseOver = () => {
    if (debounceTimer) clearTimeout(debounceTimer);

    debounceTimer = setTimeout(() => {
      if (!isMobile && lenis && contentRef.current) {
        const rect = contentRef.current.getBoundingClientRect();
        const absoluteTop = rect.top + window.scrollY;

        lenis.scrollTo(absoluteTop);
      }
    }, 300);
  };
   */

  const chunkedData = data
    .filter((itemData) => itemData.title !== '스탬프/포인트적립')
    .reduce<HomeSolutionType[][]>((acc, curr, idx) => {
      const chunkIndex = Math.floor(idx / 4);
      if (!acc[chunkIndex]) acc[chunkIndex] = [];
      acc[chunkIndex].push(curr);
      return acc;
    }, []);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (value) => {
      if (startYRatio === 0) return;

      const animationStartPoint = isMobile
        ? startYRatio - heightRatio / 2
        : startYRatio - heightRatio;

      if (!isActive && value >= animationStartPoint) {
        setIsActive(true);
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress, isActive, startYRatio]);

  const updatePosition = () => {
    const docHeight = document.documentElement.scrollHeight;
    if (contentRef.current) {
      const rect = contentRef.current.getBoundingClientRect();
      const startY = window.scrollY + rect.top;
      const endY = window.scrollY + rect.bottom;

      const newStartYRatio = startY / docHeight;
      const newEndYRatio = endY / docHeight;

      setStartYRatio(newStartYRatio);
      setHeightRatio(newEndYRatio - newStartYRatio);
    }
  };

  useEffect(() => {
    updatePosition();
    window.addEventListener('resize', updatePosition);

    return () => {
      window.removeEventListener('resize', updatePosition);
    };
  }, []);

  return (
    <div css={container}>
      <SectionTitle
        title={`${COMPANY_NAME} 라인업`}
        desc_1={`매년 오르는 인건비와 매장 운영비, ${COMPANY_NAME}이 확실한 해답입니다.`}
        desc_2="효율은 높이고 부담은 줄이는 업종별 맞춤형 결제 솔루션"
        href="/introduction"
      />

      <div ref={contentRef} css={content} className={isActive ? `active` : ``}>
        {chunkedData.map((group, groupIdx) => (
          <div key={groupIdx} css={row}>
            {group.map((itemData, itemIdx) => {
              const globalIndex = groupIdx * 4 + itemIdx;
              return (
                <Link
                  key={itemData.id}
                  href={itemData.href ? itemData.href : `/`}
                  css={item}
                  style={{
                    animationDelay: isActive
                      ? `${globalIndex * 0.3}s`
                      : undefined,
                  }}
                >
                  <div>
                    <span>{itemData.type}</span>
                    <h1>{itemData.title}</h1>
                    <ul>
                      <li>
                        <p>{itemData.desc}</p>
                      </li>
                    </ul>
                  </div>
                  <img src={itemData.imgUrl} alt={itemData.title} />
                </Link>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
