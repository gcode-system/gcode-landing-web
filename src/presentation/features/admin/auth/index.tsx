import { useState } from 'react';
import { useRouter } from 'next/router';
import { signIn } from 'next-auth/react';
import MD5 from 'crypto-js/md5';
import { container, form } from './styles';

export function AdminAuth(): React.ReactNode {
  const router = useRouter();
  const [email, setEmail] = useState<string>('test@naver.com');
  const [password, setPassword] = useState<string>('Ko45742300**');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    const result = await signIn('credentials', {
      redirect: false,
      email,
      password: MD5(password).toString(),
    });

    setIsLoading(false);

    if (result?.error) {
      setError(result.error);
    } else {
      router.push('/admin');
    }
  };

  return (
    <div css={container}>
      <form css={form} onSubmit={handleSubmit}>
        <input
          type="text"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">LOGIN</button>
      </form>

      {isLoading && <h1>is Loading !!!</h1>}

      {error && <h1>{error}</h1>}
    </div>
  );
}
