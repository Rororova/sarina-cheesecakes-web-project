'use client';

import { useEffect } from 'react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-screen bg-[#2a0a10] flex items-center justify-center p-4">
            <div className="bg-white/5 border border-[#cba163]/20 p-8 rounded-lg max-w-md w-full text-center">
                <h2 className="text-2xl font-serif italic text-[#f2efe9] mb-4">
                    Product Error
                </h2>
                <p className="text-[#f2efe9]/70 mb-6">
                    {error.message || "We couldn't load this product. Please try again."}
                </p>
                <div className="flex gap-4 justify-center">
                    <button
                        onClick={() => window.history.back()}
                        className="px-6 py-2 border border-[#cba163] text-[#cba163] rounded-sm hover:bg-[#cba163]/10 transition-colors"
                    >
                        Go Back
                    </button>
                    <button
                        onClick={() => reset()}
                        className="px-6 py-2 bg-[#cba163] text-[#2a0a10] rounded-sm hover:bg-[#b8924f] transition-colors"
                    >
                        Try again
                    </button>
                </div>
            </div>
        </div>
    );
}
