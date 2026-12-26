import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Title from '../title/Title'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import useGetSkills from '@/hooks/skills/useGetSkills';
import { useInView } from 'react-intersection-observer';
import Error from '../models/Error';
import Loading from '../models/Loading';
import Pagination from '../pagination/Pagination';
import Empty from '../models/Empty';

const Skills = () => {
    const [page,setPage]=useState(1);
    const {ref,inView}=useInView({
        rootMargin: '300px',
    });
    const [selectedBtn,setBtn]=useState("frontend");
    const {skills, isLoading, isError, error} = useGetSkills({inView,selectedBtn,page});

    const handleClickFilter = (btn)=>{
        setBtn(btn);
        setPage(1);
    }

    if(isError) return <Error/>

    return (
        <section id='skills' className='mt-8 p-4' ref={ref}>
            <Title text={'Skills'} subTitle={"Tools and technologies I work with"}/>
            <motion.div
                className="container border border-dark dark:border-secondary rounded-lg p-4 mt-8"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
                <div className="filter flex gap-4 mb-4 items-center justify-between">
                    <h2 className='font-semibold text-xl sm:text-3xl'>
                        <span className='text-primary-1 font-normal'>
                            {selectedBtn.charAt(0).toUpperCase() + selectedBtn.slice(1)}
                        </span> Technologies
                    </h2>
                    <DropdownMenu className='p-4'>
                        <DropdownMenuTrigger render={<Button variant="flat" className="cursor-pointer font-semibold text-base sm:text-lg border border-dark dark:border-secondary rounded-full p-2 px-4">
                            Filter
                        </Button>} />
                        <DropdownMenuContent className="w-40" align="start">
                            <DropdownMenuGroup>
                                <Button className={`p-4 rounded-sm
                                    text-lg cursor-pointer w-full mt-2
                                    ${selectedBtn==='frontend' ? 'bg-primary text-light' : ' bg-dark text-light dark:bg-light dark:text-dark'}`}
                                    onClick={()=>handleClickFilter('frontend')}>
                                        Frontend
                                    </Button>
                                <Button className={`p-4 rounded-sm
                                    text-lg cursor-pointer w-full mt-2
                                    ${selectedBtn==='backend' ? 'bg-primary text-light' : ' bg-dark text-light dark:bg-light dark:text-dark'}`}
                                    onClick={()=>handleClickFilter('backend')}>
                                        Backend
                                    
                                    </Button>
                                <Button className={`p-4 rounded-sm
                                    text-lg cursor-pointer w-full mt-2
                                    ${selectedBtn==='other' ? 'bg-primary text-light' : ' bg-dark text-light dark:bg-light dark:text-dark'}`}
                                    onClick={()=>handleClickFilter('other')}>
                                        Others & Tools
                                </Button>
                                
                            </DropdownMenuGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
                {/* skills */}
                {isLoading ? 
                <Loading/>
                :
                skills?.data?.skills.length === 0 ?
                <Empty name={'Skills'}/>
                :
                <>
                    <motion.div
                        className="skills flex gap-4 flex-wrap"
                        initial="hidden"
                        animate="visible"
                        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
                        key={selectedBtn + page}
                    >
                        {
                            skills?.data?.skills?.map((skill)=>(
                                <motion.div
                                    key={skill._id}
                                    className="skill p-2 py-0 border border-dark dark:border-secondary rounded-full cursor-default"
                                    variants={{
                                        hidden: { opacity: 0, scale: 0.7 },
                                        visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 350, damping: 22 } },
                                    }}
                                    whileHover={{ scale: 1.08, y: -3 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <h4 className='text-base font-semibold'>{skill.skillName}</h4>
                                </motion.div>
                            ))
                        }
                    </motion.div>
                </>
                }
                <Pagination response={skills} page={page} setFun={setPage} name="skills" />
            </motion.div>
        </section>
    )
}

export default Skills