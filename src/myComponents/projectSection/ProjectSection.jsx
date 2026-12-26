import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import Title from '../title/Title'
import ProjectCard from './ProjectCard';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router';
import { useInView } from 'react-intersection-observer';
import useGetProjects from '@/hooks/projects/useGetProjects';
import Error from '../models/Error';
import Loading from '../models/Loading';
import Empty from '../models/Empty';
import { fadeUp } from '@/lib/animations';

const ProjectSection = () => {

    const {inView,ref}=useInView({
        rootMargin: '500px',
    })
    const {projects: projects, isLoading, isError} = useGetProjects({page: 1,inView});

    if(isError) <Error/>
    return (
        <section id='projects' className='mt-8 p-4' ref={ref}>
            <Title text={'Projects'} subTitle={"A selection of things I've built and shipped"}/>
            {
                isLoading ?
                    <Loading/>
                :
                projects?.data?.projects.length === 0 ?
                <Empty name={'Projects'}/>
                :
                <motion.div
                    className="container flex flex-col gap-4 mt-8"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.05 }}
                    variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
                >
                    {
                        projects?.data?.projects?.slice(0, 3).map((project,i)=> (
                            <motion.div key={project._id} variants={fadeUp}>
                                <ProjectCard project={project} first={i === 0} />
                            </motion.div>
                        ) )
                    }
                </motion.div>
            }
            <motion.div
                className="flex justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                <Button className={"rounded-md border mx-auto my-4 w-fit font-bold text-lg px-4 py-5"}>
                    <Link to="/projects">
                        More Projects
                    </Link>
                </Button>
            </motion.div>
        </section>
    )
}

export default ProjectSection