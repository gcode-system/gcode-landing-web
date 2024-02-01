import Link from 'next/link';
import Image from 'next/image';
import { LogoProps } from './types';
import { Container } from './styles';

export function Logo(props: LogoProps): React.ReactNode {
  const { href, width, height, aspectRatio, alt } = props;

  const image = <Image src={'/logo.png'} alt={alt} fill />;

  return (
    <Container $width={width} $height={height} $aspectRatio={aspectRatio}>
      {href ? <Link href={href}>{image}</Link> : image}
    </Container>
  );
}
