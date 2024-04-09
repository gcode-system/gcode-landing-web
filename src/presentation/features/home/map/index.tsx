import { MapType } from '@infrastructure/dtos/home';
import { container } from './styles';

export function Map({ data }: { data: MapType }): React.ReactNode {
  return (
    <div className={container}>
      <img src={data.imgUrl} />
    </div>
  );
}
