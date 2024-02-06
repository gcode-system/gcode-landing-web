import Link from 'next/link';
import NextImage from 'next/image';
import { useSetRecoilState } from 'recoil';
import { HamburgerState } from '@application/recoil/hamburger';
import { ImageProps } from './types';
import { Container } from './styles';

export function Image(props: ImageProps): React.ReactNode {
  const { href, width, height, aspectRatio, alt } = props;
  const setIsHamburgerOpen = useSetRecoilState(HamburgerState);

  const image = <NextImage src={'/logo.png'} alt={alt} fill />;

  return (
    <Container $width={width} $height={height} $aspectRatio={aspectRatio}>
      {href ? (
        <Link href={href} onClick={() => setIsHamburgerOpen(false)}>
          {image}
        </Link>
      ) : (
        image
      )}
    </Container>
  );
}
