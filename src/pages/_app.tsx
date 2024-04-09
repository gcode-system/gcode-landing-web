import { useEffect, useState } from 'react';
import type { AppProps } from 'next/app';
import localFont from 'next/font/local';
import createCache from '@emotion/cache';
import { CacheProvider, Global } from '@emotion/react';
import { RecoilEnv, RecoilRoot } from 'recoil';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { globalStyles } from '@presentation/assets/styles/globals';
import initAuth from 'initFirebaseAuth';

const GMarketSans = localFont({
  src: [
    {
      path: '../../public/fonts/GmarketSans/GmarketSansLight.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../../public/fonts/GmarketSans/GmarketSansMedium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/fonts/GmarketSans/GmarketSansBold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
});

const Aggro = localFont({
  src: [
    {
      path: '../../public/fonts/SBAggro/SBAggroL.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../../public/fonts/SBAggro/SBAggroM.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/fonts/SBAggro/SBAggroB.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
});

const SCDream = localFont({
  src: [
    {
      path: '../../public/fonts/SCDream/SCDream1.woff2',
      weight: '100',
      style: 'normal',
    },
    {
      path: '../../public/fonts/SCDream/SCDream2.woff2',
      weight: '200',
      style: 'normal',
    },
    {
      path: '../../public/fonts/SCDream/SCDream3.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../../public/fonts/SCDream/SCDream4.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/SCDream/SCDream5.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/fonts/SCDream/SCDream6.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../public/fonts/SCDream/SCDream7.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../../public/fonts/SCDream/SCDream8.woff2',
      weight: '800',
      style: 'normal',
    },
    {
      path: '../../public/fonts/SCDream/SCDream9.woff2',
      weight: '900',
      style: 'normal',
    },
  ],
});

const Pretendard = localFont({
  src: [
    {
      path: '../../public/fonts/Pretendard/Pretendard-Thin.woff2',
      weight: '100',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Pretendard/Pretendard-ExtraLight.woff2',
      weight: '200',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Pretendard/Pretendard-Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Pretendard/Pretendard-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Pretendard/Pretendard-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Pretendard/Pretendard-SemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Pretendard/Pretendard-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Pretendard/Pretendard-ExtraBold.woff2',
      weight: '800',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Pretendard/Pretendard-Black.woff2',
      weight: '900',
      style: 'normal',
    },
  ],
});

initAuth();

const emotionCache = createCache({ key: 'gcode' });

RecoilEnv.RECOIL_DUPLICATE_ATOM_KEY_CHECKING_ENABLED = false;

export default function App({ Component, pageProps }: AppProps) {
  const [isClient, setIsClient] = useState<boolean>(false);

  useEffect(() => {
    // temp
    // window.history.scrollRestoration = 'manual';
    // window.scrollTo(0, 0);

    setIsClient(true);
  }, []);

  /* 
// temp
  useEffect(() => {
    const handleResize = () => {
      window.location.reload();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
   */

  return (
    <RecoilRoot>
      <CacheProvider value={emotionCache}>
        <Global styles={globalStyles} />

        <main
          className={`${GMarketSans.className} ${Aggro.className} ${SCDream.className}`}
        >
          <Component {...pageProps} />
        </main>

        {isClient && (
          <ToastContainer
            newestOnTop={true}
            autoClose={2000}
            position="top-right"
            closeOnClick
          />
        )}
      </CacheProvider>
    </RecoilRoot>
  );
}
