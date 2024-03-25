import {
  bottomButton,
  bottomButtonContainer,
  container,
  content,
  inner,
  items,
  message,
  topButtonContainer,
  video,
} from './styles';

export function Hero(): React.ReactNode {
  return (
    <div className={container}>
      <div className={content}>
        <div className={inner}>
          <div className={video}>
            <video autoPlay muted loop>
              <source src="videos/main/hero/video.mp4" />
            </video>

            <div className={message}>
              <span>당신을 위한 성공 파트너</span>
              <span>지코드시스템</span>
            </div>

            <div className={topButtonContainer}>
              <p>💡</p>
            </div>

            <div className={bottomButtonContainer}>
              <button className={bottomButton}>
                <span>1</span>
                <svg viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r="32" />
                  <path d="M34.9292 25.5325L33.515 26.9467L38.1748 31.6065L23 31.6074V33.6015L38.1748 33.6005L33.515 38.2604L34.9292 39.6746L42.0002 32.6035L34.9292 25.5325Z" />
                </svg>
              </button>
            </div>
          </div>

          <ul className={items}>
            <li>1</li>
            <li>2</li>
            <li>3</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
