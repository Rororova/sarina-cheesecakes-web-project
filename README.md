# Sarina Cheesecakes & Bakery

[Live website](https://www.sarinacheesecake.in/)

This repository is the public course submission for the Sarina storefront. The live website runs on the bakery's existing Vercel deployment. The homepage link and the **Live website** entry under Deployments both lead to that site.

The storefront includes a filterable menu, product options, a cart, and a checkout that prepares a WhatsApp order request. The bakery confirms orders and handles payment outside the website.

## Local development

1. Use Node.js 20.9 or later and run `npm ci`.
2. In a Supabase project for local development, run `supabase_schema.sql` followed by `add_newyork_category.sql`. Add sample rows to `menu_items` and, if needed, to `product_sizes` and `product_toppings` to try the menu and cart.
3. Copy `.env.example` to `.env.local`. Set the URL and public anon key for that Supabase project. The ImageKit endpoint is optional.
4. Run `npm run dev` and open [localhost:3000](http://localhost:3000/).

Use sample customer details and stop at the checkout screen when testing. The WhatsApp action targets the bakery's public business number.
