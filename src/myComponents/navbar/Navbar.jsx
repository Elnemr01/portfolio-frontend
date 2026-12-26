import { navLinks } from '@/constants/data'
import { Layers, Menu, Moon, Sun, Thermometer } from 'lucide-react'
import React, { useCallback, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useTheme } from '@/contextApi/ThemeProvider'

const Navbar = () => {

    const {theme,setTheme}=useTheme();
    
    const links = useMemo(()=> navLinks, [])

    const toggleTheme = useCallback(() => {
        setTheme(theme === "dark" ? "light" : "dark")
    }, [theme])

    return (
        <motion.header
            className='py-5 shadow-md dark:shadow-primary fixed top-0 left-0  mx-auto w-full z-50 bg-background'
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
            <div className="container flex items-center justify-between">
                <motion.div
                    className="logo"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    <span className='text-primary font-semibold text-2xl'>Elnemr</span>
                    <span className='text-primary-1 font-semibold'>.</span>
                    <span className='text-dark dark:text-light font-semibold'>Dev</span>
                </motion.div>
                <nav className=" items-center gap-4 flex">
                    <ul className="links hidden gap-4 items-center sm:flex">
                        {
                            links.map((link, index) => (
                                <motion.li
                                    key={index}
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.15 + index * 0.07, duration: 0.4 }}
                                    whileHover={{ y: -2 }}
                                >
                                    <a href={link.to} className={'text-dark dark:text-light font-semibold'}>
                                        {link.title}
                                    </a>
                                </motion.li>
                            ))
                        }
                    </ul>
                    <div className="mobile-list block sm:hidden">
                        <DropdownMenu className='p-4'>
                            <DropdownMenuTrigger render={<Button variant="flat" className="cursor-pointer font-bold text-xl">
                                <Menu size={20} />
                            </Button>} />
                            <DropdownMenuContent className="w-40" align="start">
                                <DropdownMenuGroup>
                                    {
                                        links.map((link, index) => (
                                            <DropdownMenuItem key={index}>
                                                <a href={link.to} className={'text-dark dark:text-light font-semibold px-2 my-1 w-full'}>
                                                    {link.title}
                                                </a>
                                            </DropdownMenuItem>
                                        ))
                                    }
                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    <motion.div
                        className="theme"
                        whileHover={{ rotate: 25, scale: 1.15 }}
                        whileTap={{ scale: 0.9, rotate: -20 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    >
                        {theme === "dark" ? (
                            <Sun className="h-[1.2rem] w-[1.2rem] cursor-pointer" onClick={()=> toggleTheme()}/>
                        ) : (
                            <Moon className="h-[1.2rem] w-[1.2rem] cursor-pointer" onClick={()=> toggleTheme()}/>
                        )}
                    </motion.div>
                </nav>

            </div>
        </motion.header>
    )

}

export default Navbar