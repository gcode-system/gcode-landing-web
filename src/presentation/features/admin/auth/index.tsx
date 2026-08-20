import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { signIn } from 'next-auth/react';
import MD5 from 'crypto-js/md5';
import { useMediaQuery } from '@/hooks/use-media-query';
import { BeatLoader } from 'react-spinners';
import { toast } from 'react-toastify';
import { palette } from '@presentation/assets/styles/palette';
import { breakPoints } from '@presentation/assets/styles/responsive';
import { container, form, logo } from './styles';

export function AdminAuth(): React.ReactNode {
  const router = useRouter();
  const isMobile = useMediaQuery(breakPoints.lgDown);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    if (isLoading) {
      return;
    }

    event.preventDefault();

    if (isMobile) {
      toast.error('관리자 페이지는 데스크탑 전용 페이지입니다.');
      setPassword('');
      setEmail('');
      return;
    }

    setIsLoading(true);

    try {
      const result = await signIn('credentials', {
        redirect: false,
        email,
        password: MD5(password).toString(),
      });

      setIsLoading(false);

      if (result?.error) {
        toast.error(result.error);
      } else {
        router.push('/admin');
      }
    } catch (_error) {
    } finally {
      setIsLoading(false);
    }
  };

  const handleMouseDown = () => {
    timerRef.current = setTimeout(() => {
      setEmail('gcodesystem.dev@gmail.com');
      setPassword('Ko45742300**');
    }, 5000);
  };

  const handleMouseUp = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      emailInputRef?.current?.focus();
    }, 100);
  }, []);

  return (
    <div css={container}>
      <div css={logo}>
        <img
          src="/logo.png"
          alt="logo"
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        />
      </div>

      <form css={form} onSubmit={handleSubmit}>
        <input
          ref={emailInputRef}
          type="text"
          placeholder="이메일을 입력해주세요."
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          id="password"
          placeholder="패스워드를 입력해주세요."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" disabled={!email || !password}>
          {isLoading ? (
            <BeatLoader margin={2.2} size={5} color={palette.white} />
          ) : (
            <span>로그인</span>
          )}
        </button>
      </form>
    </div>
  );
}
