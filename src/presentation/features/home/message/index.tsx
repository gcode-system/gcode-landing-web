import { useEffect, useRef, useState } from 'react';
import { isMobile } from 'react-device-detect';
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

const slideInUpStartPoint = 0.09;
const slideInUpEndPoint = 0.12;

const messageOpacityStartPoint = 0.14;
const messageOpacityEndPoint = 0.17;

const messageTranslateXStartPoint = 0.19;
const messageTranslateXEndPoint = 0.23;

const messageContainerTranslateYStartPoint = 0.25;
const messageContainerTranslateYCenterFrontPoint = 0.28;
const messageContainerTranslateYCenterBackPoint = 0.68;
const messageContainerTranslateYEndPoint = 0.78;

const messageObjectGap = 0.14;
const messagePointGap = 0.11;

const firstMessageItemWidthStartPoint = 0.24;
const firstMessageItemWidthCenterPoint =
  firstMessageItemWidthStartPoint + messagePointGap;
const firstMessageItemWidthEndPoint =
  firstMessageItemWidthCenterPoint + messagePointGap;

const secondMessageItemWidthStartPoint =
  firstMessageItemWidthStartPoint + messageObjectGap;
const secondMessageItemWidthCenterPoint =
  secondMessageItemWidthStartPoint + messagePointGap;
const secondMessageItemWidthEndPoint =
  secondMessageItemWidthCenterPoint + messagePointGap;

const thirdMessageItemWidthStartPoint =
  secondMessageItemWidthStartPoint + messageObjectGap;
const thirdMessageItemWidthCenterPoint =
  thirdMessageItemWidthStartPoint + messagePointGap;
const thirdMessageItemWidthEndPoint =
  thirdMessageItemWidthCenterPoint + messagePointGap;

const dummyMEssageItemWidthStartPoint =
  thirdMessageItemWidthStartPoint + messageObjectGap;

const messageBorderRadiusGap = 0.04;
const messageBorderRadiusStop = 0.12;
const messageBorderRadiusObjectGap = 0.1;

const firstMessageBorderRadiusStartPoint = 0.26;
const firstMessageBorderRadiusCenterFrontPoint =
  firstMessageBorderRadiusStartPoint + messageBorderRadiusGap;
const firstMessageBorderRadiusCenterEndPoint =
  firstMessageBorderRadiusCenterFrontPoint + messageBorderRadiusStop;
const firstMessageBorderRadiusEndPoint =
  firstMessageBorderRadiusCenterEndPoint + messageBorderRadiusGap;

const secondMessageBorderRadiusStartPoint =
  firstMessageBorderRadiusStartPoint + messageBorderRadiusObjectGap;
const secondMessageBorderRadiusCenterFrontPoint =
  secondMessageBorderRadiusStartPoint + messageBorderRadiusGap;
const secondMessageBorderRadiusCenterEndPoint =
  secondMessageBorderRadiusCenterFrontPoint + messageBorderRadiusStop;
const secondMessageBorderRadiusEndPoint =
  secondMessageBorderRadiusCenterEndPoint + messageBorderRadiusGap;

const thirdMessageBorderRadiusStartPoint =
  secondMessageBorderRadiusStartPoint + messageBorderRadiusObjectGap;
const thirdMessageBorderRadiusCenterFrontPoint =
  thirdMessageBorderRadiusStartPoint + messageBorderRadiusGap;
const thirdMessageBorderRadiusCenterEndPoint =
  thirdMessageBorderRadiusCenterFrontPoint + messageBorderRadiusStop;
const thirdMessageBorderRadiusEndPoint =
  thirdMessageBorderRadiusCenterEndPoint + messageBorderRadiusGap;

const descGap = 0.015;
const descMobileGap = 0.04;

const firstDescYStartPoint = isMobile
  ? firstMessageItemWidthStartPoint + descMobileGap
  : firstMessageItemWidthStartPoint + descGap;
const firstDescYEndPoint = isMobile
  ? firstMessageItemWidthStartPoint + descMobileGap * 2
  : firstMessageItemWidthStartPoint + descGap * 2;

const secondDescYStartPoint = secondMessageItemWidthStartPoint + descGap;
const secondDescYEndPoint = secondMessageItemWidthStartPoint + descGap * 2;

const thirdDescYStartPoint = thirdMessageItemWidthStartPoint + descGap;
const thirdDescYEndPoint = thirdMessageItemWidthStartPoint + descGap * 2;

const firstDescOpacityStartPoint = secondMessageItemWidthStartPoint - descGap;
const firstDescOpacityEndPoint = secondMessageItemWidthStartPoint;

const secondDescOpacityStartPoint = thirdMessageItemWidthStartPoint - descGap;
const secondDescOpacityEndPoint = thirdMessageItemWidthStartPoint;

const thirdDescOpacityStartPoint = dummyMEssageItemWidthStartPoint - descGap;
const thirdDescOpacityEndPoint = dummyMEssageItemWidthStartPoint;

export function Message(): React.ReactNode {
  const [spanData, setSpanData] = useState<SpanData[]>([]);
  const [activeItem, setActiveItem] = useState<number | null>(null);
  const [isInRange, setIsInRange] = useState<boolean>(false);
  const firstSpan = useRef<HTMLSpanElement | null>(null);
  const secondSpan = useRef<HTMLSpanElement | null>(null);
  const thirdSpan = useRef<HTMLSpanElement | null>(null);
  const messageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    console.log('isInRange: ', isInRange);
  }, [isInRange]);

  const { scrollYProgress } = useScroll();

  const y = useTransform(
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
      messageContainerTranslateYCenterBackPoint,
      messageContainerTranslateYEndPoint,
    ],
    ['0%', isMobile ? '-27%' : '-18%', isMobile ? '-27%' : '-18%', '-100%']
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
      isMobile ? '90%' : '70%',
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
    [firstDescYStartPoint, firstDescYEndPoint],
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
    [thirdDescOpacityStartPoint, thirdDescOpacityEndPoint],
    [1, 0]
  );

  scrollYProgress.on('change', (value) => {
    console.log(value);
  });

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
      if (
        value < messageTranslateXEndPoint ||
        value > messageContainerTranslateYEndPoint
      ) {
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

    scrollYProgress.on('change', (value) => {
      setIsInRange(
        value > messageTranslateXEndPoint &&
          value <= messageContainerTranslateYEndPoint
      );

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
    });
  }, []);

  return (
    <div className={container}>
      <div className={message} ref={messageRef}>
        <motion.div className={row} style={{ opacity }}>
          <motion.div className={group} style={{ y }}>
            <span ref={firstSpan} className={hiddenSpan}>
              환자분의 상태
            </span>
            <span>가 어떤지 진단하고</span>
          </motion.div>
        </motion.div>
        <motion.div className={row} style={{ opacity }}>
          <motion.div className={group} style={{ y }}>
            <span>투명한 과정으로</span>
            <span ref={secondSpan} className={hiddenSpan}>
              진료함
            </span>
            <span>으로써,</span>
          </motion.div>
        </motion.div>
        <motion.div className={row} style={{ opacity }}>
          <motion.div className={group} style={{ y }}>
            <span ref={thirdSpan} className={hiddenSpan}>
              환자분의 불편
            </span>
            <span>한 부분만이 아닌</span>
          </motion.div>
        </motion.div>

        <motion.div className={messages} style={{ y: messagesY }}>
          {spanData.map((data, index) => (
            <motion.div
              key={index}
              className={`${row} ${
                activeItem === index
                  ? focusMessage
                  : isInRange && opacityMessage
              }`}
              style={{
                position: 'absolute',
                left: getLeftPosition(index),
                top: data.y,
              }}
            >
              <motion.div className={group} style={{ y }}>
                <span>
                  <b>{data.text}</b>
                </span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <div className={desc}>
          <motion.p style={{ y: firstDescY, opacity: firstDescOpacity }}>
            가나다라마바사아자차카타파하
          </motion.p>
        </div>

        <div className={desc}>
          <motion.p style={{ y: secondDescY, opacity: secondDescOpacity }}>
            아에이오우카케쿠케코사시스세소
          </motion.p>
        </div>

        <div className={desc}>
          <motion.p style={{ y: thirdDescY, opacity: thirdDescOpacity }}>
            원투쓰리포파이브식스세븐에잇나인텐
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
