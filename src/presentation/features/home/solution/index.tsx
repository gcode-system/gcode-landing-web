import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useScroll } from 'framer-motion';
import { isMobile } from 'react-device-detect';
import { useLenis } from '@studio-freight/react-lenis';
import { SolutionType } from '@infrastructure/dtos/home';
import { SectionTitle } from '@presentation/components/sectionTitle';
import { container, content, item } from './styles';

const animationStartYPoint = 0.6;

export function Solution({ data }: { data: SolutionType[] }): React.ReactNode {
  const [isActive, setIsActive] = useState<boolean>(false);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll();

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

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (value) => {
      if (!isActive && value >= animationStartYPoint) {
        setIsActive(true);
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress, isActive]);

  return (
    <div className={container}>
      <SectionTitle
        title="청맥인사"
        desc_1="부산 부산진구 중앙대로 716-1"
        desc_2="지하 1층 ~ 지상 6층 (부전동)"
        desc_3="* 주차는 건물 지하주차장에 하실 수 있습니다."
      />

      <div
        ref={contentRef}
        className={`${content} ${isActive ? 'active' : ''}`}
        // temp onMouseEnter={handleMouseOver}
      >
        {data.map((itemData) => (
          <Link key={itemData.id} href={`/`} className={item}>
            <div>
              <span>{itemData.type}</span>
              <h1>{itemData.title}</h1>
              <ul>
                <li>{itemData.desc}</li>
              </ul>
            </div>
            <img src={itemData.imgUrl} alt={itemData.title} />
          </Link>
        ))}
      </div>
    </div>
  );
}
