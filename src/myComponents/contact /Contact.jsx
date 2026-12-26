import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import MessageForm from './MessageForm'
import { contact } from '@/constants/data'
import Title from '../title/Title';
import { staggerContainer, slideLeft, slideRight } from '@/lib/animations'


const Contact = () => {
    const links=useMemo(()=> contact,[] );


    return (
        <div id='contact' className='contact p-4 my-16'>
            <Title text={'Contact Me'} subTitle={"Have a project in mind or just want to say hi? Let's talk."}/>
            <div className="container flex flex-col md:grid md:grid-cols-2 mt-8 gap-8">
                <motion.ul
                    className="links flex flex-col gap-4"
                    variants={staggerContainer(0.1)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {
                        links.map((link)=> {
                            const Icon = link.icon;
                            return (
                                <motion.li
                                    key={link.id}
                                    className='flex items-center gap-2 p-4 cursor-pointer w-full flex-1
                                    border border-dark dark:border-secondary rounded-lg hover:-translate-y-1 transition-all '
                                    variants={slideLeft}
                                    whileHover={{ x: 8, scale: 1.02 }}
                                >
                                    <span className='p-2 bg-primary rounded-md text-light'>
                                        <Icon size={20} />
                                    </span>
                                    <a href={link.link} className='text-dark dark:text-secondary text-xl font-semibold w-full flex-1'
                                    target='_blank' rel="noreferrer">{link.title}</a>
                                </motion.li>
                            )
                        })
                    }
                </motion.ul>
                <motion.div
                    variants={slideRight}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <MessageForm />
                </motion.div>
            </div>
        </div>
    )
}

export default Contact
