import { contact } from '@/constants/data'
import useGetProjects from '@/hooks/projects/useGetProjects'
import Empty from '@/myComponents/models/Empty'
import Error from '@/myComponents/models/Error'
import Loading from '@/myComponents/models/Loading'
import Pagination from '@/myComponents/pagination/Pagination'
import ProjectCard from '@/myComponents/projectSection/ProjectCard'
import { ArrowBigLeft } from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/animations'

const AllProjects = () => {
    const [page,setPage] =useState(1);
    const {projects ,isLoading,isError} = useGetProjects({page,inView: true});

    if(isError) return <Error/>

    return (
        <section>
            <div className="container flex flex-col gap-4 my-8 pb-8">
                <motion.div
                    className="arrow border border-dark rounded-md w-fit dark:text-light dark:border-light"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
                    whileHover={{ x: -6 }}
                >
                    <Link to='/' className='flex items-center gap-2 px-2 py-2'>
                        <ArrowBigLeft size={15} className='dark:text-light'/>
                    </Link>
                </motion.div>
                <motion.h1
                    className='text-lg md:text-2xl font-semibold my-8'
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
                >
                    Browse all of latest projects below. You can click on each project to learn more about it.
                    if you want to see more projects, you can check out <span className='text-primary-1 underline'>
                        <a href={contact[2].link} target="_blank" rel="noopener noreferrer">My GitHub</a></span>.
                </motion.h1>
                {
                    isLoading ?
                    <Loading/>
                    :
                    projects?.data?.projects.length === 0 ?
                    <Empty name={'Projects'}/>
                    :
                    <motion.div
                        className="flex flex-col gap-4"
                        variants={staggerContainer(0.12)}
                        initial="hidden"
                        animate="visible"
                        key={page}
                    >
                        {projects?.data?.projects.map((project,i)=> (
                            <motion.div key={project._id} variants={fadeUp}>
                                <ProjectCard project={project} first={i === 0} />
                            </motion.div>
                        ) )}
                    </motion.div>
                }
                <Pagination response={projects} page={page} setFun={setPage} name='projects'/>
            </div>
        </section>
    )
}

export default AllProjects
