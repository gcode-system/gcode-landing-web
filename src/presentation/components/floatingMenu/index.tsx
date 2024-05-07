import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { container, emoji, open, symbol, title } from './styles';

const duration = 0.3;
const delay = 0.1;

export function FloatingMenu(): React.ReactNode {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className={container}>
      {!isOpen && (
        <div className={open}>
          <motion.button
            className={symbol}
            initial={{ opacity: 0, rotateY: 180 }}
            animate={{ opacity: 1, rotateY: 0 }}
            transition={{ type: 'spring', duration: duration * 2 }}
            onClick={() => setIsOpen(true)}
          >
            <img src="/symbol.svg" alt="symbol" />
          </motion.button>
        </div>
      )}

      {isOpen && (
        <>
          <div>
            <motion.button
              initial={{ opacity: 0, rotateY: 180 }}
              animate={{ opacity: 1, rotateY: 0 }}
              transition={{ type: 'spring', duration: duration * 2 }}
              onClick={() => setIsOpen(false)}
            >
              <span className={emoji}>❌</span>
            </motion.button>
          </div>

          <Link href={`https://smartstore.naver.com/busanpos`} target="_blank">
            <motion.button
              key="item-1"
              initial={{ opacity: 0, scale: 0, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0, y: 10 }}
              transition={{ type: 'spring', duration, delay }}
            >
              <span className={emoji}>🛒</span>
              <span className={title}>쇼핑하기</span>
            </motion.button>
          </Link>

          <Link href={`https://pf.kakao.com/_qaNSK/chat`} target="_blank">
            <motion.button
              key="item-1"
              initial={{ opacity: 0, scale: 0, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0, y: 10 }}
              transition={{ type: 'spring', duration, delay }}
            >
              <span className={emoji}>💬</span>
              <span className={title}>톡 상담</span>
            </motion.button>
          </Link>

          <Link href={`/contact`}>
            <motion.button
              key="item-2"
              initial={{ opacity: 0, scale: 0, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0, y: 10 }}
              transition={{ type: 'spring', duration, delay: delay * 2 }}
            >
              <span className={emoji}>✉️</span>
              <span className={title}>상담신청</span>
            </motion.button>
          </Link>
        </>
      )}
    </div>
  );
}
