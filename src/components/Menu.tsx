'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MenuItem } from '@/lib/api';

interface MenuProps {
    items?: MenuItem[];
}

type CategoryFilter = 'all' | 'cheesecake' | 'newyork_cheesecake' | 'cookies' | 'other_bakery';

const categoryLabels: Record<CategoryFilter, string> = {
    all: 'All Menu',
    cheesecake: 'Burnt Basque Cheesecake',
    newyork_cheesecake: 'New York Cheesecake',
    cookies: 'Cookies',
    other_bakery: 'Other Bakery Items',
};

const categoryTagColors: Record<string, string> = {
    cheesecake: 'bg-[#cba163] text-[#2a0a10]',
    newyork_cheesecake: 'bg-[#7c3f2a] text-white',
    cookies: 'bg-amber-600 text-white',
    other_bakery: 'bg-rose-700 text-white',
};

// Default menu items removed
const defaultItems: MenuItem[] = [];

function getPlainPreview(text: string): string {
    // Strip icon shortcodes, collapse newlines to spaces, extract first sentence
    const plain = text.replace(/:icon-[a-z-]+:/g, '').replace(/\n+/g, ' ').trim();
    const match = plain.match(/^[^.!?]*[.!?]/);
    return match ? match[0].trim() : plain.slice(0, 120);
}

export default function Menu({ items = [] }: MenuProps) {
    const displayItems = items;
    const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
    const [showAll, setShowAll] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Filter items by category
    const filteredItems = activeFilter === 'all'
        ? displayItems
        : displayItems.filter(item => item.category === activeFilter);

    // Get bestsellers or all items based on showAll state
    const visibleItems = showAll
        ? filteredItems
        : filteredItems.filter(item => item.isBestseller);

    // Show "View More" only if there are non-bestseller items
    const hasMoreItems = filteredItems.length > filteredItems.filter(item => item.isBestseller).length;

    return (
        <section id="menu" className="py-24 px-4 md:px-12 w-full max-w-7xl mx-auto">
            <motion.div
                className="flex flex-col items-center mb-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
            >
                {/* Title with Hamburger Menu */}
                <div className="flex items-center gap-4 mb-4">
                    <Link href="/products" className="hover:text-[#cba163] transition-colors duration-300">
                        <h3 className="text-4xl md:text-5xl font-normal italic tracking-tight">
                            Bestsellers
                        </h3>
                    </Link>

                    {/* Hamburger Menu Icon */}
                    <div className="relative">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-2 text-[#f2efe9] hover:text-[#cba163] transition-colors relative"
                            aria-label="Filter menu"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                className={`transition-transform duration-300 ${isMenuOpen ? 'rotate-90' : ''}`}
                            >
                                <path d="M3 12h18M3 6h18M3 18h18" />
                            </svg>
                            {activeFilter !== 'all' && (
                                <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#cba163] rounded-full" />
                            )}
                        </button>

                        {/* Dropdown Menu */}
                        <AnimatePresence>
                            {isMenuOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute top-full right-0 mt-2 bg-[#2a0a10] border border-[#cba163]/30 rounded-sm overflow-hidden z-50 min-w-[200px] shadow-xl"
                                >
                                    <div className="px-4 py-3 border-b border-[#cba163]/20">
                                        <p className="font-sans-alt text-[10px] tracking-[0.2em] text-[#cba163] uppercase">
                                            Filter by Category
                                        </p>
                                    </div>
                                    {(Object.keys(categoryLabels) as CategoryFilter[]).map((category) => (
                                        <button
                                            key={category}
                                            onClick={() => {
                                                setActiveFilter(category);
                                                setIsMenuOpen(false);
                                                setShowAll(false);
                                            }}
                                            className={`w-full px-4 py-3 text-left font-sans-alt text-sm tracking-wide transition-colors duration-200 flex items-center gap-2 ${activeFilter === category
                                                ? 'bg-[#cba163] text-[#2a0a10]'
                                                : 'text-[#f2efe9] hover:bg-[#cba163]/20'
                                                }`}
                                        >
                                            {activeFilter === category && (
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="14"
                                                    height="14"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                >
                                                    <path d="M20 6L9 17l-5-5" />
                                                </svg>
                                            )}
                                            {categoryLabels[category]}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                <div className="w-12 h-[1px] bg-[#cba163] mb-2" />
                <Link
                    href="/products"
                    className="font-sans-alt text-xs tracking-[0.15em] text-[#cba163] hover:text-[#f2efe9] transition-colors duration-300 uppercase mb-4"
                >
                    Browse Desserts →
                </Link>

                {/* Active Filter Badge */}
                {activeFilter !== 'all' && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center gap-2"
                    >
                        <span className="font-sans-alt text-xs text-[#cba163]">
                            {categoryLabels[activeFilter]}
                        </span>
                        <button
                            onClick={() => setActiveFilter('all')}
                            className="text-[#f2efe9] opacity-60 hover:opacity-100 transition-opacity"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                            >
                                <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                        </button>
                    </motion.div>
                )}
            </motion.div>

            {/* Bestsellers Label */}
            {!showAll && visibleItems.length > 0 && (
                <motion.p
                    className="text-center font-sans-alt text-xs tracking-[0.25em] text-[#cba163] uppercase mb-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                >
                    ★ Bestsellers
                </motion.p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-y-16 gap-x-8">
                <AnimatePresence mode="wait">
                    {visibleItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            className="group h-full"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            layout
                        >
                            <Link href={`/products/${item.id}`} className="block h-full cursor-pointer">
                                <div className="overflow-hidden rounded-sm mb-6 relative">
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                                    {item.imageUrl && (
                                        <Image
                                            src={item.imageUrl}
                                            alt={item.name}
                                            width={600}
                                            height={600}
                                            className="w-full aspect-square object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                        />
                                    )}
                                    {/* Category Tag */}
                                    <span className={`absolute top-4 right-4 z-20 font-sans-alt text-[10px] tracking-widest px-3 py-1 uppercase rounded-sm ${categoryTagColors[item.category] || categoryTagColors.cheesecake}`}>
                                        {categoryLabels[item.category as CategoryFilter] || 'Cheesecake'}
                                    </span>
                                    {item.isBestseller && (
                                        <span className="absolute top-4 left-4 z-20 bg-[#cba163] text-[#2a0a10] font-sans-alt text-[10px] tracking-widest px-3 py-1 uppercase">
                                            Bestseller
                                        </span>
                                    )}
                                </div>
                                <div className="flex justify-between items-baseline mb-2">
                                    <h4 className="text-2xl font-normal text-[#f2efe9] group-hover:text-[#cba163] transition-colors">{item.name}</h4>
                                    {item.price && (
                                        <span className="font-sans-alt text-sm text-[#cba163]">
                                            ₹{item.price.toLocaleString()}
                                        </span>
                                    )}
                                </div>
                                {item.description && (
                                    <p className="font-sans-alt text-xs font-light text-[#f2efe9] opacity-60 leading-relaxed tracking-wide">
                                        {getPlainPreview(item.description)}
                                    </p>
                                )}
                            </Link>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* View More Button - Links to Products Page */}
            <motion.div
                className="flex justify-center mt-16"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
            >
                <Link
                    href="/products"
                    className="group flex items-center gap-3 text-[#f2efe9] hover:text-[#cba163] transition-colors duration-300"
                >
                    <span className="font-sans-alt text-xs tracking-[0.2em] border-b border-[#cba163] pb-1">
                        VIEW MORE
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
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </Link>
            </motion.div>

            {/* Empty State */}
            {visibleItems.length === 0 && (
                <motion.div
                    className="text-center py-16"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                >
                    <p className="font-sans-alt text-sm text-[#f2efe9] opacity-60">
                        No bestsellers found in this category.
                    </p>
                    <Link
                        href="/products"
                        className="inline-block mt-4 font-sans-alt text-xs tracking-[0.2em] text-[#cba163] border-b border-[#cba163] pb-1 hover:text-[#f2efe9] transition-colors"
                    >
                        VIEW ALL PRODUCTS
                    </Link>
                </motion.div>
            )}
        </section>
    );
}
