export type SlideProps = {
  title: React.ReactNode;
  dataLength?: number;
  useMobileCarousel?: boolean;
  slidesPerView: number;
  useAutoplay?: boolean;
  delay?: number;
  useLoop?: boolean;
  useNavigation?: boolean;
  useGridLayout?: boolean;
  moreButtonUrl?: string;
  children: React.ReactNode | React.ReactNode[];
};
