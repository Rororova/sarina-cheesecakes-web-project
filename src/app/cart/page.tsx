'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/lib/CartContext';

export default function CartPage() {
    const { items, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
    const handleClearCart = () => {
        if (confirm('Are you sure you want to clear your cart?')) {
            clearCart();
        }
    };

    const total = getCartTotal();

    return (
        <div className="min-h-screen bg-[#2a0a10]">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-[#2a0a10]/95 backdrop-blur-sm border-b border-[#cba163]/20">
                <div className="max-w-7xl mx-auto px-4 md:px-12 py-4 flex justify-between items-center">
                    <Link href="/products" className="text-[#f2efe9] hover:text-[#cba163] transition-colors flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M19 12H5M12 5l-7 7 7 7" />
                        </svg>
                        <span className="font-sans-alt text-xs tracking-wide">Continue Shopping</span>
                    </Link>

                    <Link href="/" className="flex flex-col items-center group">
                        <span className="text-xl md:text-2xl font-medium italic tracking-tight text-[#f2efe9] group-hover:text-[#cba163] transition-colors duration-500">Sarina</span>
                        <div className="w-6 md:w-8 h-[1px] bg-[#cba163] my-1 opacity-60" />
                        <span className="hidden md:block font-sans-alt text-[8px] tracking-[0.25em] text-[#cba163] uppercase">Cheesecakes & Bakery</span>
                    </Link>

                    <div className="w-24" />
                </div>
            </header>

            {/* Main Content */}
            <main className="pt-24 pb-16 px-4 md:px-12 max-w-5xl mx-auto">
                {items.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center py-20"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mx-auto text-[#cba163] opacity-50 mb-6">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                        <h2 className="text-2xl font-normal italic text-[#f2efe9] mb-4">Your cart is empty</h2>
                        <p className="font-sans-alt text-sm text-[#f2efe9] opacity-60 mb-8">
                            Looks like you haven't added any items yet.
                        </p>
                        <Link
                            href="/products"
                            className="inline-block px-8 py-3 bg-[#cba163] text-[#2a0a10] font-sans-alt text-sm tracking-wide uppercase hover:bg-[#b8924f] transition-colors"
                        >
                            Browse Menu
                        </Link>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-4">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-normal text-[#f2efe9]">
                                    {items.length} {items.length === 1 ? 'Item' : 'Items'}
                                </h2>
                                <button
                                    onClick={handleClearCart}
                                    className="font-sans-alt text-xs text-[#f2efe9] opacity-60 hover:opacity-100 hover:text-red-400 transition-colors"
                                >
                                    Clear Cart
                                </button>
                            </div>

                            <AnimatePresence>
                                {items.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: -100 }}
                                        className="flex gap-4 p-4 border border-[#cba163]/20 rounded-sm bg-[#3d0f17]/30"
                                    >
                                        {/* Image */}
                                        <Link href={`/products/${item.id}`} className="relative w-24 h-24 flex-shrink-0 rounded-sm overflow-hidden">
                                            {item.imageUrl ? (
                                                <Image
                                                    src={item.imageUrl}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-[#3d0f17] flex items-center justify-center text-[#cba163] text-xs">
                                                    No Image
                                                </div>
                                            )}
                                        </Link>

                                        {/* Details */}
                                        <div className="flex-1 min-w-0">
                                            <Link href={`/products/${item.id}`}>
                                                <h3 className="text-lg font-normal text-[#f2efe9] hover:text-[#cba163] transition-colors truncate">
                                                    {item.name}
                                                </h3>
                                            </Link>
                                            <p className="font-sans-alt text-sm text-[#cba163] mt-1">
                                                ₹{item.price.toLocaleString()}
                                            </p>

                                            {/* Quantity Controls */}
                                            <div className="flex items-center gap-3 mt-3">
                                                <div className="flex items-center border border-[#cba163]/30 rounded-sm">
                                                    <button
                                                        onClick={() => updateQuantity(`${item.id}|${item.selectedSize || ''}|${item.selectedTopping || ''}`, item.quantity - 1)}
                                                        className="px-3 py-1 text-[#f2efe9] hover:text-[#cba163] transition-colors text-sm"
                                                    >
                                                        −
                                                    </button>
                                                    <span className="px-3 py-1 text-[#f2efe9] font-sans-alt text-sm min-w-[40px] text-center">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() => updateQuantity(`${item.id}|${item.selectedSize || ''}|${item.selectedTopping || ''}`, item.quantity + 1)}
                                                        className="px-3 py-1 text-[#f2efe9] hover:text-[#cba163] transition-colors text-sm"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(`${item.id}|${item.selectedSize || ''}|${item.selectedTopping || ''}`)}
                                                    className="text-[#f2efe9] opacity-60 hover:opacity-100 hover:text-red-400 transition-colors"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                        <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6h14z" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>

                                        {/* Subtotal */}
                                        <div className="text-right">
                                            <p className="font-sans-alt text-lg text-[#f2efe9]">
                                                ₹{(item.price * item.quantity).toLocaleString()}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-24 p-6 border border-[#cba163]/20 rounded-sm bg-[#3d0f17]/30">
                                <h3 className="text-xl font-normal italic text-[#f2efe9] mb-6">Order Summary</h3>

                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between font-sans-alt text-sm">
                                        <span className="text-[#f2efe9] opacity-60">Subtotal</span>
                                        <span className="text-[#f2efe9]">₹{getCartTotal().toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between font-sans-alt text-sm">
                                        <span className="text-[#f2efe9] opacity-60">Delivery</span>
                                        <span className="text-[#f2efe9]">
                                            Directly payable to driver
                                        </span>
                                    </div>
                                </div>

                                <div className="border-t border-[#cba163]/20 pt-4 mb-6">
                                    <div className="flex justify-between">
                                        <span className="text-xl font-normal text-[#f2efe9]">Total</span>
                                        <span className="text-xl text-[#cba163] font-sans-alt">₹{total.toLocaleString()}</span>
                                    </div>
                                </div>

                                <Link
                                    href="/checkout"
                                    className="block w-full py-4 bg-[#cba163] text-[#2a0a10] text-center font-sans-alt text-sm tracking-wide uppercase hover:bg-[#b8924f] transition-colors"
                                >
                                    Proceed to Checkout
                                </Link>

                                <Link
                                    href="/products"
                                    className="block w-full py-3 mt-3 border border-[#cba163]/30 text-[#cba163] text-center font-sans-alt text-xs tracking-wide hover:border-[#cba163] transition-colors"
                                >
                                    Continue Shopping
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
