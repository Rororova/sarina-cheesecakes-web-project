'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { GalleryImage } from '@/lib/api';

interface GalleryProps {
    images?: GalleryImage[];
}

// Default gallery images if API fails
const defaultImages = [
    { id: '1', imageUrl: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1965&auto=format&fit=crop', caption: null, orderIndex: 0 },
    { id: '2', imageUrl: 'https://images.unsplash.com/photo-1623871239556-3c05c742969b?q=80&w=1974&auto=format&fit=crop', caption: null, orderIndex: 1 },
    { id: '3', imageUrl: 'https://images.unsplash.com/photo-1547820698-c13f68d6091f?q=80&w=1974&auto=format&fit=crop', caption: null, orderIndex: 2 },
    { id: '4', imageUrl: 'https://images.unsplash.com/photo-1557925923-cd4648e211a0?q=80&w=1966&auto=format&fit=crop', caption: null, orderIndex: 3 },
];

export default function Gallery({ images = defaultImages }: GalleryProps) {
    const displayImages = images.length > 0 ? images : defaultImages;

    return (
        <section className="py-24 px-4 md:px-0">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
                {displayImages.map((image, index) => (
                    <motion.div
                        key={image.id}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className={index % 2 === 1 ? 'mt-8 md:mt-12' : ''}
                    >
                        <Image
                            src={image.imageUrl}
                            alt={image.caption || 'Gallery image'}
                            width={500}
                            height={667}
                            className="w-full aspect-[3/4] object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
                        />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
