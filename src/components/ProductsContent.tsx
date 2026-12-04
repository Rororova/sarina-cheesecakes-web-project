'use client';

import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MenuItemWithImages } from '@/lib/api';

interface ProductsPageProps {
    items?: MenuItemWithImages[];
}

type CategoryFilter = 'all' | 'cheesecake' | 'newyork_cheesecake' | 'cookies' | 'other_bakery';

function getFirstLine(text: string): string {
    const lines = text.split('\n');
    for (const line of lines) {
        const clean = line.replace(/:icon-[a-z-]+:/g, '').trim();
        if (clean) return clean;
    }
    return '';
}

const categoryLabels: Record<CategoryFilter, string> = {
    all: 'All Products',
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

// --- Price Range Slider Component ---
function PriceRangeSlider({
    min,
    max,
    value,
    onChange,
}: {
    min: number;
    max: number;
    value: [number, number];
    onChange: (val: [number, number]) => void;
}) {
    const trackRef = useRef<HTMLDivElement>(null);
    const [dragging, setDragging] = useState<'min' | 'max' | null>(null);

    const getPercent = (val: number) => ((val - min) / (max - min)) * 100;

    const getValueFromPosition = useCallback(
        (clientX: number) => {
            if (!trackRef.current) return min;
            const rect = trackRef.current.getBoundingClientRect();
            const percent = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
            return Math.round(min + percent * (max - min));
        },
        [min, max]
    );

    const handleMove = useCallback(
        (clientX: number) => {
            if (!dragging) return;
            const newVal = getValueFromPosition(clientX);
            if (dragging === 'min') {
                onChange([Math.min(newVal, value[1] - 50), value[1]]);
            } else {
                onChange([value[0], Math.max(newVal, value[0] + 50)]);
            }
        },
        [dragging, getValueFromPosition, onChange, value]
    );

    useEffect(() => {
        if (!dragging) return;
        const onMouseMove = (e: MouseEvent) => handleMove(e.clientX);
        const onTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientX);
        const onEnd = () => setDragging(null);
        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseup', onEnd);
        window.addEventListener('touchmove', onTouchMove, { passive: false });
        window.addEventListener('touchend', onEnd);
        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseup', onEnd);
            window.removeEventListener('touchmove', onTouchMove);
            window.removeEventListener('touchend', onEnd);
        };
    }, [dragging, handleMove]);

    return (
        <div className="pt-2 pb-1 select-none">
            <div className="flex justify-between mb-3">
                <span className="font-sans-alt text-xs text-[#f2efe9] opacity-70">
                    ₹{value[0].toLocaleString()}
                </span>
                <span className="font-sans-alt text-xs text-[#f2efe9] opacity-70">
                    ₹{value[1].toLocaleString()}
                </span>
            </div>
            <div
                ref={trackRef}
                className="relative h-2 rounded-full bg-[#3d0f17] cursor-pointer"
                onClick={(e) => {
                    const val = getValueFromPosition(e.clientX);
                    const distToMin = Math.abs(val - value[0]);
                    const distToMax = Math.abs(val - value[1]);
                    if (distToMin < distToMax) {
                        onChange([Math.min(val, value[1] - 50), value[1]]);
                    } else {
                        onChange([value[0], Math.max(val, value[0] + 50)]);
                    }
                }}
            >
                {/* Active range */}
                <div
                    className="absolute h-full rounded-full"
                    style={{
                        left: `${getPercent(value[0])}%`,
                        width: `${getPercent(value[1]) - getPercent(value[0])}%`,
                        background: 'linear-gradient(90deg, #cba163, #e0c48a)',
                    }}
                />
                {/* Min thumb */}
                <div
                    className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 border-[#cba163] bg-[#2a0a10] cursor-grab active:cursor-grabbing shadow-lg shadow-[#cba163]/30 hover:scale-110 transition-transform"
                    style={{ left: `${getPercent(value[0])}%`, transform: 'translate(-50%, -50%)' }}
                    onMouseDown={(e) => { e.preventDefault(); setDragging('min'); }}
                    onTouchStart={(e) => { e.preventDefault(); setDragging('min'); }}
                />
                {/* Max thumb */}
                <div
                    className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 border-[#cba163] bg-[#2a0a10] cursor-grab active:cursor-grabbing shadow-lg shadow-[#cba163]/30 hover:scale-110 transition-transform"
                    style={{ left: `${getPercent(value[1])}%`, transform: 'translate(-50%, -50%)' }}
                    onMouseDown={(e) => { e.preventDefault(); setDragging('max'); }}
                    onTouchStart={(e) => { e.preventDefault(); setDragging('max'); }}
                />
            </div>
        </div>
    );
}

// --- Filter Sidebar Content ---
function FilterSidebarContent({
    activeCategory,
    setActiveCategory,
    priceRange,
    setPriceRange,
    globalPriceRange,
    allToppingNames,
    selectedToppings,
    toggleTopping,
    activeFilterCount,
    clearAllFilters,
}: {
    activeCategory: CategoryFilter;
    setActiveCategory: (c: CategoryFilter) => void;
    priceRange: [number, number];
    setPriceRange: (r: [number, number]) => void;
    globalPriceRange: [number, number];
    allToppingNames: string[];
    selectedToppings: Set<string>;
    toggleTopping: (t: string) => void;
    activeFilterCount: number;
    clearAllFilters: () => void;
}) {
    return (
        <div className="flex flex-col gap-6">
            {/* Header with clear */}
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-normal italic text-[#f2efe9]">Filters</h2>
                {activeFilterCount > 0 && (
                    <button
                        onClick={clearAllFilters}
                        className="font-sans-alt text-[10px] tracking-[0.15em] text-[#cba163] uppercase hover:text-[#f2efe9] transition-colors"
                    >
                        Clear All ({activeFilterCount})
                    </button>
                )}
            </div>
            <div className="h-[1px] bg-[#cba163]/20" />

            {/* Category */}
            <div>
                <h3 className="font-sans-alt text-[10px] tracking-[0.2em] text-[#cba163] uppercase mb-3">
                    Category
                </h3>
                <div className="flex flex-col gap-1.5">
                    {(Object.keys(categoryLabels) as CategoryFilter[]).map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-sm text-left font-sans-alt text-xs tracking-wide transition-all duration-200 ${
                                activeCategory === cat
                                    ? 'bg-[#cba163]/15 text-[#cba163]'
                                    : 'text-[#f2efe9]/70 hover:text-[#f2efe9] hover:bg-[#f2efe9]/5'
                            }`}
                        >
                            <span
                                className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center transition-colors ${
                                    activeCategory === cat
                                        ? 'border-[#cba163] bg-[#cba163]'
                                        : 'border-[#f2efe9]/30'
                                }`}
                            >
                                {activeCategory === cat && (
                                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#2a0a10" strokeWidth="3">
                                        <path d="M20 6L9 17l-5-5" />
                                    </svg>
                                )}
                            </span>
                            {categoryLabels[cat]}
                        </button>
                    ))}
                </div>
            </div>
            <div className="h-[1px] bg-[#cba163]/20" />

            {/* Price Range */}
            <div>
                <h3 className="font-sans-alt text-[10px] tracking-[0.2em] text-[#cba163] uppercase mb-3">
                    Price Range
                </h3>
                <PriceRangeSlider
                    min={globalPriceRange[0]}
                    max={globalPriceRange[1]}
                    value={priceRange}
                    onChange={setPriceRange}
                />
            </div>
            <div className="h-[1px] bg-[#cba163]/20" />

            {/* Toppings */}
            {allToppingNames.length > 0 && (
                <div>
                    <h3 className="font-sans-alt text-[10px] tracking-[0.2em] text-[#cba163] uppercase mb-3">
                        Toppings Available
                    </h3>
                    <div className="flex flex-col gap-1.5">
                        {allToppingNames.map((topping) => (
                            <button
                                key={topping}
                                onClick={() => toggleTopping(topping)}
                                className={`flex items-center gap-2.5 px-3 py-2 rounded-sm text-left font-sans-alt text-xs tracking-wide transition-all duration-200 ${
                                    selectedToppings.has(topping)
                                        ? 'bg-[#cba163]/15 text-[#cba163]'
                                        : 'text-[#f2efe9]/70 hover:text-[#f2efe9] hover:bg-[#f2efe9]/5'
                                }`}
                            >
                                <span
                                    className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center transition-colors ${
                                        selectedToppings.has(topping)
                                            ? 'border-[#cba163] bg-[#cba163]'
                                            : 'border-[#f2efe9]/30'
                                    }`}
                                >
                                    {selectedToppings.has(topping) && (
                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#2a0a10" strokeWidth="3">
                                            <path d="M20 6L9 17l-5-5" />
                                        </svg>
                                    )}
                                </span>
                                {topping}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

// --- Main Component ---
export default function ProductsContent({ items = [] }: ProductsPageProps) {
    const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
    const [selectedToppings, setSelectedToppings] = useState<Set<string>>(new Set());
    const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
    const [navigating, setNavigating] = useState(false);
    const router = useRouter();

    // Compute global price range from data
    const globalPriceRange = useMemo<[number, number]>(() => {
        const prices = items.map((i) => i.price).filter((p): p is number => p !== null);
        if (prices.length === 0) return [0, 5000];
        return [0, Math.ceil(Math.max(...prices))];
    }, [items]);

    const [priceRange, setPriceRange] = useState<[number, number]>(globalPriceRange);
    // Sync price range when globalPriceRange changes
    useEffect(() => {
        setPriceRange(globalPriceRange);
    }, [globalPriceRange]);

    const allToppingNames = useMemo(() => {
        const set = new Set<string>();
        items.forEach((i) => i.toppings?.forEach((t) => set.add(t.name)));
        return Array.from(set).sort();
    }, [items]);

    const toggleTopping = useCallback((t: string) => {
        setSelectedToppings((prev) => {
            const next = new Set(prev);
            next.has(t) ? next.delete(t) : next.add(t);
            return next;
        });
    }, []);

    // Compute active filter count
    const activeFilterCount = useMemo(() => {
        let count = 0;
        if (activeCategory !== 'all') count++;
        if (priceRange[0] !== globalPriceRange[0] || priceRange[1] !== globalPriceRange[1]) count++;
        count += selectedToppings.size;
        return count;
    }, [activeCategory, priceRange, globalPriceRange, selectedToppings]);

    const clearAllFilters = useCallback(() => {
        setActiveCategory('all');
        setPriceRange(globalPriceRange);
        setSelectedToppings(new Set());
    }, [globalPriceRange]);

    // Filter items
    const filteredItems = useMemo(() => {
        return items
            .filter((item) => {
                // Category
                if (activeCategory !== 'all' && item.category !== activeCategory) return false;
                // Price
                const price = item.price ?? 0;
                if (price < priceRange[0] || price > priceRange[1]) return false;
                // Toppings: item must have at least one matching topping
                if (selectedToppings.size > 0) {
                    const itemToppingNames = new Set(item.toppings?.map((t) => t.name) || []);
                    let hasMatch = false;
                    selectedToppings.forEach((t) => { if (itemToppingNames.has(t)) hasMatch = true; });
                    if (!hasMatch) return false;
                }
                return true;
            })
            .sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller));
    }, [items, activeCategory, priceRange, selectedToppings]);

    // Group items by category for display
    const groupedItems = useMemo(() => {
        if (activeCategory !== 'all') return { [activeCategory]: filteredItems };
        return filteredItems.reduce((acc, item) => {
            const cat = item.category || 'cheesecake';
            if (!acc[cat]) acc[cat] = [];
            acc[cat].push(item);
            return acc;
        }, {} as Record<string, MenuItemWithImages[]>);
    }, [filteredItems, activeCategory]);

    // Shared filter sidebar props
    const filterProps = {
        activeCategory,
        setActiveCategory,
        priceRange,
        setPriceRange,
        globalPriceRange,
        allToppingNames,
        selectedToppings,
        toggleTopping,
        activeFilterCount,
        clearAllFilters,
    };

    return (
        <div className="min-h-screen bg-[#2a0a10]">
            {/* Loading Overlay */}
            {navigating && (
                <div className="fixed inset-0 flex items-center justify-center bg-[#2a0a10] z-[100]">
                    <div className="loader"></div>
                </div>
            )}

            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-[#2a0a10]/95 backdrop-blur-sm border-b border-[#cba163]/20">
                <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
                    <Link href="/" className="text-[#f2efe9] hover:text-[#cba163] transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M19 12H5M12 5l-7 7 7 7" />
                        </svg>
                    </Link>

                    <Link href="/" className="flex flex-col items-center group">
                        <span className="text-xl md:text-3xl font-medium italic tracking-tight text-[#f2efe9] group-hover:text-[#cba163] transition-colors duration-500">Sarina</span>
                        <div className="w-6 md:w-8 h-[1px] bg-[#cba163] my-1 opacity-60" />
                        <span className="hidden md:block font-sans-alt text-[8px] tracking-[0.25em] text-[#cba163] uppercase">Cheesecakes & Bakery</span>
                    </Link>

                    {/* Mobile filter toggle */}
                    <button
                        onClick={() => setMobileFilterOpen(true)}
                        className="lg:hidden relative p-2 text-[#f2efe9] hover:text-[#cba163] transition-colors"
                        aria-label="Open filters"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
                        </svg>
                        {activeFilterCount > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#cba163] text-[#2a0a10] text-[9px] font-sans-alt font-bold rounded-full flex items-center justify-center">
                                {activeFilterCount}
                            </span>
                        )}
                    </button>

                    {/* Spacer for desktop (no hamburger) */}
                    <div className="hidden lg:block w-10" />
                </div>
            </header>

            {/* Mobile Filter Overlay */}
            <AnimatePresence>
                {mobileFilterOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 bg-black/60 z-[60] lg:hidden"
                            onClick={() => setMobileFilterOpen(false)}
                        />
                        {/* Slide-over Panel */}
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                            className="fixed top-0 left-0 bottom-0 w-[85vw] max-w-[340px] bg-[#2a0a10] border-r border-[#cba163]/20 z-[70] lg:hidden overflow-y-auto"
                        >
                            <div className="p-5">
                                {/* Close Button */}
                                <div className="flex justify-end mb-2">
                                    <button
                                        onClick={() => setMobileFilterOpen(false)}
                                        className="p-2 text-[#f2efe9] hover:text-[#cba163] transition-colors"
                                        aria-label="Close filters"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M18 6L6 18M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                                <FilterSidebarContent {...filterProps} />
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Layout: Sidebar + Content */}
            <div className="pt-[73px] flex max-w-[1400px] mx-auto">
                {/* Desktop Sidebar */}
                <aside className="hidden lg:block w-[280px] min-w-[280px] border-r border-[#cba163]/10 px-6 py-8 sticky top-[73px] h-[calc(100vh-73px)] overflow-y-auto">
                    <FilterSidebarContent {...filterProps} />
                </aside>

                {/* Main Content */}
                <main className="flex-1 min-w-0 px-4 md:px-8 py-8">
                    {/* Active Filters Chips */}
                    {activeFilterCount > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-wrap items-center gap-2 mb-6"
                        >
                            <span className="font-sans-alt text-[10px] tracking-[0.15em] text-[#f2efe9]/50 uppercase mr-1">
                                Active:
                            </span>
                            {activeCategory !== 'all' && (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#cba163]/15 font-sans-alt text-[11px] text-[#cba163]">
                                    {categoryLabels[activeCategory]}
                                    <button onClick={() => setActiveCategory('all')} className="hover:text-[#f2efe9] transition-colors">×</button>
                                </span>
                            )}
                            {(priceRange[0] !== globalPriceRange[0] || priceRange[1] !== globalPriceRange[1]) && (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#cba163]/15 font-sans-alt text-[11px] text-[#cba163]">
                                    ₹{priceRange[0]} – ₹{priceRange[1]}
                                    <button onClick={() => setPriceRange(globalPriceRange)} className="hover:text-[#f2efe9] transition-colors">×</button>
                                </span>
                            )}
                            {Array.from(selectedToppings).map((t) => (
                                <span key={t} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#cba163]/15 font-sans-alt text-[11px] text-[#cba163]">
                                    {t}
                                    <button onClick={() => toggleTopping(t)} className="hover:text-[#f2efe9] transition-colors">×</button>
                                </span>
                            ))}
                            <button
                                onClick={clearAllFilters}
                                className="font-sans-alt text-[10px] tracking-[0.1em] text-[#f2efe9]/40 hover:text-[#f2efe9]/80 uppercase ml-2 transition-colors"
                            >
                                Clear all
                            </button>
                        </motion.div>
                    )}

                    {/* Results count */}
                    <div className="mb-6">
                        <p className="font-sans-alt text-xs text-[#f2efe9]/40 tracking-wide">
                            {filteredItems.length} {filteredItems.length === 1 ? 'product' : 'products'} found
                        </p>
                    </div>

                    {/* Products by Category */}
                    {Object.entries(groupedItems).map(([category, categoryItems]) => (
                        <section key={category} className="mb-16">
                            {activeCategory === 'all' && (
                                <motion.div
                                    className="flex items-center gap-4 mb-8"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5 }}
                                    viewport={{ once: true }}
                                >
                                    <h2 className="text-2xl md:text-3xl font-normal italic text-[#f2efe9]">
                                        {categoryLabels[category as CategoryFilter] || category}
                                    </h2>
                                    <div className="flex-1 h-[1px] bg-[#cba163]/30" />
                                </motion.div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
                                {categoryItems.map((item, index) => (
                                    <motion.div
                                        key={item.id}
                                        className="group"
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: index * 0.08 }}
                                        viewport={{ once: true }}
                                    >
                                        <div
                                            className="block cursor-pointer"
                                            onClick={() => {
                                                setNavigating(true);
                                                router.push(`/products/${item.id}`);
                                            }}
                                        >
                                            <div className="overflow-hidden rounded-sm mb-4 relative">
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
                                                <h3 className="text-xl font-normal text-[#f2efe9] group-hover:text-[#cba163] transition-colors">{item.name}</h3>
                                                {item.price && (
                                                    <span className="font-sans-alt text-sm text-[#cba163]">
                                                        ₹{item.price.toLocaleString()}
                                                    </span>
                                                )}
                                            </div>
                                            {item.description && (
                                                <p className="font-sans-alt text-xs font-light text-[#f2efe9] opacity-60 leading-relaxed tracking-wide">
                                                    {getFirstLine(item.description)}
                                                </p>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </section>
                    ))}

                    {/* Empty State */}
                    {filteredItems.length === 0 && (
                        <motion.div
                            className="text-center py-16"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.4 }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-4 text-[#cba163]/30" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                                <circle cx="11" cy="11" r="8" />
                                <path d="m21 21-4.35-4.35" />
                            </svg>
                            <p className="font-sans-alt text-sm text-[#f2efe9] opacity-60 mb-4">
                                No products match your filters.
                            </p>
                            <button
                                onClick={clearAllFilters}
                                className="font-sans-alt text-xs tracking-[0.15em] text-[#cba163] uppercase border-b border-[#cba163] pb-0.5 hover:text-[#f2efe9] transition-colors"
                            >
                                Clear All Filters
                            </button>
                        </motion.div>
                    )}
                </main>
            </div>
        </div>
    );
}
