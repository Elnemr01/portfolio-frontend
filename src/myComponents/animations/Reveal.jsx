import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/animations'

const withDelay = (variants, delay) => {
    if (!delay) return variants
    const next = { ...variants }
    if (variants.visible?.transition) {
        next.visible = {
            ...variants.visible,
            transition: { ...variants.visible.transition, delay },
        }
    }
    return next
}

const Reveal = ({ children, className, variants = fadeUp, delay = 0, amount = 0.2 }) => {
    return (
        <motion.div
            className={className}
            variants={withDelay(variants, delay)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount }}
        >
            {children}
        </motion.div>
    )
}

export default Reveal
