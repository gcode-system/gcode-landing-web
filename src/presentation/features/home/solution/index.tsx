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
        title="지코드시스템 소개"
        desc_1="시작을 위한 탁월한 선택!"
        desc_2="고객과 함께 꾸준히 성장해온"
        desc_3="지코드시스템의 서비스를 소개합니다."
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
