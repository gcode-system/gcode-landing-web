import { useState } from 'react';
import { useRouter } from 'next/router';
import { signInWithEmailAndPassword, getAuth } from 'firebase/auth';
import { container, form } from './styles';

export function AdminAuth(): React.ReactNode {
  const [email, setEmail] = useState<string>('test@naver.com');
  const [password, setPassword] = useState<string>('123123');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();
  const auth = getAuth();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/admin');
    } catch (_error) {
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={container}>
      <form className={form} onSubmit={handleSubmit}>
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
    </div>
  );
}
