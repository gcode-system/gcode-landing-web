import { useEffect, useState } from 'react';
import localforage from 'localforage';
import dayjs from 'dayjs';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { useMedia } from 'react-use';
import { HomeBannerType } from '@infrastructure/dtos/home';
import {
  container,
  desktopBanner,
  desktopBannerButton,
  desktopBannerButtons,
  desktopBanners,
  mobileBanner,
  mobileBannerButton,
  mobileBannerButtons,
  mobileBanners,
} from './styles';

export function Banner({ data }: { data: HomeBannerType[] }): React.ReactNode {
  const isMobile = useMedia('(max-width: 991px)', false);
  const [visibleBanners, setVisibleBanners] = useState<HomeBannerType[]>([]);
  const [isClient, setIsClient] = useState<boolean>(false);

  useEffect(() => {
    setIsClient(true);

    const filterBanners = async () => {
      const storedBanners = await localforage.getItem<
        { id: string; timestamp: string }[]
      >('hiddenBanners');
      const now = dayjs();

      const filteredBanners = data.filter((banner) => {
        const hiddenBanner = storedBanners?.find(
          (item) => item.id === banner.id
        );
        if (hiddenBanner) {
          const hiddenTime = dayjs(hiddenBanner.timestamp);
          return now.diff(hiddenTime, 'hour') >= 24;
        }
        return true;
      });

      setVisibleBanners(filteredBanners);
    };

    filterBanners();
  }, [data]);

  const handleClose = (id: string) => {
    setVisibleBanners((prev) => prev.filter((banner) => banner.id !== id));
  };

  const handleDismiss = async (id: string) => {
    const storedBanners =
      (await localforage.getItem<{ id: string; timestamp: string }[]>(
        'hiddenBanners'
      )) || [];
    const newHiddenBanners = [
      ...storedBanners,
      { id, timestamp: dayjs().toISOString() },
    ];
    await localforage.setItem('hiddenBanners', newHiddenBanners);
    handleClose(id);
  };

  if (!isClient) return <></>;

  if (visibleBanners.length === 0) return <></>;

  return (
    <div css={container}>
      {isMobile ? (
        <Swiper navigation={true} modules={[Navigation]} css={mobileBanners}>
          {visibleBanners.map((banner) => (
            <SwiperSlide key={banner.id}>
              <div css={mobileBanner}>
                <img src={banner.imgUrl} alt={banner.name} />
                <div css={mobileBannerButtons}>
                  <button
                    css={mobileBannerButton}
                    onClick={() => handleDismiss(banner.id)}
                  >
                    오늘 하루 보지 않기
                  </button>
                  <button
                    css={mobileBannerButton}
                    onClick={() => handleClose(banner.id)}
                  >
                    닫기
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <div css={desktopBanners}>
          {visibleBanners.map((banner) => (
            <div key={banner.id} css={desktopBanner}>
              <img src={banner.imgUrl} alt={banner.name} />
              <div css={desktopBannerButtons}>
                <button
                  css={desktopBannerButton}
                  onClick={() => handleDismiss(banner.id)}
                >
                  오늘 하루 보지 않기
                </button>
                <button
                  css={desktopBannerButton}
                  onClick={() => handleClose(banner.id)}
                >
                  닫기
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
