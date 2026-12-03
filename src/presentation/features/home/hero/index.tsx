import { introMotionState } from '@application/recoil/IntroMotion';
import { css } from '@emotion/react';
import {
  introMaskHeight,
  mobileIntroScaleUpSize,
} from '@presentation/assets/styles/variables';
import { TmonMonsori } from '@presentation/utils/font';
import { useDeviceSize } from '@presentation/utils/useDeviceSize';
import { useLenis } from '@studio-freight/react-lenis';
import { motion, useAnimation, useMotionValue, Variants } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useRecoilState } from 'recoil';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import {
  chevron,
  container,
  content,
  fluidMessage,
  group,
  intro,
  loader,
  maskSvg,
  message,
  messages,
  zIndexMaxContainer,
} from './styles';

export function Hero({ isMobile }: { isMobile: boolean }): React.ReactNode {
  const [isClient, setIsClient] = useState<boolean>(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const [isParentAnimationComplete, setIsParentAnimationComplete] =
    useState(false);
  const [isEndedIntroMotion, setIsEndedIntroMotion] =
    useRecoilState(introMotionState);
  const { rectPosition, maskRef } = useRectPosition();
  const { deviceWidth } = useDeviceSize();
  const maskMessageHeight = isMobile
    ? `${(introMaskHeight * mobileIntroScaleUpSize * deviceWidth) / 1000}rem`
    : `${(introMaskHeight * deviceWidth) / 1000}rem`;

  const maskAnimationWidth = isMobile ? 120 : 200;
  const maskTransition = [0.645, 0.045, 0.355, 1];

  const maskAnimation: Variants = {
    initial: { width: 0, height: '100%' },
    animate: {
      width: maskAnimationWidth,
      height: '100%',
      transition: {
        delay: 0.25,
        duration: 0.75,
        ease: maskTransition,
      },
    },
  };

  const lenis = useLenis();

  function useRectPosition() {
    const [rectPosition, setRectPosition] = useState({
      x: 0,
      y: 0,
      width: 0,
      height: 0,
    });
    const maskRef = useRef<HTMLDivElement | null>(null);

    const updatePosition = () => {
      if (maskRef.current) {
        const rect = maskRef.current.getBoundingClientRect();

        setRectPosition({
          x: rect.x + rect.width / 2 + 2,
          y: rect.y + rect.height / 2 + 2,
          width: rect.width,
          height: rect.height,
        });
      }
    };

    useEffect(() => {
      updatePosition();
    }, [isParentAnimationComplete]);

    return { rectPosition, maskRef };
  }

  function MaskRect({
    rectPosition,
    isParentAnimationComplete,
  }: {
    rectPosition: { x: number; y: number; width: number; height: number };
    isParentAnimationComplete: boolean;
  }) {
    const width = useMotionValue(rectPosition.width);
    const height = useMotionValue(rectPosition.height);
    const x = useMotionValue(rectPosition.x);
    const y = useMotionValue(rectPosition.y);
    const controls = useAnimation();
    const mounted = useRef(false);

    useEffect(() => {
      x.set(rectPosition.x - rectPosition.width / 2);
      y.set(rectPosition.y - rectPosition.height / 2);
    }, [rectPosition.x, rectPosition.y, rectPosition.width, x, y]);

    useEffect(() => {
      const unsubscribeX = width.on('change', (newWidth) => {
        x.set(rectPosition.x - newWidth / 2);
      });
      const unsubscribeY = height.on('change', (newHeight) => {
        y.set(rectPosition.y - newHeight / 2);
      });

      return () => {
        unsubscribeX();
        unsubscribeY();
      };
    }, [width, height, x, y, rectPosition.x, rectPosition.y]);

    useEffect(() => {
      mounted.current = true;

      if (!isEndedIntroMotion && isParentAnimationComplete && mounted.current) {
        controls.start('animate').then(() => {
          if (isClient && mounted.current) {
            controls
              .start({
                width: window.innerWidth * 2,
                height: window.innerHeight * 2,
                transition: {
                  delay: 0.25,
                  duration: 0.75,
                  ease: [0.32, 0, 0.67, 1],
                },
              })
              .then(() => {
                if (mounted.current) {
                  setIsEndedIntroMotion(true);
                }
              });
          }
        });
      }

      return () => {
        mounted.current = false;
      };
    }, [isClient, controls, isEndedIntroMotion, isParentAnimationComplete]);

    return (
      <motion.rect
        variants={maskAnimation}
        initial="initial"
        animate={controls}
        style={{ x, y, width, height, willChange: 'width, height, transform' }}
        rx={5}
        ry={5}
      />
    );
  }

  const parentVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.35 },
    },
  };

  const childVariants = {
    hidden: { translateY: '100%' },
    visible: {
      translateY: '0%',
      transition: { type: 'linear', duration: 0.35 },
    },
  };

  const handleAnimationComplete = () => {
    setIsParentAnimationComplete(true);
  };

  useEffect(() => {
    if (!lenis) return;

    if (!isEndedIntroMotion) {
      lenis.stop();
      return;
    }

    requestAnimationFrame(() => {
      lenis.resize();
      lenis.start();
    });
  }, [isEndedIntroMotion, lenis]);

  if (!isClient) {
    return <div css={loader}></div>;
  }

  return (
    <div
      css={css`
        ${container};
        ${!isEndedIntroMotion ? zIndexMaxContainer : ''};
      `}
    >
      <div css={content} style={{ clipPath: 'url(#contentMask)' }}>
        <Swiper
          pagination={{
            clickable: true,
            renderBullet: (index, className) =>
              `<span class="${className}">${String(index + 1).padStart(2, '0')}</span>`,
          }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          speed={2500}
          parallax={true}
          watchOverflow={true}
          modules={[Autoplay, Pagination]}
          loop={true}
          className="swiper"
        >
          <SwiperSlide>
            <img
              src="/images/home/hero/desktop/01.png"
              alt="desktop_01"
              className="desktopImage"
            />
            <img
              src="/images/home/hero/mobile/01.png"
              alt="mobile_01"
              className="mobileImage"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/images/home/hero/desktop/02.png"
              alt="desktop_02"
              className="desktopImage"
            />
            <img
              src="/images/home/hero/mobile/02.png"
              alt="mobile_02"
              className="mobileImage"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/images/home/hero/desktop/03.png"
              alt="desktop_03"
              className="desktopImage"
            />
            <img
              src="/images/home/hero/mobile/03.png"
              alt="mobile_03"
              className="mobileImage"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/images/home/hero/desktop/04.png"
              alt="desktop_04"
              className="desktopImage"
            />
            <img
              src="/images/home/hero/mobile/04.png"
              alt="mobile_04"
              className="mobileImage"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/images/home/hero/desktop/05.png"
              alt="desktop_05"
              className="desktopImage"
            />
            <img
              src="/images/home/hero/mobile/05.png"
              alt="mobile_05"
              className="mobileImage"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/images/home/hero/desktop/06.png"
              alt="desktop_06"
              className="desktopImage"
            />
            <img
              src="/images/home/hero/mobile/06.png"
              alt="mobile_06"
              className="mobileImage"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/images/home/hero/desktop/07.png"
              alt="desktop_07"
              className="desktopImage"
            />
            <img
              src="/images/home/hero/mobile/07.png"
              alt="mobile_07"
              className="mobileImage"
            />
          </SwiperSlide>
        </Swiper>
        {/* 
        <video css={videoBackground} autoPlay muted loop>
          <source src="/videos/main/hero/video.mp4"></source>
        </video>
        <div css={blend} />
        */}

        {/* 
        <div css={slogan}>
          <Inner>
            {isEndedIntroMotion ? (
              <SlideInUpText staggerChildren={0.7} delay={0.7}>
                <span>{`외식, 서비스, 유통 모든 업종에 `}</span>
                <span>{`맞춤형 솔루션을 제공합니다.`}</span>
              </SlideInUpText>
            ) : (
              <></>
            )}
          </Inner>
        </div>
        */}

        <div css={chevron}>
          <svg viewBox="0 0 32 32">
            <path d="M29.5647 17.5838C29.8384 17.3473 30 17.0422 30 16.6807C30 15.9589 29.3707 15.4167 28.533 15.4167C28.13 15.4167 27.7593 15.5559 27.4849 15.7782L16.0084 25.8889L4.53114 15.7782C4.25742 15.5559 3.8709 15.4167 3.4837 15.4167C2.64533 15.4167 2.00021 15.9589 2.00021 16.6807C2.00021 17.0422 2.16184 17.3473 2.43556 17.5838L14.9279 28.5834C15.1858 28.8477 15.5888 29 16.0077 29C16.4114 29 16.7821 28.8477 17.0881 28.5834L29.5647 17.5838ZM29.5647 5.18091C29.8384 4.93084 30 4.62566 30 4.2784C30 3.55603 29.3707 3.00078 28.533 3.00078C28.13 3.00078 27.7593 3.13944 27.4849 3.36166L16.0084 13.4724L4.53114 3.36166C4.25742 3.13944 3.8709 3.00019 3.4837 3.00019C3.28796 2.9973 3.09355 3.02839 2.91205 3.0916C2.73055 3.15481 2.56568 3.24886 2.42725 3.36813C2.28882 3.48741 2.17967 3.62947 2.10631 3.78585C2.03294 3.94224 1.99686 4.10975 2.00021 4.2784C2.00007 4.44412 2.03852 4.60818 2.1133 4.76087C2.18808 4.91355 2.29767 5.05175 2.43556 5.16728L14.9279 16.1811C15.1858 16.4448 15.5888 16.5841 16.0077 16.5841C16.4114 16.5841 16.7821 16.4448 17.0881 16.1811L29.5647 5.18091Z" />
          </svg>
        </div>
      </div>

      {!isEndedIntroMotion && (
        <>
          <div style={{ position: 'absolute', height: maskMessageHeight }}>
            <svg css={maskSvg}>
              <defs>
                <clipPath id="contentMask">
                  <MaskRect
                    rectPosition={rectPosition}
                    isParentAnimationComplete={isParentAnimationComplete}
                  />
                </clipPath>
              </defs>
            </svg>
          </div>

          <div css={intro}>
            <motion.ul
              css={messages}
              variants={parentVariants}
              initial="hidden"
              animate="visible"
              onAnimationComplete={handleAnimationComplete}
            >
              <li css={message}>
                <motion.div css={group} variants={childVariants}>
                  <span>
                    <b
                      className={`${TmonMonsori.className} logo_bk`}
                    >{`부·울·경`}</b>
                    {` 사장님들의 `}
                  </span>
                  <span>{`압도적인 선택!`}</span>
                </motion.div>
              </li>

              <li css={message}>
                <motion.div css={group} variants={childVariants}>
                  <span>{`매일 마주하는 `}</span>
                  <span>
                    <b
                      className={`${TmonMonsori.className} logo_bk`}
                    >{`결제시스템,`}</b>
                  </span>
                </motion.div>
              </li>

              <li css={message}>
                <motion.div css={group} variants={childVariants}>
                  <div css={fluidMessage}>
                    <motion.div
                      variants={maskAnimation}
                      initial="initial"
                      animate={isParentAnimationComplete && 'animate'}
                      ref={maskRef}
                    >
                      <span />
                    </motion.div>
                    <span>{`꼭 필요한 `}</span>
                  </div>
                  <span>
                    <b
                      className={`${TmonMonsori.className} logo_bk`}
                    >{`스마트 order,`}</b>
                  </span>
                </motion.div>
              </li>

              <li css={message}>
                <motion.div css={group} variants={childVariants}>
                  <span>
                    <b
                      className={`${TmonMonsori.className} logo_bk`}
                    >{`가장 가까이서 `}</b>
                  </span>
                  <span>{`책임지겠습니다.`}</span>
                </motion.div>
              </li>
            </motion.ul>
          </div>
        </>
      )}
    </div>
  );
}
