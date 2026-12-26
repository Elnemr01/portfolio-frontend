import { BadgeAlertIcon, FaceExpressionless } from 'lucide-react'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import WorkCard from './WorkCard'
import useGetExperiences from '@/hooks/experiences/useGetExperiences'
import Error from '../models/Error'
import Loading from '../models/Loading'
import { useInView } from 'react-intersection-observer'
import Empty from '../models/Empty'
import { fadeUp, staggerContainer } from '@/lib/animations'

const Experinces = () => {
    const [page,setPage] = useState(1);
    const {ref,inView}=useInView({
        rootMargin: '400px'
    })
    const {experiences, isLoading, isError} = useGetExperiences({page, inView});

    if(isError) return <Error />

    return (
        <div className='experinces mt-8' ref={ref}>
            <div className="title flex items-center gap-2">
                <BadgeAlertIcon size={25} className='text-primary-1'/>
                <h2 className='text-dark dark:text-secondary text-2xl font-semibold'>Work Experinces</h2>
            </div>
            {
                isLoading ?
                <Loading/>
                :
                experiences?.data?.experiences?.length === 0 ?
                <Empty name={'Experiences'}/>
                :
                <motion.div
                    className="text my-4 flex flex-col gap-4"
                    variants={staggerContainer(0.15)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {
                        experiences?.data?.experiences?.map((card,i)=> (
                            <motion.div key={card._id} variants={fadeUp}>
                                <WorkCard card={card} first={i===0}/>
                            </motion.div>
                        ))
                    }
                </motion.div>
            }
        </div>
    ) 
}

export default Experinces