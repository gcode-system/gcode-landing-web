import Link from 'next/link';
import { container } from './styles';

export function FloatingMenu(): React.ReactNode {
  return (
    <div css={container}>
      {/* 
      <Link href={`https://pf.kakao.com/_PrauK/chat`} target="_blank">
        <img
          src="https://firebasestorage.googleapis.com/v0/b/gcode-system-web.appspot.com/o/_common%2Fkakao.png?alt=media&token=d6d2b0b4-953c-4190-8bd1-de5edbd0973b"
          alt="카카오톡 상담"
        />
      </Link>
       */}

      <Link href={`tel:1688-2283`}>
        <img
          src="https://firebasestorage.googleapis.com/v0/b/bnk-system-web.firebasestorage.app/o/_common%2Ftel.png?alt=media&token=6b1e3e2d-ae98-43d6-b22f-d5c30342ace5"
          alt="전화 상담"
        />
      </Link>

      <Link href={`/contact`}>
        <img
          src="https://firebasestorage.googleapis.com/v0/b/gcode-system-web.appspot.com/o/_common%2Fcontact.png?alt=media&token=126d2e86-32b9-4b74-9553-b20b14758439"
          alt="도입 문의"
        />
      </Link>
    </div>
  );
}
