export const baseDelay = 0.3;

export const baseVariants = {
  visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  hidden: { opacity: 0, y: 10 },
};

export const heroManVariant = {
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: 'easeOut', delay: baseDelay },
  },
  hidden: { opacity: 0, y: -15 },
};

export const avatarVariant = {
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: 'easeInOut', delay: i * baseDelay },
  }),
  hidden: { opacity: 0, y: 10 },
};

export const whySectionVariant = {
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut', delay: i * 0.2 },
  }),
  hidden: { opacity: 0, y: 8 },
};

export const statsVariants = {
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, delay: i * 0.3 },
  }),
  hidden: (i: number) => ({ opacity: 0, y: i == 1 ? 10 : -10 }),
};
