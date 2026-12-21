# Blink Blink Florist Website

A lightweight static website using HTML, CSS, vanilla JavaScript and Supabase.

## Folder structure

- `index.html` — page structure and SEO metadata
- `css/styles.css` — all website styling and responsive layout
- `js/supabase.js` — Supabase project connection
- `js/products.js` — product loading, category filtering, search and enquiry cards
- `js/main.js` — mobile navigation and page initialization

## Run locally

Open `index.html` in a browser. An internet connection is required for Google Fonts, Unsplash images, Supabase JS CDN and Supabase data.

For a local web server, you can use VS Code Live Server.

## Deploy to GitHub Pages

Upload the contents of this folder to your repository (keep the folder structure). Enable GitHub Pages in repository Settings > Pages.

## Supabase notes

The site uses the Supabase publishable key in the browser. This is designed for public frontend use. Do not place a `service_role` or secret key in frontend files.

The `products` table must allow public SELECT access through PostgreSQL grants and RLS policies. The site only requests rows where `is_active = true`.

## Important

The website's original design, text, image URLs, WhatsApp number, Instagram link, SEO metadata and Supabase integration have been preserved while separating the code into files.
