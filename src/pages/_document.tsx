import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="ko">
      <Head>
        <meta property="og:title" content="비엔케이시스템" />
        <meta
          property="og:description"
          content="비지니스 파트너의 믿을 수 있는 선택, 비엔케이시스템"
        />
        <meta property="og:image" content="/ogImage.png" />
        <meta property="og:type" content="website" />

        {/* Facebook Domain Verification */}
        <meta
          name="facebook-domain-verification"
          content="i012cfes80g1i15leudr1eqmv3tkdj"
        />
        {/* End Facebook Domain Verification */}

        {/* Meta Pixel Code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '1300257477832097');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1300257477832097&ev=PageView&noscript=1"
          />
        </noscript>
        {/* End Meta Pixel Code */}
      </Head>
      <body style={{ overflow: 'hidden' }}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
