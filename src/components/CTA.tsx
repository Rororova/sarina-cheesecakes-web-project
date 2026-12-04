'use client';

import { motion } from 'framer-motion';

interface CTAProps {
    title?: string;
    subtitle?: string;
    buttonText?: string;
}

export default function CTA({
    title = 'Taste the Exquisite',
    subtitle = 'Available for delivery and pickup in Jaipur. Please order 24 hours in advance for custom cakes.',
    buttonText = 'ORDER YOUR CHEESECAKE'
}: CTAProps) {
    return (
        <section id="order" className="py-16 md:py-32 px-4 text-center relative">
            <motion.div
                className="max-w-xl mx-auto space-y-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <h2 className="text-4xl md:text-6xl font-normal italic tracking-tight text-[#f2efe9]">
                    {title.split(' ').slice(0, -1).join(' ')} <br />
                    <span className="text-[#cba163]">{title.split(' ').slice(-1)[0]}</span>
                </h2>
                <p className="font-sans-alt text-sm font-light text-[#f2efe9] opacity-70 tracking-wide">
                    {subtitle}
                </p>

                <div className="pt-8">
                    <a
                        href="/products"
                        className="inline-block relative overflow-hidden group border border-[#cba163] px-10 py-4 rounded-sm transition-all duration-300"
                    >
                        <span className="absolute inset-0 w-full h-full bg-[#cba163] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                        <span className="relative flex items-center gap-3 font-sans-alt text-xs tracking-[0.2em] text-[#cba163] group-hover:text-[#2a0a10] transition-colors duration-300">
                            {buttonText}
                        </span>
                    </a>
                </div>
            </motion.div>
        </section>
    );
}
