'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Review } from '@/lib/api';

interface ReviewsProps {
    reviews: Review[];
}

function StarRating({ rating }: { rating: number }) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill={star <= rating ? '#cba163' : 'transparent'}
                    stroke={star <= rating ? '#cba163' : '#cba163'}
                    strokeWidth="1.5"
                    className="opacity-80"
                >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
            ))}
        </div>
    );
}

function ReviewCard({ review }: { review: Review }) {
    return (
        <a
            href="https://share.google/NK3TEhtW6kE48AySD"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 snap-start w-[80vw] md:w-[500px] bg-[#3d0f17]/40 border border-[#cba163]/15 rounded-sm p-6 md:p-10 backdrop-blur-sm flex flex-col hover:border-[#cba163]/40 transition-colors duration-300"
        >
            <StarRating rating={review.rating} />
            <p className="font-sans-alt text-base font-light text-[#f2efe9] opacity-80 leading-relaxed mt-5 mb-8 italic break-words">
                &ldquo;{review.reviewText}&rdquo;
            </p>
            <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-[#cba163]/20 flex items-center justify-center">
                    <span className="text-[#cba163] font-sans-alt text-base font-medium">
                        {review.reviewerName.charAt(0).toUpperCase()}
                    </span>
                </div>
                <div>
                    <p className="font-sans-alt text-base text-[#f2efe9]">{review.reviewerName}</p>
                    <p className="font-sans-alt text-[10px] tracking-[0.15em] text-[#cba163] uppercase">Verified Customer</p>
                </div>
            </div>
        </a>
    );
}

export default function Reviews({ reviews }: ReviewsProps) {
    if (!reviews || reviews.length === 0) return null;

    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (!scrollRef.current) return;
        const card = scrollRef.current.querySelector('a');
        const cardWidth = card ? card.offsetWidth + 16 : scrollRef.current.offsetWidth;
        scrollRef.current.scrollBy({ left: direction === 'right' ? cardWidth : -cardWidth, behavior: 'smooth' });
    };

    return (
        <section id="reviews" className="py-24">
            <motion.div
                className="flex flex-col items-center mb-12 px-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
            >
                <h3 className="text-4xl md:text-5xl font-normal italic tracking-tight text-[#f2efe9]">
                    What People Say
                </h3>
                <div className="w-12 h-[1px] bg-[#cba163] mt-4 mb-2" />
                <p className="font-sans-alt text-xs tracking-[0.25em] text-[#cba163] uppercase">
                    Customer Reviews
                </p>
            </motion.div>

            {/* Scroll area with side arrows */}
            <div className="relative px-10 md:px-16">
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-[#2a0a10] border border-[#cba163]/30 text-[#cba163] hover:bg-[#cba163] hover:text-[#2a0a10] transition-colors duration-300"
                    aria-label="Scroll left"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M19 12H5M12 5l-7 7 7 7" />
                    </svg>
                </button>

                <div ref={scrollRef} className="overflow-x-auto scrollbar-hide snap-x snap-mandatory">
                    <div className="flex gap-4 w-max pb-4">
                        {reviews.map((review) => (
                            <ReviewCard key={review.id} review={review} />
                        ))}
                    </div>
                </div>

                <button
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center bg-[#2a0a10] border border-[#cba163]/30 text-[#cba163] hover:bg-[#cba163] hover:text-[#2a0a10] transition-colors duration-300"
                    aria-label="Scroll right"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </section>
    );
}
