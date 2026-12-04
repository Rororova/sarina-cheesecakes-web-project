'use client';

import { motion } from 'framer-motion';

interface AboutProps {
    quote?: string;
    established?: string;
}

export default function About({
    quote = "At Sarina Cheesecake, we believe every bite should feel special. Our cheesecakes are freshly handcrafted in Jaipur, using the finest ingredients and baked with care. From our rich and creamy signature Basque cheesecake to exciting seasonal flavors, each creation is made to bring joy to your celebrations, gifting moments, or even your quiet coffee breaks. Because at Sarina, it’s not just dessert it’s a little piece of happiness",
    established = '2024'
}: AboutProps) {
    return (
        <section className="py-16 md:py-32 px-6 flex justify-center items-center bg-[#2a0a10]">
            <motion.div
                className="max-w-2xl text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#cba163"
                    strokeWidth="1.5"
                    className="mx-auto mb-8 opacity-80"
                >
                    <path d="M6 13.87A4 4 0 0 1 7.41 6a5 5 0 0 1 8.18 0A4 4 0 0 1 17 13.87V21H7v-7.13z"></path>
                    <path d="M12 21v-8"></path>
                    <path d="M12 13c-2.5 0-4-1.5-4-4"></path>
                    <path d="M12 13c2.5 0 4-1.5 4-4"></path>
                    <path d="M12 3v2"></path>
                </svg>

                <p className="text-xl md:text-3xl font-light leading-loose text-[#f2efe9]">
                    &ldquo;{quote.split('handcrafted')[0]}
                    <span className="italic text-[#cba163]">handcrafted</span>
                    {quote.split('handcrafted')[1]}&rdquo;
                </p>

                <div className="mt-12">
                    <span className="font-sans-alt text-xs tracking-[0.2em] text-[#cba163] opacity-60">
                        EST. {established}
                    </span>
                </div>
            </motion.div>
        </section>
    );
}
