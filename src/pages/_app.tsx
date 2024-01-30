import type { AppProps } from 'next/app';
import createCache from '@emotion/cache';
import { CacheProvider, Global } from '@emotion/react';
import { globalStyles } from '@presentation/assets/styles/globals';

const emotionCache = createCache({ key: 'gcode' });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <CacheProvider value={emotionCache}>
      <Global styles={globalStyles} />

      <Component {...pageProps} />
    </CacheProvider>
  );
}
