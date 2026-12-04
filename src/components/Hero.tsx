'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface HeroProps {
    title?: string;
    subtitle?: string;
    location?: string;
}

export default function Hero({
    title = 'Sarina',
    subtitle = 'CHEESECAKES & BAKERY',
    location = 'JAIPUR, INDIA'
}: HeroProps) {
    return (
        <header className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden -mt-16">
            <div className="max-w-4xl mx-auto z-10">
                <motion.h1
                    className="text-6xl md:text-9xl font-medium italic tracking-tight mb-2 text-[#f2efe9]"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                >
                    {title}
                </motion.h1>

                <motion.div
                    className="w-24 h-[1px] bg-[#cba163] mx-auto my-6 opacity-60"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                />

                <motion.h2
                    className="font-sans-alt text-xs md:text-sm tracking-[0.3em] text-[#cba163] font-light"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.7 }}
                >
                    {subtitle}
                </motion.h2>

                <motion.div
                    className="mt-8 flex items-center justify-center gap-2 text-[#f2efe9] opacity-70 font-sans-alt text-xs tracking-widest"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 0.7, y: 0 }}
                    transition={{ duration: 1, delay: 1 }}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#cba163" strokeWidth="1.5">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"></path>
                        <circle cx="12" cy="9" r="2.5"></circle>
                    </svg>
                    <span>{location}</span>
                </motion.div>

                <motion.div
                    className="mt-10"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.3 }}
                >
                    <Link
                        href="/products"
                        className="inline-flex items-center gap-2 px-8 py-3 border border-[#cba163]/60 text-[#cba163] font-sans-alt text-xs tracking-[0.2em] uppercase hover:bg-[#cba163] hover:text-[#2a0a10] transition-all duration-500"
                    >
                        Browse Menu
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="transform group-hover:translate-x-1 transition-transform">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5, y: [0, 10, 0] }}
                transition={{
                    opacity: { duration: 1, delay: 1.5 },
                    y: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
                }}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f2efe9" strokeWidth="1.5">
                    <path d="M12 5v14M19 12l-7 7-7-7"></path>
                </svg>
            </motion.div>
        </header>
    );
}
