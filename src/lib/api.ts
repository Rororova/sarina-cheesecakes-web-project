import { unstable_cache } from 'next/cache';
import { createClient } from '@supabase/supabase-js';
import { rewriteImageUrl } from '@/lib/image-url';

function getSupabase() {
    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
}

export interface MenuItem {
    id: string;
    name: string;
    description: string | null;
    price: number | null;
    imageUrl: string | null;
    category: 'cheesecake' | 'cookies' | 'other_bakery' | 'newyork_cheesecake';
    isBestseller: boolean;
    orderIndex: number;
    isActive: boolean;
}

export interface ProductSize {
    id: string;
    label: string;
    price: number;
    orderIndex: number;
}

export interface ProductTopping {
    id: string;
    name: string;
    price: number;
    imageUrl: string | null;
    orderIndex: number;
}

export interface MenuItemWithImages extends MenuItem {
    images: string[];
    sizes: ProductSize[];
    toppings: ProductTopping[];
}

export interface GalleryImage {
    id: string;
    imageUrl: string;
    caption: string | null;
    orderIndex: number;
}

export interface Reel {
    id: string;
    videoUrl: string;
    thumbnailUrl: string | null;
    instagramLink: string | null;
    orderIndex: number;
    isActive: boolean;
}

export interface Review {
    id: string;
    reviewerName: string;
    reviewText: string;
    rating: number;
    isActive: boolean;
    orderIndex: number;
}

export interface SiteContent {
    hero?: {
        title: string;
        subtitle: string;
        location: string;
    };
    about?: {
        quote: string;
        established: string;
        establishedLabel?: string;
    };
    contact?: {
        phone: string;
        email: string;
        address: string;
    };
    cta?: {
        title: string;
        subtitle: string;
        buttonText: string;
    };
}

// Helper to map DB row to Frontend type
function mapMenuItem(row: any): MenuItem {
    return {
        id: row.id,
        name: row.name,
        description: row.description,
        price: row.price,
        imageUrl: rewriteImageUrl(row.image_url),
        category: row.category,
        isBestseller: row.is_bestseller,
        orderIndex: row.order_index,
        isActive: row.is_active,
    };
}

// Fetch menu items
export const getMenuItems = unstable_cache(
    async (): Promise<MenuItem[]> => {
        try {
            const supabase = getSupabase();
            const { data, error } = await supabase
                .from('menu_items')
                .select('id, name, description, price, image_url, category, is_bestseller, order_index, is_active')
                .eq('is_active', true)
                .order('order_index', { ascending: true });

            if (error) throw error;
            return (data || []).map(mapMenuItem);
        } catch (error) {
            console.error('Error fetching menu:', error);
            return [];
        }
    },
    ['menu-items'],
    { revalidate: 60 }
);

// Fetch all menu items with sizes and toppings (batch)
export const getMenuItemsWithDetails = unstable_cache(
    async (): Promise<MenuItemWithImages[]> => {
        try {
            const supabase = getSupabase();

            const { data: itemsData, error: itemsError } = await supabase
                .from('menu_items')
                .select('id, name, description, price, image_url, category, is_bestseller, order_index, is_active')
                .eq('is_active', true)
                .order('order_index', { ascending: true });

            if (itemsError) throw itemsError;
            const items = (itemsData || []).map(mapMenuItem);
            const itemIds = items.map(i => i.id);

            let allSizes: Record<string, ProductSize[]> = {};
            try {
                const { data: sizeData } = await supabase
                    .from('product_sizes')
                    .select('id, menu_item_id, label, price, order_index')
                    .in('menu_item_id', itemIds)
                    .order('order_index', { ascending: true });
                if (sizeData) {
                    sizeData.forEach((s: any) => {
                        if (!allSizes[s.menu_item_id]) allSizes[s.menu_item_id] = [];
                        allSizes[s.menu_item_id].push({ id: s.id, label: s.label, price: s.price, orderIndex: s.order_index });
                    });
                }
            } catch (e) { console.warn('Could not fetch sizes:', e); }

            let allToppings: Record<string, ProductTopping[]> = {};
            try {
                const { data: toppingData } = await supabase
                    .from('product_toppings')
                    .select('id, menu_item_id, name, price, image_url, order_index')
                    .in('menu_item_id', itemIds)
                    .order('order_index', { ascending: true });
                if (toppingData) {
                    toppingData.forEach((t: any) => {
                        if (!allToppings[t.menu_item_id]) allToppings[t.menu_item_id] = [];
                        allToppings[t.menu_item_id].push({ id: t.id, name: t.name, price: t.price, imageUrl: rewriteImageUrl(t.image_url), orderIndex: t.order_index });
                    });
                }
            } catch (e) { console.warn('Could not fetch toppings:', e); }

            return items.map(item => ({
                ...item,
                images: [],
                sizes: allSizes[item.id] || [],
                toppings: allToppings[item.id] || [],
            }));
        } catch (error) {
            console.error('Error fetching menu items with details:', error);
            return [];
        }
    },
    ['menu-items-with-details'],
    { revalidate: 60 }
);

// Fetch single menu item with images, sizes, and toppings
export async function getMenuItem(id: string): Promise<MenuItemWithImages | null> {
    return unstable_cache(
    async (): Promise<MenuItemWithImages | null> => {
        const supabase = getSupabase();

        // Fetch item + related data in parallel.
        // Use maybeSingle() so a missing product returns {data: null, error: null}
        // instead of throwing PGRST116 — we want to distinguish "missing" from "DB error".
        const [itemResult, imageResult, sizeResult, toppingResult] = await Promise.all([
            supabase
                .from('menu_items')
                .select('id, name, description, price, image_url, category, is_bestseller, order_index, is_active')
                .eq('id', id)
                .maybeSingle(),
            supabase
                .from('product_images')
                .select('image_url, order_index')
                .eq('menu_item_id', id)
                .order('order_index', { ascending: true }),
            supabase
                .from('product_sizes')
                .select('id, label, price, order_index')
                .eq('menu_item_id', id)
                .order('order_index', { ascending: true }),
            supabase
                .from('product_toppings')
                .select('id, name, price, image_url, order_index')
                .eq('menu_item_id', id)
                .order('order_index', { ascending: true }),
        ]);

        // IMPORTANT: Re-throw real DB errors instead of returning null.
        // unstable_cache caches the resolved value, so returning null on a transient
        // error would poison the cache and cause that product to 404 until revalidate.
        // Throwing bypasses the cache write and lets the next request retry cleanly.
        if (itemResult.error) throw itemResult.error;
        if (imageResult.error) throw imageResult.error;
        if (sizeResult.error) throw sizeResult.error;
        if (toppingResult.error) throw toppingResult.error;

        // Genuine "not found" — safe to cache as null since product IDs are stable UUIDs.
        if (!itemResult.data) return null;

        const baseItem = mapMenuItem(itemResult.data);
        const images = (imageResult.data || []).map((img: any) => rewriteImageUrl(img.image_url));
        const sizes = (sizeResult.data || []).map((s: any) => ({ id: s.id, label: s.label, price: s.price, orderIndex: s.order_index }));
        const toppings = (toppingResult.data || []).map((t: any) => ({ id: t.id, name: t.name, price: t.price, imageUrl: rewriteImageUrl(t.image_url), orderIndex: t.order_index }));

        return { ...baseItem, images, sizes, toppings };
    },
    [`menu-item-${id}`],
    { revalidate: 60 }
    )();
}

// Fetch gallery images
export const getGalleryImages = unstable_cache(
    async (): Promise<GalleryImage[]> => {
        try {
            const supabase = getSupabase();
            const { data, error } = await supabase
                .from('gallery_images')
                .select('id, image_url, caption, order_index')
                .order('order_index', { ascending: true });

            if (error) throw error;
            return (data || []).map((row: any) => ({
                id: row.id,
                imageUrl: rewriteImageUrl(row.image_url),
                caption: row.caption,
                orderIndex: row.order_index,
            }));
        } catch (error) {
            console.error('Error fetching gallery:', error);
            return [];
        }
    },
    ['gallery-images'],
    { revalidate: 60 }
);

// Fetch reviews
export const getReviews = unstable_cache(
    async (): Promise<Review[]> => {
        try {
            const supabase = getSupabase();
            const { data, error } = await supabase
                .from('reviews')
                .select('id, reviewer_name, review_text, rating, is_active, order_index')
                .eq('is_active', true)
                .order('order_index', { ascending: true });

            if (error) throw error;
            return (data || []).map((row: any) => ({
                id: row.id,
                reviewerName: row.reviewer_name,
                reviewText: row.review_text,
                rating: row.rating,
                isActive: row.is_active,
                orderIndex: row.order_index,
            }));
        } catch (error) {
            console.error('Error fetching reviews:', error);
            return [];
        }
    },
    ['reviews'],
    { revalidate: 60 }
);

// Fetch site content
export async function getSiteContent(): Promise<SiteContent> {
    const defaultContent = {
        hero: {
            title: 'Sarina',
            subtitle: 'CHEESECAKES & BAKERY',
            location: 'JAIPUR, INDIA',
        },
        about: {
            quote: 'At Sarina, we believe dessert is an emotion. Every cheesecake is handcrafted daily using premium European cream cheese and locally sourced ingredients.',
            established: '2024',
        },
        contact: {
            phone: '+91 987 654 3210',
            email: 'hello@sarinabakery.com',
            address: 'Gopalpura, Jaipur, Rajasthan',
        },
        cta: {
            title: 'Taste the Exquisite',
            subtitle: 'Available for delivery and pickup in Jaipur. Please order 24 hours in advance.',
            buttonText: 'ORDER YOUR CHEESECAKE',
        },
    };

    return unstable_cache(
        async () => {
            try {
                const supabase = getSupabase();
                const { data, error } = await supabase
                    .from('site_content')
                    .select('section_key, content_json');

                if (error || !data || data.length === 0) return defaultContent;

                const content: any = { ...defaultContent };
                data.forEach((row: any) => {
                    if (row.content_json) {
                        try {
                            content[row.section_key] = JSON.parse(row.content_json);
                        } catch (e) {
                            console.error(`Error parsing content for ${row.section_key}`, e);
                        }
                    }
                });

                return content;
            } catch (error) {
                console.error('Error fetching content:', error);
                return defaultContent;
            }
        },
        ['site-content'],
        { revalidate: 60 }
    )();
}
