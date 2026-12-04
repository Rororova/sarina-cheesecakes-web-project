'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function Featured() {
    return (
        <section className="py-12 md:py-24 px-4 md:px-12 w-full max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <Link href="/products">
                    <motion.div
                        className="relative group cursor-pointer overflow-hidden rounded-sm order-2 md:order-1"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=2070&auto=format&fit=crop"
                            alt="Signature Berry Cheesecake"
                            width={800}
                            height={1000}
                            className="w-full aspect-[4/5] md:aspect-[3/4] object-cover transition-transform duration-[1.5s] ease-in-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
                        />
                    </motion.div>
                </Link>

                <motion.div
                    className="flex flex-col justify-center text-left space-y-8 order-1 md:order-2 md:pl-12"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <span className="font-sans-alt text-xs tracking-[0.25em] text-[#cba163] uppercase">
                        Signature Collection
                    </span>
                    <h3 className="text-4xl md:text-5xl font-normal leading-tight tracking-tight text-[#f2efe9]">
                        The Classic<br />
                        <span className="italic text-[#cba163]">New York</span> Style
                    </h3>
                    <p className="text-lg md:text-xl font-light leading-relaxed text-[#f2efe9] opacity-80 max-w-md">
                        Rich, creamy, and baked to perfection with a golden graham cracker crust.
                        Topped with a fresh artisanal berry coulis.
                    </p>
                    <div className="pt-4">
                        <Link href="/products" className="group flex items-center gap-3 text-[#f2efe9] hover:text-[#cba163] transition-colors duration-300">
                            <span className="font-sans-alt text-xs tracking-[0.2em] border-b border-[#cba163] pb-1">
                                EXPLORE
                            </span>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                className="transform group-hover:translate-x-1 transition-transform duration-300"
                            >
                                <path d="M5 12h14M12 5l7 7-7 7"></path>
                            </svg>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
