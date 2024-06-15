import { useEffect, useRef, useState } from 'react';
import { useMedia } from 'react-use';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  HomeMessageHeroType,
  HomeMessageType,
} from '@infrastructure/dtos/home';
import {
  blend,
  container,
  desc,
  group,
  image,
  images,
  message,
  row,
  title,
} from './styles';

export function Message({
  heroData,
  messageData,
}: {
  heroData: HomeMessageHeroType[];
  messageData: HomeMessageType[];
}): React.ReactNode {
  const [startYRatio, setStartYRatio] = useState<number>(0);
  const [endYRatio, setEndYRatio] = useState<number>(0);
  const [heightRatio, setHeightRatio] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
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

  const messageY = useTransform(
    scrollYProgress,
    [
      slideInUpStartPoint,
      slideInUpEndPoint,
      firstMessageItemWidthStartPoint - globalDuration,
      firstMessageItemWidthStartPoint,
    ],
    ['110%', '0%', '0%', '-110%']
  );
  const opacity = useTransform(
    scrollYProgress,
    [
      firstMessageItemWidthStartPoint - globalDuration,
      firstMessageItemWidthStartPoint,
    ],
    [1, 0]
  );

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
    <div css={container} ref={containerRef}>
      <div css={message} ref={messageRef}>
        <motion.div css={row} style={{ opacity }}>
          <motion.div css={group} style={{ y: messageY }}>
            <span>
              {heroData[0].message_1}
              <b>{heroData[0].message_2}</b>
            </span>
          </motion.div>
        </motion.div>
        <motion.div css={row} style={{ opacity }}>
          <motion.div css={group} style={{ y: messageY }}>
            <span>
              <b>{heroData[1].message_1}</b>
              {heroData[1].message_2}
            </span>
          </motion.div>
        </motion.div>
        <motion.div css={row} style={{ opacity }}>
          <motion.div css={group} style={{ y: messageY }}>
            <span>
              <b>{heroData[2].message_1}</b>
              {heroData[2].message_2}
            </span>
          </motion.div>
        </motion.div>

        <div css={title}>
          <motion.p style={{ y: firstDescY, opacity: firstDescOpacity }}>
            {messageData[0].title}
          </motion.p>
        </div>

        <div css={title}>
          <motion.p style={{ y: secondDescY, opacity: secondDescOpacity }}>
            {messageData[1].title}
          </motion.p>
        </div>

        <div css={title}>
          <motion.p style={{ y: thirdDescY, opacity: thirdDescOpacity }}>
            {messageData[2].title}
          </motion.p>
        </div>

        <div css={desc}>
          <motion.p style={{ y: firstDescY, opacity: firstDescOpacity }}>
            {messageData[0].message}
          </motion.p>
        </div>

        <div css={desc}>
          <motion.p style={{ y: secondDescY, opacity: secondDescOpacity }}>
            {messageData[1].message}
          </motion.p>
        </div>

        <div css={desc}>
          <motion.p style={{ y: thirdDescY, opacity: thirdDescOpacity }}>
            {messageData[2].message}
          </motion.p>
        </div>
      </div>

      <div css={images}>
        <div css={image}>
          <motion.img
            src={messageData[0].imgUrl}
            style={{
              width: firstItemImgWidth,
              borderRadius: firstItemImgBorderRadius,
            }}
          />
          <div css={blend} />
        </div>
        <div css={image}>
          <motion.img
            src={messageData[1].imgUrl}
            style={{
              width: secondItemImgWidth,
              borderRadius: secondItemImgBorderRadius,
            }}
          />
          <div css={blend} />
        </div>
        <div css={image}>
          <motion.img
            src={messageData[2].imgUrl}
            style={{
              width: thirdItemImgWidth,
              borderRadius: thirdItemImgBorderRadius,
            }}
          />
          <div css={blend} />
        </div>
      </div>
    </div>
  );
}
