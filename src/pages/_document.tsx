import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="ko">
      <Head>
        <meta property="og:title" content="지코드시스템" />
        <meta
          property="og:description"
          content="비지니스 파트너의 믿을 수 있는 선택, 지코드넷"
        />
        <meta property="og:image" content="/ogImage.png" />
        <meta property="og:type" content="website" />
      </Head>
      <body style={{ overflow: 'hidden' }}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
