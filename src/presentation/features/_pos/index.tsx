import { userPages } from '@infrastructure/data/pages/user';
import { container } from './styles';

const getTitleByType = (type: string): string => {
  for (let page of userPages) {
    if (page.items) {
      for (let item of page.items) {
        if (item.link.includes(`type=${type}`)) {
          return item.title;
        }
      }
    }
  }
  return '';
};

export function Pos({ type }: { type: string }): React.ReactNode {
  const title = getTitleByType(type);

  return (
    <div className={container}>
      <h1>{`서비스 페이지 - ${title}`}</h1>
    </div>
  );
}
