import Link from 'next/link';
import NextImage from 'next/image';
import { useSetRecoilState } from 'recoil';
import { HamburgerState } from '@application/recoil/hamburger';
import { ImageProps } from './types';
import { container } from './styles';

export function Logo(props: ImageProps): React.ReactNode {
  const { href, alt } = props;
  const setIsHamburgerOpen = useSetRecoilState(HamburgerState);

  const image = <NextImage src={'/logo.svg'} alt={alt} fill />;

  return (
    <div className={container}>
      {href ? (
        <Link href={href} onClick={() => setIsHamburgerOpen(false)}>
          {image}
        </Link>
      ) : (
        image
      )}
    </div>
  );
}
