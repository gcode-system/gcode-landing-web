import { SwiperSlide } from 'swiper/react';
import { useMedia } from 'react-use';
import { CompareType } from '@infrastructure/dtos/home';
import { Slide } from '@presentation/components/slide';
import { container, detail, slide, title } from './styles';

export function Compare({ data }: { data: CompareType[] }): React.ReactNode {
  const isMobile = useMedia('(max-width: 991px)', false);
  const slidesPerView = isMobile ? 1 : 2;

  return (
    <div className={container}>
      <Slide
        title="👀 렌탈 및 온라인 비교"
        dataLength={data.length}
        slidesPerView={slidesPerView}
        useNavigation={data.length > slidesPerView}
      >
        {data.map((item) => (
          <SwiperSlide key={item.id}>
            <div className={slide}>
              <div className={title}>
                <h1>{item.title}</h1>
                <p>{item.desc}</p>
              </div>
              <ul className={detail}>
                <li>
                  <h2>{item.item_1_title}</h2>
                  <span>{item.item_1_desc}</span>
                </li>
                <li>
                  <h2>{item.item_2_title}</h2>
                  <span>{item.item_2_desc}</span>
                </li>
                <li>
                  <h2>{item.item_3_title}</h2>
                  <span>{item.item_3_desc}</span>
                </li>
                <li>
                  <h2>{item.item_4_title}</h2>
                  <span>{item.item_4_desc}</span>
                </li>
              </ul>
            </div>
          </SwiperSlide>
        ))}
      </Slide>
    </div>
  );
}
