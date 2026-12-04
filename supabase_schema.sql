-- ==========================================
-- Sarina Cheesecakes - Supabase Schema
-- ==========================================

-- 1. Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- Tables
-- ==========================================

-- Table: Menu Items
CREATE TABLE IF NOT EXISTS menu_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description TEXT,
    price DECIMAL(10, 2),
    image_url TEXT,
    category TEXT NOT NULL CHECK (category IN ('cheesecake', 'cookies', 'other_bakery')),
    is_bestseller BOOLEAN DEFAULT false,
    order_index INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: Product Images (for multiple images)
CREATE TABLE IF NOT EXISTS product_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    menu_item_id UUID REFERENCES menu_items(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: Product Sizes (per-product, not global)
CREATE TABLE IF NOT EXISTS product_sizes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    menu_item_id UUID NOT NULL REFERENCES menu_items(id) ON DELETE CASCADE,
    label TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL DEFAULT 0,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: Product Toppings (per-product, not global)
CREATE TABLE IF NOT EXISTS product_toppings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    menu_item_id UUID NOT NULL REFERENCES menu_items(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL DEFAULT 0,
    image_url TEXT,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: Reviews
CREATE TABLE IF NOT EXISTS reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reviewer_name TEXT NOT NULL,
    review_text TEXT NOT NULL,
    rating INTEGER NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
    is_active BOOLEAN DEFAULT true,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);



-- Table: Gallery Images
CREATE TABLE IF NOT EXISTS gallery_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    image_url TEXT NOT NULL,
    caption TEXT,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: Reels
CREATE TABLE IF NOT EXISTS reels (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    video_url TEXT NOT NULL,
    thumbnail_url TEXT,
    instagram_link TEXT,
    order_index INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: Site Content (Dynamic text/settings)
CREATE TABLE IF NOT EXISTS site_content (
    section_key TEXT PRIMARY KEY,
    content_json JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ==========================================
-- Row Level Security (RLS) Policies
-- ==========================================
-- Admin uses service_role key = bypasses RLS entirely.
-- Only public/anon policies are needed.
-- Public can ONLY SELECT (view). No insert, update, delete.

-- Enable RLS on all tables
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_sizes ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_toppings ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE reels ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

-- Menu Items: public view only
CREATE POLICY "anon_select_menu_items" ON menu_items
    FOR SELECT TO anon USING (true);

-- Product Images: public view only
CREATE POLICY "anon_select_product_images" ON product_images
    FOR SELECT TO anon USING (true);

-- Product Sizes: public view only
CREATE POLICY "anon_select_product_sizes" ON product_sizes
    FOR SELECT TO anon USING (true);

-- Product Toppings: public view only
CREATE POLICY "anon_select_product_toppings" ON product_toppings
    FOR SELECT TO anon USING (true);

-- Reviews: public view only
CREATE POLICY "anon_select_reviews" ON reviews
    FOR SELECT TO anon USING (true);



-- Gallery Images: public view only
CREATE POLICY "anon_select_gallery_images" ON gallery_images
    FOR SELECT TO anon USING (true);

-- Reels: public view only
CREATE POLICY "anon_select_reels" ON reels
    FOR SELECT TO anon USING (true);

-- Site Content: public view only
CREATE POLICY "anon_select_site_content" ON site_content
    FOR SELECT TO anon USING (true);

-- ==========================================
-- Storage Buckets (Manual Setup Required)
-- ==========================================
-- 1. Create a bucket named 'menu-images' in the dashboard.
-- 2. Admin uploads use service_role key (bypasses storage policies).

-- Public can view uploaded images
CREATE POLICY "anon_select_storage" ON storage.objects
    FOR SELECT TO anon USING (bucket_id = 'menu-images');

