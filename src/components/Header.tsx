'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/lib/CartContext';

export default function Header() {
    const { getItemCount } = useCart();
    const itemCount = getItemCount();
    const pathname = usePathname();
    const isHome = pathname === '/';

    return (
        <nav className="fixed w-full z-50 top-0 left-0 py-6 px-6 md:px-12 flex justify-between items-center mix-blend-difference relative">
            <div className="opacity-0 animate-[fadeUp_1s_ease-out_forwards]">
                <Link href="/products" className="text-[#f2efe9] cursor-pointer hover:text-[#cba163] transition-colors duration-500">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                </Link>
            </div>
            {/* Center Logo — hidden on home page */}
            <div className={`absolute left-1/2 -translate-x-1/2 opacity-0 animate-[fadeUp_1s_ease-out_forwards] delay-100 flex flex-col items-center pointer-events-none md:pointer-events-auto ${isHome ? 'hidden' : ''}`}>
                <Link href="/" className="flex flex-col items-center group pointer-events-auto">
                    <span className="text-xl md:text-3xl font-medium italic tracking-tight text-[#f2efe9] group-hover:text-[#cba163] transition-colors duration-500">
                        Sarina
                    </span>
                    <div className="w-6 md:w-8 h-[1px] bg-[#cba163] my-1 opacity-60" />
                    <span className="hidden md:block font-sans-alt text-[8px] tracking-[0.25em] text-[#cba163] uppercase">
                        Cheesecakes & Bakery
                    </span>
                </Link>
            </div>

            <div className="opacity-0 animate-[fadeUp_1s_ease-out_forwards] delay-100 flex items-center gap-6">
                <Link
                    href="/cart"
                    className="relative text-[#f2efe9] hover:text-[#cba163] transition-colors duration-500"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                    {itemCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-[#cba163] text-[#2a0a10] text-[10px] font-sans-alt font-bold w-5 h-5 rounded-full flex items-center justify-center">
                            {itemCount > 99 ? '99+' : itemCount}
                        </span>
                    )}
                </Link>
                <Link
                    href="#order"
                    className="font-sans-alt text-xs tracking-[0.2em] text-[#f2efe9] hover:text-[#cba163] transition-colors duration-500"
                >
                    ORDER
                </Link>
            </div>
        </nav>
    );
}
