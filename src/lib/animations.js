export const fadeUp = {
    hidden: { opacity: 0, y: 32 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
    },
}

export const fadeIn = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: 0.7, ease: 'easeOut' },
    },
}

export const slideLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
    },
}

export const slideRight = {
    hidden: { opacity: 0, x: 40 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
    },
}

export const scaleIn = {
    hidden: { opacity: 0, scale: 0.92 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] },
    },
}

export const staggerContainer = (staggerChildren = 0.12, delayChildren = 0) => ({
    hidden: {},
    visible: {
        transition: { staggerChildren, delayChildren },
    },
})

export const viewportOnce = { once: true, amount: 0.2 }

export const pageTransition = {
    initial: { opacity: 0, y: 16 },
    animate: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] },
    },
    exit: {
        opacity: 0,
        y: -12,
        transition: { duration: 0.3, ease: 'easeIn' },
    },
}
