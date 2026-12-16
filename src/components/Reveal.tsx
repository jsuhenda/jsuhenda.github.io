import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

type RevealProps = {
    children: ReactNode
    delay?: number
}

function Reveal({ children, delay = 0 }: RevealProps) {
    const reduceMotion = useReducedMotion()

    return (
        <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : delay,
                ease: 'easeOut'
            }}
        >
            {children}
        </motion.div>
    )
}

export default Reveal