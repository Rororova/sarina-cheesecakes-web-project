-- Add 'newyork_cheesecake' category to menu_items
-- Run this in Supabase SQL Editor

ALTER TABLE menu_items DROP CONSTRAINT menu_items_category_check;
ALTER TABLE menu_items ADD CONSTRAINT menu_items_category_check
    CHECK (category IN ('cheesecake', 'cookies', 'other_bakery', 'newyork_cheesecake'));
