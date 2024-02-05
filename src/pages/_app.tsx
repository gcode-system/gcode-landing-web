import type { AppProps } from 'next/app';
import { RecoilEnv, RecoilRoot } from 'recoil';
import createCache from '@emotion/cache';
import { CacheProvider, Global } from '@emotion/react';
import { globalStyles } from '@presentation/assets/styles/globals';

const emotionCache = createCache({ key: 'gcode' });

RecoilEnv.RECOIL_DUPLICATE_ATOM_KEY_CHECKING_ENABLED = false;

export default function App({ Component, pageProps }: AppProps) {
  return (
    <RecoilRoot>
      <CacheProvider value={emotionCache}>
        <Global styles={globalStyles} />

        <Component {...pageProps} />
      </CacheProvider>
    </RecoilRoot>
  );
}
