export const TRANSITION_EASE = [0.22, 1, 0.36, 1];

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay,
      ease: TRANSITION_EASE,
    },
  }),
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.38,
      ease: TRANSITION_EASE,
    },
  },
};

export const cardHoverLift = {
  y: -5,
  transition: { duration: 0.28, ease: TRANSITION_EASE },
};

export const viewportConfig = {
  once: true,
  amount: 0.16,
};
