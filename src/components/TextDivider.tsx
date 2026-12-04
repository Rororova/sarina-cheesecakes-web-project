'use client';

export default function TextDivider() {
    return (
        <div className="py-12 overflow-hidden whitespace-nowrap opacity-20 select-none">
            <div className="inline-block animate-scroll">
                <span className="text-6xl md:text-8xl font-thin italic px-4">Indulgence</span>
                <span className="text-6xl md:text-8xl font-thin italic px-4">Elegance</span>
                <span className="text-6xl md:text-8xl font-thin italic px-4">Taste</span>
                <span className="text-6xl md:text-8xl font-thin italic px-4">Artisan</span>
                <span className="text-6xl md:text-8xl font-thin italic px-4">Indulgence</span>
                <span className="text-6xl md:text-8xl font-thin italic px-4">Elegance</span>
            </div>
        </div>
    );
}
