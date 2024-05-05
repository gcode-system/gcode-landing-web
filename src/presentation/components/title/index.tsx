import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { TitleProps } from './types';
import { breadcrumb, container, title } from './styles';

const fadeInUpVariants = {
  hidden: { opacity: 0, translateY: '110%' },
  visible: (custom: number) => ({
    opacity: 1,
    translateY: '0%',
    transition: {
      type: [0.645, 0.045, 0.355, 1],
      duration: 0.36,
      delay: custom * 0.1,
    },
  }),
};

export function Title(props: TitleProps): React.ReactNode {
  const { pageTitle = '', title_1 = '', title_2 = '' } = props;
  const router = useRouter();
  const { pathname } = router;

  return (
    <div className={container}>
      {pageTitle && (
        <div className={breadcrumb}>
          <motion.span
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeInUpVariants}
          >
            {pageTitle}
          </motion.span>
        </div>
      )}

      <div className={title}>
        <div>
          <motion.span
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeInUpVariants}
          >
            {title_1}
          </motion.span>
        </div>
        <div>
          <motion.span
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeInUpVariants}
          >
            {title_2}
          </motion.span>
        </div>
      </div>
    </div>
  );
}
