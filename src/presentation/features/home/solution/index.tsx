import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useScroll } from 'framer-motion';
import { css } from '@emotion/react';
// import { useLenis } from '@studio-freight/react-lenis';
import { HomeSolutionType } from '@infrastructure/dtos/home';
import { SectionTitle } from '@presentation/components/sectionTitle';
import { container, content, item } from './styles';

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
        title="지코드시스템 소개"
        desc_1="매년 오르는 인건비와 운영비를"
        desc_2="절감하는 제품의 탁월한 선택은 바로 여기"
        href="/introduction"
      />

      <div
        ref={contentRef}
        css={content}
        className={isActive ? `active` : ``}
        // onMouseOver={handleMouseOver}
      >
        {data.map((itemData) => {
          if (itemData.title === '스탬프/포인트적립') return null;

          return (
            <Link
              key={itemData.id}
              href={itemData.href ? itemData.href : `/`}
              css={item}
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
    </div>
  );
}
