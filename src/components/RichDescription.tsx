'use client';

import React from 'react';
import {
    TruckIcon,
    ArchiveBoxIcon,
    ClockIcon,
    CakeIcon,
    GiftIcon,
    StarIcon,
    FireIcon,
    HeartIcon,
    SparklesIcon,
    CheckBadgeIcon,
    ShoppingBagIcon,
    SunIcon,
    BoltIcon,
    HandThumbUpIcon,
    ShieldCheckIcon,
    CubeIcon,
    ScaleIcon,
    BeakerIcon,
    EyeDropperIcon,
    SwatchIcon,
    TagIcon,
    NoSymbolIcon,
} from '@heroicons/react/24/outline';

const ICON_MAP: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
    'truck': TruckIcon,
    'box': ArchiveBoxIcon,
    'clock': ClockIcon,
    'cake': CakeIcon,
    'bag': ShoppingBagIcon,
    'gift': GiftIcon,
    'star': StarIcon,
    'fire': FireIcon,
    'heart': HeartIcon,
    'sparkles': SparklesIcon,
    'check-badge': CheckBadgeIcon,
    'sun': SunIcon,
    'bolt': BoltIcon,
    'thumb-up': HandThumbUpIcon,
    'shield': ShieldCheckIcon,
    'cube': CubeIcon,
    'scale': ScaleIcon,
    'beaker': BeakerIcon,
    'dropper': EyeDropperIcon,
    'swatch': SwatchIcon,
    'tag': TagIcon,
    'no-symbol': NoSymbolIcon,
};

const ICON_REGEX = /:icon-([a-z-]+):/g;

interface RichDescriptionProps {
    text: string;
    className?: string;
    iconClassName?: string;
}

/** Parse a single line into an array of text/icon React nodes */
function parseLine(line: string, iconClassName: string): React.ReactNode[] {
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    const regex = new RegExp(ICON_REGEX.source, ICON_REGEX.flags);
    let match: RegExpExecArray | null;

    while ((match = regex.exec(line)) !== null) {
        if (match.index > lastIndex) {
            parts.push(line.slice(lastIndex, match.index));
        }
        const IconComponent = ICON_MAP[match[1]];
        if (IconComponent) {
            parts.push(
                <IconComponent
                    key={`icon-${match.index}`}
                    className={iconClassName}
                    aria-label={match[1].replace(/-/g, ' ')}
                />
            );
        } else {
            parts.push(match[0]);
        }
        lastIndex = match.index + match[0].length;
    }

    if (lastIndex < line.length) {
        parts.push(line.slice(lastIndex));
    }

    return parts;
}

export default function RichDescription({
    text,
    className = '',
    iconClassName = 'w-4 h-4 flex-shrink-0 text-[#cba163]',
}: RichDescriptionProps) {
    const lines = text.split('\n');

    const elements = lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return null;

        const parsed = parseLine(trimmed, iconClassName);
        const hasIcon = trimmed.startsWith(':icon-');

        return (
            <span key={i} className="flex items-center gap-2 min-h-[1.5rem]">
                {!hasIcon && (
                    <span className="w-1 h-1 rounded-full bg-[#cba163] opacity-60 flex-shrink-0" />
                )}
                <span className="flex-1 flex items-center gap-2 flex-wrap">{parsed}</span>
            </span>
        );
    }).filter(Boolean);

    return (
        <div className={`flex flex-col ${className}`}>
            {elements.map((el, i) => (
                <React.Fragment key={i}>
                    {el}
                    {i < elements.length - 1 && (
                        <div className="w-full h-[1px] bg-[#cba163] opacity-10 my-2" />
                    )}
                </React.Fragment>
            ))}
        </div>
    );
}
