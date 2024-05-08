import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { container } from './styles';

export function PrevButton(): JSX.Element {
  const router = useRouter();

  const handleClick = (event: React.MouseEvent) => {
    event.preventDefault();
    router.back();
  };

  return (
    <motion.button
      initial={{ opacity: 0, translateY: '110%' }}
      animate={{
        opacity: 1,
        translateY: '0%',
        transition: {
          type: [0.645, 0.045, 0.355, 1],
          duration: 0.36,
          delay: 0.1,
        },
      }}
      className={container}
      onClick={handleClick}
    >
      <svg viewBox="0 0 32 32">
        <path d="M21.5607 5.93934C22.1464 6.52513 22.1464 7.47487 21.5607 8.06066L13.6213 16L21.5607 23.9393C22.1464 24.5251 22.1464 25.4749 21.5607 26.0607C20.9749 26.6464 20.0251 26.6464 19.4393 26.0607L10.4393 17.0607C9.85355 16.4749 9.85355 15.5251 10.4393 14.9393L19.4393 5.93934C20.0251 5.35355 20.9749 5.35355 21.5607 5.93934Z" />
      </svg>

      <span>설치 가맹점</span>
    </motion.button>
  );
}
