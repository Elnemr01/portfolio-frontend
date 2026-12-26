import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowBigLeft, Link2 } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import useGetProjectById from '@/hooks/projects/useGetProjectById'
import useMediaQuery from '@/hooks/useMediaQuery'
import Error from '@/myComponents/models/Error'
import Loading from '@/myComponents/models/Loading'
import ProjectGalleryDesktop from '@/myComponents/projectSection/ProjectGalleryDesktop'
import ProjectGalleryMobile from '@/myComponents/projectSection/ProjectGalleryMobile'
import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/animations'

const ProjectDetails = () => {
    const { id } = useParams()
    const { project, isLoading, isError } = useGetProjectById({ id })
    const isDesktop = useMediaQuery('(min-width: 992px)')

    const projectStatus = useMemo(() => ({
        'completed': 'bg-green-500 text-light',
        'in-progress': 'bg-yellow-500 text-light',
        'planned': 'bg-red-500 text-light',
    }), [])

    if (isLoading) return (
        <div className='flex justify-center items-center h-screen'>
            <Loading />
        </div>
    )
    if (isError) return <Error />

    const data = project?.data
    if (!data) return <Error />

    const images = data.images || []

    const frontendSkills = data.skills?.filter((skill) => skill.catogery === 'frontend') || []
    const backendSkills = data.skills?.filter((skill) => skill.catogery === 'backend') || []

    return (
        <section>
            <motion.div
                className='container flex flex-col gap-6 my-8 pb-8'
                variants={staggerContainer(0.12)}
                initial="hidden"
                animate="visible"
            >
                <motion.div
                    className='arrow border border-dark rounded-md w-fit dark:text-light dark:border-light'
                    variants={fadeUp}
                    whileHover={{ x: -6 }}
                >
                    <Link to='/projects' className='flex items-center gap-2 px-2 py-2'>
                        <ArrowBigLeft size={15} className='dark:text-light' />
                    </Link>
                </motion.div>
                <motion.h1 className='text-lg md:text-3xl text-primary' variants={fadeUp}>
                    {data.title}
                    <motion.span
                        className={`ml-4 text-sm font-semibold px-2 py-1 rounded-full
                        ${projectStatus[data.status]}`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 18, delay: 0.5 }}
                    >{data.status?.split('-').join(' ')}</motion.span>
                </motion.h1>

                {images.length > 0 && (
                    <motion.div className='w-full' variants={fadeUp}>
                        {isDesktop
                            ? <ProjectGalleryDesktop images={images} />
                            : <ProjectGalleryMobile images={images} />}
                    </motion.div>
                )}

                <motion.div className='front flex flex-col gap-2 text-base' variants={fadeUp}>
                    <h3 className='text-dark dark:text-secondary text-base md:text-xl'>{data.subtitle}</h3>
                    <motion.div
                        className='links flex items-center gap-4'
                        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }}
                    >
                        {data.github && <motion.a
                            href={data.github} target='_blank' rel='noopener noreferrer'
                            className='flex items-center text-light gap-2 dark:text-dark px-2 py-1 font-semibold bg-dark dark:bg-light rounded-md cursor-pointer'
                            variants={fadeUp}
                            whileHover={{ y: -3, scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            <SiGithub size={20} />
                            <span>View Code</span>
                        </motion.a>}
                        {data.live && <motion.a
                            href={data.live} target='_blank' rel='noopener noreferrer'
                            className='flex items-center text-light gap-2 dark:text-dark px-2 py-1 font-semibold bg-dark dark:bg-light rounded-md cursor-pointer'
                            variants={fadeUp}
                            whileHover={{ y: -3, scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            <Link2 size={20} />
                            <span>Live</span>
                        </motion.a>}
                    </motion.div>
                </motion.div>

                {data.description?.length > 0 && (
                    <motion.div
                        className='description  text-base md:text-xl
                        border border-y-dark dark:border-secondary dark:border-x-transparent border-transparent p-4 mt-4'
                        variants={fadeUp}
                    >
                        <h3 className='text-lg font-semibold text-dark dark:text-secondary mb-4'>Description</h3>
                        <motion.ul
                            className='flex flex-col gap-3 list-disc pl-4'
                            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
                        >
                            {data.description.map((desc, index) => (
                                <motion.li
                                    key={index}
                                    className='text-dark dark:text-secondary'
                                    variants={{ hidden: { opacity: 0, x: -16 }, visible: { opacity: 1, x: 0 } }}
                                >{desc}</motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>
                )}

                {(frontendSkills.length > 0 || backendSkills.length > 0) && (
                    <motion.div className='skills my-4 px-4  text-base md:text-xl' variants={fadeUp}>
                        <h3 className='text-xl font-semibold text-dark dark:text-secondary my-4'>Skills</h3>
                        {frontendSkills.length > 0 &&
                            <ul className='flex gap-1 flex-wrap'>
                                <li className='font-semibold'>Frontend : </li>
                                {frontendSkills.map((skill, index) => (
                                    <li key={index} className='text-dark dark:text-secondary'>
                                        {
                                            index === frontendSkills.length - 1 ? skill.skillName : `${skill.skillName} , `
                                        }
                                    </li>
                                ))}
                            </ul>
                        }
                        {backendSkills.length > 0 &&
                            <ul className='flex gap-1 text-base flex-wrap mt-4'>
                                <li className='font-semibold'>Backend : </li>
                                {backendSkills.map((skill, index) => (
                                    <li key={index} className='text-dark dark:text-secondary'>
                                        {
                                            index === backendSkills.length - 1 ? skill.skillName : `${skill.skillName} , `
                                        }
                                    </li>
                                ))}
                            </ul>
                        }
                    </motion.div>
                )}
            </motion.div>
        </section>
    )
}

export default ProjectDetails
