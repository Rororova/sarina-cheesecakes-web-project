'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/lib/CartContext';
import { MenuItemWithImages } from '@/lib/api';
import RichDescription from '@/components/RichDescription';



interface Props {
    product: MenuItemWithImages;
}

const categoryLabels: Record<string, string> = {
    cheesecake: 'Burnt Basque Cheesecake',
    newyork_cheesecake: 'New York Cheesecake',
    cookies: 'Cookies',
    other_bakery: 'Other Bakery',
};

export default function ProductDetailContent({ product }: Props) {
    const router = useRouter();
    const { addToCart, isInCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [showAddedNotification, setShowAddedNotification] = useState(false);

    // Size selection
    const [selectedSizeId, setSelectedSizeId] = useState<string | null>(
        product.sizes.length > 0 ? product.sizes[0].id : null
    );

    // Topping selection — default to "None" if exists
    const noneTopping = product.toppings.find(t => t.name === 'None');
    const [selectedToppingId, setSelectedToppingId] = useState<string | null>(
        noneTopping ? noneTopping.id : (product.toppings.length > 0 ? product.toppings[0].id : null)
    );

    // Topping image preview
    const [showToppingImage, setShowToppingImage] = useState<string | null>(null);

    const selectedSize = product.sizes.find(s => s.id === selectedSizeId);
    const selectedTopping = product.toppings.find(t => t.id === selectedToppingId);

    // Calculate price
    const basePrice = selectedSize ? selectedSize.price : (product.price || 0);
    const toppingPrice = selectedTopping ? selectedTopping.price : 0;
    const unitPrice = basePrice + toppingPrice;
    const totalPrice = unitPrice * quantity;

    // Combine main image with additional images
    const allImages = product.imageUrl
        ? [product.imageUrl, ...(product.images || [])]
        : product.images || [];

    const handleAddToCart = () => {
        addToCart({
            id: product.id,
            name: product.name,
            price: basePrice,
            imageUrl: product.imageUrl,
            selectedSize: selectedSize?.label,
            selectedTopping: selectedTopping?.name !== 'None' ? selectedTopping?.name : undefined,
            sizePrice: 0, // Price already included in basePrice for sizes
            toppingPrice: toppingPrice,
        }, quantity);
        setShowAddedNotification(true);
        setTimeout(() => setShowAddedNotification(false), 2000);
    };

    const handleBuyNow = () => {
        addToCart({
            id: product.id,
            name: product.name,
            price: basePrice,
            imageUrl: product.imageUrl,
            selectedSize: selectedSize?.label,
            selectedTopping: selectedTopping?.name !== 'None' ? selectedTopping?.name : undefined,
            sizePrice: 0,
            toppingPrice: toppingPrice,
        }, quantity);
        router.push('/checkout');
    };

    return (
        <div className="min-h-screen bg-[#2a0a10]">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-[#2a0a10]/95 backdrop-blur-sm border-b border-[#cba163]/20">
                <div className="max-w-7xl mx-auto px-4 md:px-12 py-4 flex justify-between items-center">
                    <Link href="/products" className="text-[#f2efe9] hover:text-[#cba163] transition-colors flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M19 12H5M12 5l-7 7 7 7" />
                        </svg>
                        <span className="font-sans-alt text-xs tracking-wide hidden sm:inline">Back to Menu</span>
                    </Link>

                    <Link href="/" className="flex flex-col items-center group">
                        <span className="text-xl md:text-2xl font-medium italic tracking-tight text-[#f2efe9] group-hover:text-[#cba163] transition-colors duration-500">Sarina</span>
                        <div className="w-6 md:w-8 h-[1px] bg-[#cba163] my-1 opacity-60" />
                        <span className="hidden md:block font-sans-alt text-[8px] tracking-[0.25em] text-[#cba163] uppercase">Cheesecakes & Bakery</span>
                    </Link>

                    <Link href="/cart" className="relative text-[#f2efe9] hover:text-[#cba163] transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                    </Link>
                </div>
            </header>

            {/* Main Content */}
            <main className="pt-20 pb-16">
                <div className="max-w-7xl mx-auto px-4 md:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 pt-8">
                        {/* Image Gallery */}
                        <div className="space-y-4">
                            <motion.div
                                className="relative aspect-square rounded-sm overflow-hidden"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5 }}
                            >
                                {allImages[currentImageIndex] ? (
                                    <Image
                                        src={allImages[currentImageIndex]}
                                        alt={product.name}
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                ) : (
                                    <div className="w-full h-full bg-[#3d0f17] flex items-center justify-center text-[#cba163]">
                                        No Image
                                    </div>
                                )}
                            </motion.div>

                            {allImages.length > 1 && (
                                <div className="flex gap-2 overflow-x-auto pb-2">
                                    {allImages.map((img, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setCurrentImageIndex(index)}
                                            className={`relative w-20 h-20 flex-shrink-0 rounded-sm overflow-hidden transition-all ${index === currentImageIndex
                                                ? 'ring-2 ring-[#cba163]'
                                                : 'opacity-60 hover:opacity-100'
                                                }`}
                                        >
                                            <Image src={img} alt={`${product.name} ${index + 1}`} fill className="object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Product Info */}
                        <motion.div
                            className="space-y-6"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            {/* Category */}
                            <span className="font-sans-alt text-xs tracking-[0.2em] text-[#cba163] uppercase">
                                {categoryLabels[product.category] || 'Cheesecake'}
                            </span>

                            {/* Title */}
                            <div>
                                <h1 className="text-4xl md:text-5xl font-normal italic text-[#f2efe9] mb-2">
                                    {product.name}
                                </h1>
                                <p className="text-3xl text-[#cba163] font-sans-alt">
                                    ₹{totalPrice.toLocaleString()}
                                    {quantity > 1 && (
                                        <span className="text-sm opacity-60 ml-2">(₹{unitPrice.toLocaleString()} × {quantity})</span>
                                    )}
                                </p>
                            </div>

                            {/* Bestseller Badge */}
                            {product.isBestseller && (
                                <span className="inline-block bg-[#cba163] text-[#2a0a10] font-sans-alt text-xs tracking-widest px-4 py-2 uppercase">
                                    ★ Bestseller
                                </span>
                            )}

                            {/* Description */}
                            {product.description && (
                                <RichDescription
                                    text={product.description}
                                    className="text-lg font-light text-[#f2efe9] opacity-80 leading-relaxed"
                                    iconClassName="w-5 h-5 inline-block align-text-bottom text-[#cba163] mx-0.5"
                                />
                            )}

                            {/* Size Selector */}
                            {product.sizes.length > 0 && (
                                <div className="space-y-3">
                                    <span className="font-sans-alt text-sm text-[#f2efe9] opacity-60">Select Size:</span>
                                    <div className="flex flex-wrap gap-3">
                                        {product.sizes.map((size) => (
                                            <button
                                                key={size.id}
                                                onClick={() => setSelectedSizeId(size.id)}
                                                className={`px-5 py-3 rounded-sm font-sans-alt text-sm tracking-wide transition-all duration-300 border ${selectedSizeId === size.id
                                                    ? 'border-[#cba163] bg-[#cba163] text-[#2a0a10]'
                                                    : 'border-[#cba163]/30 text-[#f2efe9] hover:border-[#cba163] hover:bg-[#cba163]/10'
                                                    }`}
                                            >
                                                {size.label}
                                                <span className="block text-xs mt-0.5 opacity-80">₹{size.price.toLocaleString()}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Topping Selector */}
                            {product.toppings.length > 0 && (
                                <div className="space-y-3">
                                    <span className="font-sans-alt text-sm text-[#f2efe9] opacity-60">Select Topping:</span>
                                    <div className="flex flex-wrap gap-3">
                                        {product.toppings.map((topping) => (
                                            <button
                                                key={topping.id}
                                                onClick={() => {
                                                    setSelectedToppingId(topping.id);
                                                    // Show topping image if it has one
                                                    if (topping.imageUrl && topping.name !== 'None') {
                                                        setShowToppingImage(topping.imageUrl);
                                                    } else {
                                                        setShowToppingImage(null);
                                                    }
                                                }}
                                                className={`relative px-5 py-3 rounded-sm font-sans-alt text-sm tracking-wide transition-all duration-300 border ${selectedToppingId === topping.id
                                                    ? 'border-[#cba163] bg-[#cba163] text-[#2a0a10]'
                                                    : 'border-[#cba163]/30 text-[#f2efe9] hover:border-[#cba163] hover:bg-[#cba163]/10'
                                                    }`}
                                            >
                                                {topping.name}
                                                {topping.price > 0 && (
                                                    <span className="block text-xs mt-0.5 opacity-80">+₹{topping.price.toLocaleString()}</span>
                                                )}
                                                {topping.imageUrl && topping.name !== 'None' && (
                                                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#cba163] rounded-full" />
                                                )}
                                            </button>
                                        ))}
                                    </div>

                                    {/* Topping Image Preview */}
                                    <AnimatePresence>
                                        {showToppingImage && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="relative w-full max-w-[300px] aspect-square rounded-sm overflow-hidden border border-[#cba163]/30 mt-2">
                                                    <Image
                                                        src={showToppingImage}
                                                        alt={selectedTopping?.name || 'Topping'}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#2a0a10]/80 to-transparent p-3">
                                                        <p className="font-sans-alt text-xs text-[#f2efe9]">
                                                            {selectedTopping?.name}
                                                        </p>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            )}

                            {/* Quantity Selector */}
                            <div className="flex items-center gap-4">
                                <span className="font-sans-alt text-sm text-[#f2efe9] opacity-60">Quantity:</span>
                                <div className="flex items-center border border-[#cba163]/30 rounded-sm">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="px-4 py-2 text-[#f2efe9] hover:text-[#cba163] transition-colors"
                                    >
                                        −
                                    </button>
                                    <span className="px-4 py-2 text-[#f2efe9] font-sans-alt min-w-[50px] text-center">
                                        {quantity}
                                    </span>
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="px-4 py-2 text-[#f2efe9] hover:text-[#cba163] transition-colors"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                <button
                                    onClick={handleAddToCart}
                                    className="flex-1 py-4 border border-[#cba163] text-[#cba163] font-sans-alt text-sm tracking-wide uppercase hover:bg-[#cba163] hover:text-[#2a0a10] transition-all duration-300"
                                >
                                    {isInCart(product.id) ? 'Add More to Cart' : 'Add to Cart'}
                                </button>
                                <button
                                    onClick={handleBuyNow}
                                    className="flex-1 py-4 bg-[#cba163] text-[#2a0a10] font-sans-alt text-sm tracking-wide uppercase hover:bg-[#b8924f] transition-all duration-300"
                                >
                                    Buy Now
                                </button>
                            </div>

                            {/* Added Notification */}
                            <AnimatePresence>
                                {showAddedNotification && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="flex items-center gap-2 text-green-400 font-sans-alt text-sm"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M20 6L9 17l-5-5" />
                                        </svg>
                                        Added to cart!
                                    </motion.div>
                                )}
                            </AnimatePresence>

                        </motion.div>
                    </div>
                </div>
            </main>
        </div>
    );
}
