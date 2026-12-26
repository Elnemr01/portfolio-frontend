import { Button } from '@/components/ui/button'
import { File, Phone } from 'lucide-react'
import React from 'react'
import { NavLink } from 'react-router'
import { motion } from 'framer-motion'
import { fadeUp, slideRight, staggerContainer } from '@/lib/animations'

const Landing = () => {
    return (
        <section id='home' className='h-[85vh]'>
                <div className="container flex flex-col-reverse md:grid md:grid-cols-2 gap-10 h-full">
                    <motion.div
                        className="sec-left flex flex-col justify-center gap-5"
                        variants={staggerContainer(0.15)}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div className="text text-secondary space-y-4 text-lg" variants={fadeUp}>
                            <motion.span
                                className='text-primary font-semibold text-3xl sm:text-5xl mb-4 inline-block'
                                variants={fadeUp}
                            >I'm Ahmed Elnemr</motion.span><br/>
                            A passionate <span className='text-2xl font-semibold dark:text-primary-1'>Frontend Developer</span> with a strong focus on creating visually appealing and user-friendly
                            web applications. I specialize in crafting responsive and interactive interfaces that enhance the
                            overall user experience.
                        </motion.div>
                        <motion.div className="btns flex gap-5 items-center" variants={fadeUp}>
                            <Button type="button" className={'py-5 rounded-sm bg-primary-1 flex items-center gap-2 hover:bg-primary-1 dark:text-light'}>
                                <Phone />
                                <a href="#contact" className='text-'>Contact Me</a>
                            </Button>
                            <Button type="button" className={'py-5 rounded-sm flex items-center gap-2 bg-dark hover:bg-dark dark:bg-light'}>
                                <File />
                                <a href="./Ahmed_Elnemr_Frontend.pdf" className=''
                                target='_blank'>Show My Resume</a>
                            </Button>
                        </motion.div>
                    </motion.div>
                    <motion.div
                        className="sec-right flex justify-center items-center relative"
                        variants={slideRight}
                        initial="hidden"
                        animate="visible"
                        transition={{ duration: 0.7 }}
                    >
                        <motion.div
                            className='relative'
                            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.2 }}
                        >
                            <span className="absolute w-40 h-40 border-4 bg-transparent border-t-primary
                            border-r-primary -top-5 -right-5 border-transparent"></span>
                            <motion.img
                                src="./profile.jpeg"
                                alt="profile picture"
                                loading="lazy"
                                className='w-70'
                                animate={{ y: [0, -12, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                            />
                            <span className="absolute -bottom-5 -left-5 w-40 h-40 border-4 bg-transparent
                            border-l-primary border-b-primary border-transparent"></span>
                        </motion.div>
                    </motion.div>
                </div>
        </section>
    )
}

export default Landing
