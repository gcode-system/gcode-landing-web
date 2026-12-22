import { useEffect, useState } from 'react';
import type { AppProps } from 'next/app';
import Script from 'next/script';
import { useRouter } from 'next/router';
import { isTrackingHost, trackPage, trackPhoneClick } from '@/lib/naverTracking';
import localFont from 'next/font/local';
import { Global } from '@emotion/react';
import { useMediaQuery } from '@/hooks/use-media-query';
import { RecoilEnv, RecoilRoot } from 'recoil';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { globalStyles } from '@presentation/assets/styles/globals';
import { breakPoints } from '@presentation/assets/styles/responsive';
import '@presentation/assets/styles/global.scss';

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

export const Freesentation = localFont({
  src: [
    {
      path: '../../public/fonts/Freesentation/600.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Freesentation/800.woff2',
      weight: '800',
      style: 'normal',
    },
  ],
});

RecoilEnv.RECOIL_DUPLICATE_ATOM_KEY_CHECKING_ENABLED = false;

export default function App({ Component, pageProps }: AppProps) {
  const [isClient, setIsClient] = useState<boolean>(false);
  const isMobile = useMediaQuery(breakPoints.lgDown);

  const { events } = useRouter();

  useEffect(() => {
    if (!isTrackingHost()) return;
    events.on('routeChangeComplete', trackPage);
    document.addEventListener('click', trackPhoneClick, true);
    return () => {
      events.off('routeChangeComplete', trackPage);
      document.removeEventListener('click', trackPhoneClick, true);
    };
  }, [events]);

  const updateVh = () => {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  };

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    updateVh();

    setIsClient(true);
  }, []);

  return (
    <RecoilRoot>
      {isClient && isTrackingHost() && (
        <Script
          src="https://wcs.naver.net/wcslog.js"
          strategy="afterInteractive"
          onReady={trackPage}
        />
      )}
      <Global styles={globalStyles} />

      <main
        className={`${GMarketSans.className} ${Aggro.className} ${SCDream.className}`}
      >
        <Component {...pageProps} />
      </main>

      {isClient && (
        <ToastContainer
          newestOnTop={true}
          autoClose={2500}
          position={isMobile ? 'bottom-center' : 'top-right'}
          closeOnClick
        />
      )}
    </RecoilRoot>
  );
}
