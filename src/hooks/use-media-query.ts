import { useEffect, useLayoutEffect, useState } from 'react';

const useIsomorphicLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * CSS media query와 동일한 기준으로 현재 viewport 상태를 판별합니다.
 *
 * 서버 렌더링 시에는 initialMatches를 사용하고, 브라우저가 마운트되면
 * window.matchMedia 결과로 즉시 보정합니다. 이후 화면 회전/리사이즈에도
 * 자동으로 반응합니다.
 */
export function useMediaQuery(
  query: string,
  initialMatches = false,
): boolean {
  const [matches, setMatches] = useState<boolean>(initialMatches);

  useIsomorphicLayoutEffect(() => {
    const mediaQuery = window.matchMedia(query);

    const handleChange = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    setMatches(mediaQuery.matches);

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);

      return () => {
        mediaQuery.removeEventListener('change', handleChange);
      };
    }

    mediaQuery.addListener(handleChange);

    return () => {
      mediaQuery.removeListener(handleChange);
    };
  }, [query]);

  return matches;
}
