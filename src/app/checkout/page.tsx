'use client';

import { useState, useMemo, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/lib/CartContext';

interface FormData {
    name: string;
    phone: string;
    address: string;
    notes: string;
    customMessage: string;
    timeSlot: string;
}

interface DateOption {
    dateStr: string;
    dayName: string;
    monthDay: string;
}

function getUpcomingDatesIST(count: number): DateOption[] {
    const now = new Date();
    const istOffset = 5.5 * 60 * 60 * 1000;
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const istNow = new Date(utc + istOffset);

    const dates: DateOption[] = [];
    for (let i = 1; i <= count; i++) {
        const d = new Date(istNow);
        d.setDate(d.getDate() + i);

        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');

        dates.push({
            dateStr: `${year}-${month}-${day}`,
            dayName: d.toLocaleDateString('en-IN', { weekday: 'short' }),
            monthDay: d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
        });
    }
    return dates;
}

function formatDateForMessage(dateStr: string): string {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

export default function CheckoutPage() {
    const { items, getCartTotal, clearCart } = useCart();
    const dateOptions = useMemo(() => getUpcomingDatesIST(14), []);
    const [selectedDate, setSelectedDate] = useState(dateOptions[0]?.dateStr || '');
    const dateScrollRef = useRef<HTMLDivElement>(null);
    const [showSummary, setShowSummary] = useState(false);
    const [isEggless, setIsEggless] = useState(false);
    const [checkAvailabilityToday, setCheckAvailabilityToday] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState<FormData>({
        name: '',
        phone: '',
        address: '',
        notes: '',
        customMessage: '',
        timeSlot: '',
    });

    const total = getCartTotal();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const scrollDates = (direction: 'left' | 'right') => {
        if (dateScrollRef.current) {
            const scrollAmount = 200;
            dateScrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth',
            });
        }
    };

    const generateWhatsAppMessage = (orderId: string) => {
        const itemsList = items.map(item => {
            let line = `*Cake:* ${item.name} (x${item.quantity})`;
            if (item.selectedSize) line += `\n*Weight:* ${item.selectedSize}`;
            if (item.selectedTopping) line += `\n*Topping:* ${item.selectedTopping}`;
            return line;
        }).join('\n\n');

        let message = `Hi Team sarina\n\nI'd like to place an order:\n\n`;
        message += `*Order ID:* ${orderId}\n`;
        message += `*Name:* ${formData.name}\n`;
        message += `*Phone:* ${formData.phone}\n`;
        message += `*Delivery Date:* ${checkAvailabilityToday ? 'Today (Checking availability)' : formatDateForMessage(selectedDate)}\n`;
        message += `*Preferred Delivery Time:* ${formData.timeSlot || 'Anytime'}\n`;
        message += `*Address:* ${formData.address}\n\n`;
        
        message += `*Order Details:*\n${itemsList}\n`;
        if (isEggless) {
            message += `*Eggless:* Yes\n`;
        }
        
        message += `*Custom Message on Cake:* ${formData.customMessage || 'None'}\n`;
        if (formData.notes) {
            message += `*Note:* ${formData.notes}\n`;
        }
        
        message += `*Total Amount:* ₹${total.toLocaleString()}\n\n`;
        message += `Please confirm availability and share payment details`;

        return encodeURIComponent(message);
    };

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.address || (!checkAvailabilityToday && !selectedDate)) {
            return;
        }

        if (items.length === 0) {
            return;
        }

        setIsSubmitting(true);

        const now = new Date();
        const dd = String(now.getDate()).padStart(2, '0');
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dateStr = `${dd}${mm}`;

        // Client-side sequential counter stored in localStorage — no DB call needed
        const storageKey = `sc-order-seq-${dateStr}`;
        const currentSeq = parseInt(localStorage.getItem(storageKey) || '0', 10) + 1;
        localStorage.setItem(storageKey, String(currentSeq));
        const seqStr = String(currentSeq).padStart(2, '0');

        try {
            const orderId = `SC-${dateStr}-${seqStr}`;
            const whatsappUrl = `https://wa.me/919145862308?text=${generateWhatsAppMessage(orderId)}`;

            clearCart();
            window.location.href = whatsappUrl;
        } catch (err) {
            console.error(err);
            setIsSubmitting(false);
        }
    };

    // Empty Cart State
    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-[#2a0a10] flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                >
                    <h1 className="text-2xl font-normal italic text-[#f2efe9] mb-4">Your cart is empty</h1>
                    <p className="font-sans-alt text-sm text-[#f2efe9] opacity-60 mb-8">
                        Add some items before checking out.
                    </p>
                    <Link
                        href="/products"
                        className="inline-block px-8 py-3 bg-[#cba163] text-[#2a0a10] font-sans-alt text-sm tracking-wide uppercase hover:bg-[#b8924f] transition-colors"
                    >
                        Browse Menu
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#2a0a10] pb-24 lg:pb-0">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-[#2a0a10]/95 backdrop-blur-sm border-b border-[#cba163]/20">
                <div className="max-w-7xl mx-auto px-4 md:px-12 py-3 md:py-4 flex justify-between items-center">
                    <Link href="/cart" className="text-[#f2efe9] hover:text-[#cba163] transition-colors flex items-center gap-1.5 md:gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M19 12H5M12 5l-7 7 7 7" />
                        </svg>
                        <span className="font-sans-alt text-xs tracking-wide hidden sm:inline">Back to Cart</span>
                    </Link>

                    <Link href="/" className="flex flex-col items-center group">
                        <span className="text-xl md:text-2xl font-medium italic tracking-tight text-[#f2efe9] group-hover:text-[#cba163] transition-colors duration-500">Sarina</span>
                        <div className="w-6 md:w-8 h-[1px] bg-[#cba163] my-1 opacity-60" />
                        <span className="hidden md:block font-sans-alt text-[8px] tracking-[0.25em] text-[#cba163] uppercase">Cheesecakes & Bakery</span>
                    </Link>

                    <div className="w-8 sm:w-24" />
                </div>
            </header>

            {/* Main Content */}
            <main className="pt-16 md:pt-24 pb-4 px-4 md:px-12 max-w-5xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">

                    {/* Mobile Order Summary — Collapsible */}
                    <div className="lg:hidden order-1">
                        <button
                            onClick={() => setShowSummary(!showSummary)}
                            className="w-full flex items-center justify-between p-4 bg-[#3d0f17]/30 border border-[#cba163]/20 rounded-sm"
                        >
                            <div className="flex items-center gap-3">
                                <span className="font-sans-alt text-sm text-[#f2efe9]">
                                    Order Summary ({items.length} {items.length === 1 ? 'item' : 'items'})
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-lg text-[#cba163] font-sans-alt font-semibold">₹{total.toLocaleString()}</span>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    className={`text-[#cba163] transition-transform duration-200 ${showSummary ? 'rotate-180' : ''}`}
                                >
                                    <path d="M6 9l6 6 6-6" />
                                </svg>
                            </div>
                        </button>

                        <AnimatePresence>
                            {showSummary && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden"
                                >
                                    <div className="p-4 border border-t-0 border-[#cba163]/20 rounded-b-sm bg-[#3d0f17]/20">
                                        <div className="space-y-3 max-h-48 overflow-y-auto mb-4">
                                            {items.map((item, index) => (
                                                <div key={`mobile-${item.id}|${item.selectedSize || ''}|${item.selectedTopping || ''}|${index}`} className="flex gap-2.5">
                                                    <div className="relative w-12 h-12 flex-shrink-0 rounded-sm overflow-hidden">
                                                        {item.imageUrl ? (
                                                            <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                                                        ) : (
                                                            <div className="w-full h-full bg-[#3d0f17]" />
                                                        )}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-xs text-[#f2efe9] truncate">{item.name}</p>
                                                        <p className="font-sans-alt text-[10px] text-[#f2efe9] opacity-60">
                                                            Qty: {item.quantity}
                                                            {item.selectedSize && ` · ${item.selectedSize}`}
                                                            {item.selectedTopping && ` · ${item.selectedTopping}`}
                                                        </p>
                                                    </div>
                                                    <p className="font-sans-alt text-xs text-[#cba163] flex-shrink-0">
                                                        ₹{((item.price + (item.sizePrice || 0) + (item.toppingPrice || 0)) * item.quantity).toLocaleString()}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="border-t border-[#cba163]/20 pt-3 space-y-2">
                                            <div className="flex justify-between font-sans-alt text-xs">
                                                <span className="text-[#f2efe9] opacity-60">Subtotal</span>
                                                <span className="text-[#f2efe9]">₹{getCartTotal().toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between font-sans-alt text-xs">
                                                <span className="text-[#f2efe9] opacity-60">Delivery</span>
                                                <span className="text-[#f2efe9]">Depends upon location</span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Customer Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="order-2 lg:order-1"
                    >
                        <h2 className="text-lg md:text-xl font-normal italic text-[#f2efe9] mb-4 md:mb-6">Delivery Details</h2>

                        <form onSubmit={handlePlaceOrder} className="space-y-4 md:space-y-5">
                            <div>
                                <label className="block font-sans-alt text-xs text-[#f2efe9] opacity-60 mb-1.5 md:mb-2">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-[#3d0f17]/50 border border-[#cba163]/30 rounded-sm text-[#f2efe9] font-sans-alt text-sm focus:border-[#cba163] focus:outline-none transition-colors"
                                    placeholder="Enter your name"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block font-sans-alt text-xs text-[#f2efe9] opacity-60 mb-1.5 md:mb-2">
                                    Phone Number
                                    <span className="ml-1 md:ml-2 text-[#cba163] italic text-[10px] md:text-xs">(Write if ordering for someone else)</span>
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-[#3d0f17]/50 border border-[#cba163]/30 rounded-sm text-[#f2efe9] font-sans-alt text-sm focus:border-[#cba163] focus:outline-none transition-colors"
                                    placeholder="+91 98765 43210"
                                />
                            </div>

                            <div>
                                <label className="block font-sans-alt text-xs text-[#f2efe9] opacity-60 mb-1.5 md:mb-2">
                                    Delivery address or the nearest landmark * <span className="text-[#cba163] text-[10px] md:text-xs">(Jaipur City and nearby areas only)</span>
                                </label>
                                <textarea
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    rows={2}
                                    className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-[#3d0f17]/50 border border-[#cba163]/30 rounded-sm text-[#f2efe9] font-sans-alt text-sm focus:border-[#cba163] focus:outline-none transition-colors resize-none"
                                    placeholder="Enter your full delivery address"
                                    required
                                />
                            </div>

                            {/* Delivery Date Picker — Horizontal Scroll Cards */}
                            <div>
                                <label className="block font-sans-alt text-sm font-medium text-[#f2efe9] mb-0.5">
                                    Select delivery date
                                </label>
                                <p className="font-sans-alt text-[10px] md:text-xs text-[#f2efe9] opacity-50 mb-2 md:mb-3">
                                    We currently take pre-orders only with limited pre-made inventory, check in the box below to check if it is available
                                </p>

                                {/* Check availability today */}
                                <div className="flex items-center gap-3 mb-3 px-3 py-2.5 bg-[#3d0f17]/30 border border-[#cba163]/20 rounded-sm">
                                    <button
                                        type="button"
                                        onClick={() => setCheckAvailabilityToday(!checkAvailabilityToday)}
                                        className={`w-5 h-5 rounded flex-shrink-0 border-2 flex items-center justify-center transition-all duration-200 ${checkAvailabilityToday ? 'bg-[#cba163] border-[#cba163]' : 'border-[#cba163]/40 hover:border-[#cba163]/70'}`}
                                    >
                                        {checkAvailabilityToday && (
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2a0a10" strokeWidth="3.5">
                                                <path d="M20 6L9 17l-5-5" />
                                            </svg>
                                        )}
                                    </button>
                                    <label onClick={() => setCheckAvailabilityToday(!checkAvailabilityToday)} className="cursor-pointer select-none font-sans-alt text-sm text-[#f2efe9]">
                                        Check if you wanna check availability today
                                    </label>
                                </div>
                                {!checkAvailabilityToday && <div className="relative">
                                    {/* Left scroll arrow — hidden on mobile (touch scroll) */}
                                    <button
                                        type="button"
                                        onClick={() => scrollDates('left')}
                                        className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 z-10 w-8 h-8 bg-[#2a0a10] border border-[#cba163]/30 rounded-full items-center justify-center text-[#f2efe9] hover:border-[#cba163] hover:text-[#cba163] transition-colors shadow-lg"
                                        aria-label="Scroll left"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M15 18l-6-6 6-6" />
                                        </svg>
                                    </button>

                                    {/* Date cards container */}
                                    <div
                                        ref={dateScrollRef}
                                        className="flex gap-2 overflow-x-auto pb-1 md:px-6 py-1 scroll-smooth snap-x snap-mandatory"
                                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
                                    >
                                        {dateOptions.map((dateOpt) => (
                                            <button
                                                key={dateOpt.dateStr}
                                                type="button"
                                                onClick={() => setSelectedDate(dateOpt.dateStr)}
                                                className={`flex-shrink-0 w-[76px] md:w-[90px] py-2.5 md:py-3 px-1.5 md:px-2 rounded-lg font-sans-alt text-center transition-all duration-200 border snap-start ${
                                                    selectedDate === dateOpt.dateStr
                                                        ? 'bg-[#cba163] text-[#2a0a10] border-[#cba163] shadow-lg shadow-[#cba163]/20'
                                                        : 'bg-[#3d0f17]/50 text-[#f2efe9] border-[#cba163]/20 hover:border-[#cba163]/50 hover:bg-[#3d0f17]'
                                                }`}
                                            >
                                                <span className={`block text-xs md:text-sm font-semibold ${
                                                    selectedDate === dateOpt.dateStr ? 'text-[#2a0a10]' : 'text-[#f2efe9]'
                                                }`}>
                                                    {dateOpt.dayName}
                                                </span>
                                                <span className={`block text-[10px] md:text-xs mt-0.5 ${
                                                    selectedDate === dateOpt.dateStr ? 'text-[#2a0a10]/80' : 'text-[#f2efe9] opacity-60'
                                                }`}>
                                                    {dateOpt.monthDay}
                                                </span>
                                            </button>
                                        ))}
                                    </div>

                                    {/* Right scroll arrow — hidden on mobile (touch scroll) */}
                                    <button
                                        type="button"
                                        onClick={() => scrollDates('right')}
                                        className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 z-10 w-8 h-8 bg-[#2a0a10] border border-[#cba163]/30 rounded-full items-center justify-center text-[#f2efe9] hover:border-[#cba163] hover:text-[#cba163] transition-colors shadow-lg"
                                        aria-label="Scroll right"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M9 18l6-6-6-6" />
                                        </svg>
                                    </button>
                                </div>}
                            </div>

                            <div>
                                <label className="block font-sans-alt text-xs text-[#f2efe9] opacity-60 mb-1.5 md:mb-2">
                                    Preferred Delivery Time *
                                </label>
                                <input
                                    type="text"
                                    name="timeSlot"
                                    value={formData.timeSlot}
                                    onChange={handleInputChange}
                                    className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-[#3d0f17]/50 border border-[#cba163]/30 rounded-sm text-[#f2efe9] font-sans-alt text-sm focus:border-[#cba163] focus:outline-none transition-colors"
                                    placeholder="e.g. 4 PM - 6 PM"
                                    required
                                />
                            </div>

                            {/* Eggless Option */}
                            <div className="flex items-center gap-3 py-3 px-3 md:px-4 bg-[#3d0f17]/30 border border-[#cba163]/20 rounded-sm">
                                <button
                                    type="button"
                                    onClick={() => setIsEggless(!isEggless)}
                                    className={`w-5 h-5 rounded flex-shrink-0 border-2 flex items-center justify-center transition-all duration-200 ${
                                        isEggless
                                            ? 'bg-[#cba163] border-[#cba163]'
                                            : 'border-[#cba163]/40 hover:border-[#cba163]/70'
                                    }`}
                                    aria-label="Toggle eggless"
                                    id="eggless-checkbox"
                                >
                                    {isEggless && (
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2a0a10" strokeWidth="3.5">
                                            <path d="M20 6L9 17l-5-5" />
                                        </svg>
                                    )}
                                </button>
                                <label
                                    onClick={() => setIsEggless(!isEggless)}
                                    className="cursor-pointer flex items-center gap-2 select-none"
                                >
                                    <span className="font-sans-alt text-sm text-[#f2efe9]">Make it Eggless</span>
                                    <span className="font-sans-alt text-[10px] md:text-xs text-[#cba163] opacity-80 italic">(applies to all items)</span>
                                </label>
                            </div>

                            <div>
                                <label className="block font-sans-alt text-xs text-[#f2efe9] opacity-60 mb-1.5 md:mb-2">
                                    Custom Message on Cake (optional)
                                </label>
                                <input
                                    type="text"
                                    name="customMessage"
                                    value={formData.customMessage}
                                    onChange={handleInputChange}
                                    className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-[#3d0f17]/50 border border-[#cba163]/30 rounded-sm text-[#f2efe9] font-sans-alt text-sm focus:border-[#cba163] focus:outline-none transition-colors"
                                    placeholder="Happy Birthday!"
                                />
                            </div>

                            <div>
                                <label className="block font-sans-alt text-xs text-[#f2efe9] opacity-60 mb-1.5 md:mb-2">
                                    Order Notes (optional)
                                </label>
                                <textarea
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleInputChange}
                                    rows={2}
                                    className="w-full px-3 md:px-4 py-2.5 md:py-3 bg-[#3d0f17]/50 border border-[#cba163]/30 rounded-sm text-[#f2efe9] font-sans-alt text-sm focus:border-[#cba163] focus:outline-none transition-colors resize-none"
                                    placeholder="Any special instructions?"
                                />
                            </div>

                            {/* Desktop submit button */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`hidden lg:block w-full py-4 text-[#2a0a10] font-sans-alt text-sm tracking-wide uppercase font-semibold transition-all duration-300 ${
                                    isSubmitting ? 'bg-[#b8924f] opacity-70 cursor-not-allowed' : 'bg-[#cba163] hover:bg-[#b8924f]'
                                }`}
                            >
                                {isSubmitting ? 'Processing...' : 'Order Now'}
                            </button>
                        </form>
                    </motion.div>

                    {/* Desktop Order Summary */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="hidden lg:block order-2"
                    >
                        <div className="sticky top-24 p-6 border border-[#cba163]/20 rounded-sm bg-[#3d0f17]/30">
                            <h2 className="text-xl font-normal italic text-[#f2efe9] mb-6">Order Summary</h2>

                            <div className="space-y-4 max-h-64 overflow-y-auto mb-6">
                                {items.map((item, index) => (
                                    <div key={`desktop-${item.id}|${item.selectedSize || ''}|${item.selectedTopping || ''}|${index}`} className="flex gap-3">
                                        <div className="relative w-16 h-16 flex-shrink-0 rounded-sm overflow-hidden">
                                            {item.imageUrl ? (
                                                <Image
                                                    src={item.imageUrl}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-[#3d0f17]" />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm text-[#f2efe9] truncate">{item.name}</p>
                                            <p className="font-sans-alt text-xs text-[#f2efe9] opacity-60">
                                                Qty: {item.quantity}
                                                {item.selectedSize && ` · ${item.selectedSize}`}
                                                {item.selectedTopping && ` · ${item.selectedTopping}`}
                                            </p>
                                        </div>
                                        <p className="font-sans-alt text-sm text-[#cba163]">
                                            ₹{((item.price + (item.sizePrice || 0) + (item.toppingPrice || 0)) * item.quantity).toLocaleString()}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-[#cba163]/20 pt-4 space-y-3">
                                <div className="flex justify-between font-sans-alt text-sm">
                                    <span className="text-[#f2efe9] opacity-60">Subtotal</span>
                                    <span className="text-[#f2efe9]">₹{getCartTotal().toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between font-sans-alt text-sm">
                                    <span className="text-[#f2efe9] opacity-60">Delivery</span>
                                    <span className="text-[#f2efe9]">
                                        Depends upon location
                                    </span>
                                </div>
                                <div className="flex justify-between pt-3 border-t border-[#cba163]/20">
                                    <span className="text-xl font-normal text-[#f2efe9]">Total</span>
                                    <span className="text-xl text-[#cba163] font-sans-alt">₹{total.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </main>

            {/* Mobile Sticky Bottom Bar */}
            <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-[#2a0a10] border-t border-[#cba163]/20 px-4 py-3 safe-area-bottom">
                <div className="flex items-center gap-3">
                    <div className="flex-1">
                        <p className="font-sans-alt text-[10px] text-[#f2efe9] opacity-50 uppercase tracking-wider">Total</p>
                        <p className="text-lg text-[#cba163] font-sans-alt font-semibold">₹{total.toLocaleString()}</p>
                    </div>
                    <button
                        onClick={handlePlaceOrder}
                        disabled={isSubmitting}
                        className={`flex-1 py-3.5 text-[#2a0a10] font-sans-alt text-sm tracking-wide uppercase font-semibold transition-all duration-300 rounded-sm ${
                            isSubmitting ? 'bg-[#b8924f] opacity-70 cursor-not-allowed' : 'bg-[#cba163] hover:bg-[#b8924f]'
                        }`}
                    >
                        {isSubmitting ? 'Processing...' : 'Order Now'}
                    </button>
                </div>
            </div>
        </div>
    );
}
