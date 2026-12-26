import React from 'react'
import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/animations'

const Title = ({text,subTitle}) => {
    return (
        <motion.div
            className='flex flex-col gap-2 items-center justify-center'
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
        >
            <motion.h1 className='text-primary-1 font-semibold text-2xl md:text-4xl' variants={fadeUp}>{text}</motion.h1>
            <motion.p className='text-dark dark:text-secondary-1' variants={fadeUp}>{subTitle}</motion.p>
        </motion.div>
    )
}

export default Title
