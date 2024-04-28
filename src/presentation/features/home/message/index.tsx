import { useEffect, useRef, useState } from 'react';
import { useMedia } from 'react-use';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  blend,
  container,
  desc,
  focusMessage,
  group,
  hiddenSpan,
  image,
  images,
  message,
  messages,
  opacityMessage,
  row,
} from './styles';

export type SpanData = {
  x: number;
  y: number;
  text: string;
};

export function Message(): React.ReactNode {
  const [spanData, setSpanData] = useState<SpanData[]>([]);
  const [activeItem, setActiveItem] = useState<number | null>(null);
  const [isInRange, setIsInRange] = useState<boolean>(false);
  const [startYRatio, setStartYRatio] = useState<number>(0);
  const [endYRatio, setEndYRatio] = useState<number>(0);
  const [heightRatio, setHeightRatio] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const firstSpan = useRef<HTMLSpanElement | null>(null);
  const secondSpan = useRef<HTMLSpanElement | null>(null);
  const thirdSpan = useRef<HTMLSpanElement | null>(null);
  const messageRef = useRef<HTMLDivElement | null>(null);

  const isMobile = useMedia('(max-width: 991px)', false);

  const { scrollYProgress } = useScroll();

  const globalDuration = 0.03;
  const sectionLength = 4;
  const firstMessageAnimationLength = 3;

  const slideInUpStartPoint = startYRatio;
  const slideInUpEndPoint = slideInUpStartPoint + globalDuration;

  const messageOpacityStartPoint =
    startYRatio +
    (heightRatio / sectionLength / firstMessageAnimationLength) * 1;
  const messageOpacityEndPoint = messageOpacityStartPoint + globalDuration;

  const messageTranslateXStartPoint =
    startYRatio +
    (heightRatio / sectionLength / firstMessageAnimationLength) * 2;
  const messageTranslateXEndPoint =
    messageTranslateXStartPoint + globalDuration;

  const firstMessageItemWidthStartPoint =
    startYRatio + (heightRatio / sectionLength) * 1;
  const firstMessageItemWidthEndPoint =
    startYRatio + (heightRatio / sectionLength) * 2;
  const firstMessageItemWidthCenterPoint =
    (firstMessageItemWidthStartPoint + firstMessageItemWidthEndPoint) / 2;

  const secondMessageItemWidthStartPoint =
    startYRatio + (heightRatio / sectionLength) * 2;
  const secondMessageItemWidthEndPoint =
    startYRatio + (heightRatio / sectionLength) * 3;
  const secondMessageItemWidthCenterPoint =
    (secondMessageItemWidthStartPoint + secondMessageItemWidthEndPoint) / 2;

  const thirdMessageItemWidthStartPoint =
    startYRatio + (heightRatio / sectionLength) * 3;
  const thirdMessageItemWidthEndPoint =
    startYRatio + (heightRatio / sectionLength) * 4;
  const thirdMessageItemWidthCenterPoint =
    (thirdMessageItemWidthStartPoint + thirdMessageItemWidthEndPoint) / 2;

  const firstMessageBorderRadiusStartPoint = firstMessageItemWidthStartPoint;
  const firstMessageBorderRadiusEndPoint = firstMessageItemWidthEndPoint;
  const firstMessageBorderRadiusCenterFrontPoint =
    firstMessageItemWidthCenterPoint - globalDuration / 2;
  const firstMessageBorderRadiusCenterEndPoint =
    firstMessageItemWidthCenterPoint + globalDuration / 2;

  const secondMessageBorderRadiusStartPoint = secondMessageItemWidthStartPoint;
  const secondMessageBorderRadiusEndPoint = secondMessageItemWidthEndPoint;
  const secondMessageBorderRadiusCenterFrontPoint =
    secondMessageItemWidthCenterPoint - globalDuration / 2;
  const secondMessageBorderRadiusCenterEndPoint =
    secondMessageItemWidthCenterPoint + globalDuration / 2;

  const thirdMessageBorderRadiusStartPoint = thirdMessageItemWidthStartPoint;
  const thirdMessageBorderRadiusEndPoint = thirdMessageItemWidthEndPoint;
  const thirdMessageBorderRadiusCenterFrontPoint =
    thirdMessageItemWidthCenterPoint - globalDuration / 2;
  const thirdMessageBorderRadiusCenterEndPoint =
    thirdMessageItemWidthCenterPoint + globalDuration / 2;

  const firstDescYStartPoint = startYRatio + (heightRatio / sectionLength) * 1;
  const firstDescYEndPoint = firstDescYStartPoint + globalDuration;
  const firstDescOpacityStartPoint =
    startYRatio + (heightRatio / sectionLength) * 2 - globalDuration;
  const firstDescOpacityEndPoint =
    startYRatio + (heightRatio / sectionLength) * 2;

  const secondDescYStartPoint = startYRatio + (heightRatio / sectionLength) * 2;
  const secondDescYEndPoint = secondDescYStartPoint + globalDuration;
  const secondDescOpacityStartPoint =
    startYRatio + (heightRatio / sectionLength) * 3 - globalDuration;
  const secondDescOpacityEndPoint =
    startYRatio + (heightRatio / sectionLength) * 3;

  const thirdDescYStartPoint = startYRatio + (heightRatio / sectionLength) * 3;
  const thirdDescYEndPoint = thirdDescYStartPoint + globalDuration;
  const thirdDescOpacityStartPoint =
    startYRatio + (heightRatio / sectionLength) * 4 - globalDuration * 2;
  const thirdDescOpacityEndPoint =
    startYRatio + (heightRatio / sectionLength) * 4 - globalDuration;

  const messageContainerTranslateYStartPoint =
    startYRatio +
    (heightRatio / sectionLength / firstMessageAnimationLength) * 3;
  const messageContainerTranslateYCenterFrontPoint =
    messageContainerTranslateYStartPoint + globalDuration;
  const messageContainerTranslateYCenterBackPoint = endYRatio - globalDuration;
  const messageContainerTranslateYEndPoint = endYRatio + globalDuration;

  const companyFoundationYear = 2001;
  const getCurrentYear = () => new Date().getFullYear();
  const careerYears = getCurrentYear() - companyFoundationYear;

  const messageY = useTransform(
    scrollYProgress,
    [slideInUpStartPoint, slideInUpEndPoint],
    ['110%', '0%']
  );
  const opacity = useTransform(
    scrollYProgress,
    [messageOpacityStartPoint, messageOpacityEndPoint],
    [1, 0]
  );
  const firstSpanX = useTransform(
    scrollYProgress,
    [messageTranslateXStartPoint, messageTranslateXEndPoint],
    spanData.length > 0 ? [spanData[0].x, isMobile ? 20 : 120] : [0, 0]
  );
  const secondSpanX = useTransform(
    scrollYProgress,
    [messageTranslateXStartPoint, messageTranslateXEndPoint],
    spanData.length > 1 ? [spanData[1].x, isMobile ? 20 : 120] : [0, 0]
  );
  const thirdSpanX = useTransform(
    scrollYProgress,
    [messageTranslateXStartPoint, messageTranslateXEndPoint],
    spanData.length > 2 ? [spanData[2].x, isMobile ? 20 : 120] : [0, 0]
  );

  const getLeftPosition = (index: number) => {
    switch (index) {
      case 0:
        return firstSpanX;
      case 1:
        return secondSpanX;
      case 2:
        return thirdSpanX;
      default:
        return '0%';
    }
  };

  const messagesY = useTransform(
    scrollYProgress,
    [
      messageContainerTranslateYStartPoint,
      messageContainerTranslateYCenterFrontPoint,
      isMobile
        ? messageContainerTranslateYCenterBackPoint + globalDuration
        : messageContainerTranslateYCenterBackPoint,
      isMobile
        ? messageContainerTranslateYEndPoint + globalDuration
        : messageContainerTranslateYEndPoint,
    ],
    ['0%', isMobile ? '-27%' : '-18%', isMobile ? '-27%' : '-18%', '-86%']
  );

  const firstItemImgWidth = useTransform(
    scrollYProgress,
    [
      firstMessageItemWidthStartPoint,
      firstMessageItemWidthCenterPoint,
      firstMessageItemWidthEndPoint,
    ],
    [
      isMobile ? '90%' : '70%',
      isMobile ? '100%' : '120%',
      isMobile ? '90%' : '90%',
    ]
  );
  const firstItemImgBorderRadius = useTransform(
    scrollYProgress,
    [
      firstMessageBorderRadiusStartPoint,
      firstMessageBorderRadiusCenterFrontPoint,
      firstMessageBorderRadiusCenterEndPoint,
      firstMessageBorderRadiusEndPoint,
    ],
    [isMobile ? 20 : 120, 0, 0, isMobile ? 20 : 120]
  );

  const secondItemImgWidth = useTransform(
    scrollYProgress,
    [
      secondMessageItemWidthStartPoint,
      secondMessageItemWidthCenterPoint,
      secondMessageItemWidthEndPoint,
    ],
    [
      isMobile ? '90%' : '70%',
      isMobile ? '100%' : '120%',
      isMobile ? '90%' : '90%',
    ]
  );
  const secondItemImgBorderRadius = useTransform(
    scrollYProgress,
    [
      secondMessageBorderRadiusStartPoint,
      secondMessageBorderRadiusCenterFrontPoint,
      secondMessageBorderRadiusCenterEndPoint,
      secondMessageBorderRadiusEndPoint,
    ],
    [isMobile ? 20 : 120, 0, 0, isMobile ? 20 : 120]
  );

  const thirdItemImgWidth = useTransform(
    scrollYProgress,
    [
      thirdMessageItemWidthStartPoint,
      thirdMessageItemWidthCenterPoint,
      thirdMessageItemWidthEndPoint,
    ],
    [
      isMobile ? '90%' : '76%',
      isMobile ? '100%' : '120%',
      isMobile ? '100%' : '120%',
    ]
  );
  const thirdItemImgBorderRadius = useTransform(
    scrollYProgress,
    [
      thirdMessageBorderRadiusStartPoint,
      thirdMessageBorderRadiusCenterFrontPoint,
      thirdMessageBorderRadiusCenterEndPoint,
      thirdMessageBorderRadiusEndPoint,
    ],
    [isMobile ? 20 : 120, 0, 0, 0]
  );

  const firstDescY = useTransform(
    scrollYProgress,
    [
      isMobile ? firstDescYStartPoint + globalDuration : firstDescYStartPoint,
      isMobile ? firstDescYEndPoint + globalDuration : firstDescYEndPoint,
    ],
    ['110%', '0%']
  );
  const secondDescY = useTransform(
    scrollYProgress,
    [secondDescYStartPoint, secondDescYEndPoint],
    ['110%', '0%']
  );
  const thirdDescY = useTransform(
    scrollYProgress,
    [thirdDescYStartPoint, thirdDescYEndPoint],
    ['110%', '0%']
  );

  const firstDescOpacity = useTransform(
    scrollYProgress,
    [firstDescOpacityStartPoint, firstDescOpacityEndPoint],
    [1, 0]
  );
  const secondDescOpacity = useTransform(
    scrollYProgress,
    [secondDescOpacityStartPoint, secondDescOpacityEndPoint],
    [1, 0]
  );
  const thirdDescOpacity = useTransform(
    scrollYProgress,
    [
      isMobile
        ? thirdDescOpacityStartPoint + globalDuration
        : thirdDescOpacityStartPoint,
      isMobile
        ? thirdDescOpacityEndPoint + globalDuration
        : thirdDescOpacityEndPoint,
    ],
    [1, 0]
  );

  useEffect(() => {
    const computeRelativePosition = (
      element: HTMLElement,
      messageContainer: HTMLElement
    ) => {
      const elementRect = element.getBoundingClientRect();
      const messageRect = messageContainer.getBoundingClientRect();
      return {
        x: Math.round(elementRect.left - messageRect.left),
        y: Math.round(
          elementRect.top -
            messageRect.top -
            elementRect.height -
            elementRect.height / 10
        ),
      };
    };

    if (messageRef.current) {
      setSpanData(
        [
          { ref: firstSpan, text: firstSpan.current?.textContent ?? '' },
          { ref: secondSpan, text: secondSpan.current?.textContent ?? '' },
          { ref: thirdSpan, text: thirdSpan.current?.textContent ?? '' },
        ]
          .filter((data) => data.ref.current)
          .map((data) => ({
            ...computeRelativePosition(data.ref.current!, messageRef.current!),
            text: data.text,
          }))
      );
    }
  }, []);

  useEffect(() => {
    const checkRange = (value: number) => {
      if (value < startYRatio || value > endYRatio + 0.1) {
        return -1;
      } else if (
        value >= firstMessageItemWidthStartPoint &&
        value < secondMessageItemWidthStartPoint
      ) {
        return 0;
      } else if (
        value >= secondMessageItemWidthStartPoint &&
        value < thirdMessageItemWidthStartPoint
      ) {
        return 1;
      } else if (value >= thirdMessageItemWidthStartPoint) {
        return 2;
      } else {
        return -1;
      }
    };

    const handleScrollChange = (value: number) => {
      const isInRange = value > startYRatio && value < endYRatio + 0.1;
      setIsInRange(isInRange);

      const range = checkRange(value);
      switch (range) {
        case 0:
          setActiveItem(0);
          break;
        case 1:
          setActiveItem(1);
          break;
        case 2:
          setActiveItem(2);
          break;
        default:
          setActiveItem(null);
      }
    };

    const unsubscribe = scrollYProgress.on('change', handleScrollChange);

    return () => unsubscribe();
  }, [
    startYRatio,
    endYRatio,
    firstMessageItemWidthStartPoint,
    secondMessageItemWidthStartPoint,
    thirdMessageItemWidthStartPoint,
  ]);

  const updatePosition = () => {
    const docHeight = document.documentElement.scrollHeight;
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const startY = window.scrollY + rect.top;
      const endY = window.scrollY + rect.bottom;

      const newStartYRatio = startY / docHeight;
      const newEndYRatio = endY / docHeight;

      setStartYRatio(newStartYRatio);
      setEndYRatio(newEndYRatio);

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
    <div className={container} ref={containerRef}>
      <div className={message} ref={messageRef}>
        <motion.div className={row} style={{ opacity }}>
          <motion.div className={group} style={{ y: messageY }}>
            <span ref={firstSpan} className={hiddenSpan}>
              풍부한 업계 경력
            </span>
            <span>을 기반으로</span>
          </motion.div>
        </motion.div>
        <motion.div className={row} style={{ opacity }}>
          <motion.div className={group} style={{ y: messageY }}>
            <span>고성능 장비 및 </span>
            <span ref={secondSpan} className={hiddenSpan}>
              최고의 서비스
            </span>
            <span>를 더해,</span>
          </motion.div>
        </motion.div>
        <motion.div className={row} style={{ opacity }}>
          <motion.div className={group} style={{ y: messageY }}>
            <span ref={thirdSpan} className={hiddenSpan}>
              평생의 파트너
            </span>
            <span>가 되겠습니다.</span>
          </motion.div>
        </motion.div>

        <motion.div className={messages} style={{ y: messagesY }}>
          {spanData.map((data, index) => (
            <motion.div
              key={index}
              className={`${row} ${
                activeItem === index
                  ? focusMessage
                  : isInRange &&
                    scrollYProgress.get() >= firstMessageItemWidthStartPoint
                  ? opacityMessage
                  : ''
              }`}
              style={{
                position: 'absolute',
                left: getLeftPosition(index),
                top: data.y,
              }}
            >
              <motion.div className={group} style={{ y: messageY }}>
                <span>
                  <b>{data.text}</b>
                </span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <div className={desc}>
          <motion.p style={{ y: firstDescY, opacity: firstDescOpacity }}>
            {`${careerYears}년 경력의 노하우를 아낌없이 전수하겠습니다.`}
          </motion.p>
        </div>

        <div className={desc}>
          <motion.p style={{ y: secondDescY, opacity: secondDescOpacity }}>
            {`연중무휴 상담원 대기와 평생 A/S 제공을 약속합니다.`}
          </motion.p>
        </div>

        <div className={desc}>
          <motion.p style={{ y: thirdDescY, opacity: thirdDescOpacity }}>
            {`변치않고 앞으로도 함께 걸어가겠습니다.`}
          </motion.p>
        </div>
      </div>

      <div className={images}>
        <div className={image}>
          <motion.img
            src="https://firebasestorage.googleapis.com/v0/b/toptopday-helper-web.appspot.com/o/home%2Fhero%2Fbackground.png?alt=media&token=60e46f8b-9248-4afe-bc42-21568e5e66e9"
            style={{
              width: firstItemImgWidth,
              borderRadius: firstItemImgBorderRadius,
            }}
          />
          <div className={blend} />
        </div>
        <div className={image}>
          <motion.img
            src="https://firebasestorage.googleapis.com/v0/b/toptopday-helper-web.appspot.com/o/home%2Fhero%2Fbackground.png?alt=media&token=60e46f8b-9248-4afe-bc42-21568e5e66e9"
            style={{
              width: secondItemImgWidth,
              borderRadius: secondItemImgBorderRadius,
            }}
          />
          <div className={blend} />
        </div>
        <div className={image}>
          <motion.img
            src="https://firebasestorage.googleapis.com/v0/b/toptopday-helper-web.appspot.com/o/home%2Fhero%2Fbackground.png?alt=media&token=60e46f8b-9248-4afe-bc42-21568e5e66e9"
            style={{
              width: thirdItemImgWidth,
              borderRadius: thirdItemImgBorderRadius,
            }}
          />
          <div className={blend} />
        </div>
      </div>
    </div>
  );
}
