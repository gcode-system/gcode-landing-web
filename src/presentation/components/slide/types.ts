export type SlideProps = {
  title: string;
  dataLength?: number;
  slidesPerView: number;
  useAutoplay?: boolean;
  delay?: number;
  useLoop?: boolean;
  useNavigation?: boolean;
  moreButtonUrl?: string;
  children: React.ReactNode | React.ReactNode[];
};
