# Aneka Sakti website

A responsive React website for TB. Aneka Sakti, built with Vite. It includes a real storefront photo, an interactive Google Maps review carousel, a copyable store address, animated page reveals, category inquiry links, and a floating WhatsApp button.

## Arah visual

The palette follows the real shop sign: chalk white and concrete gray for the page, hardware blue for structure, sign red for emphasis, and a small safety-yellow detail. Barlow Condensed gives headings a sign-painted character; IBM Plex Sans keeps the smaller information easy to read. The layout favors the real store photo, clear categories, and address over decorative gradients and generic product illustrations.

Category browsing follows a familiar building-supply pattern: show product departments early, then make the store location easy to reach. Large retailer sites such as [Mitra10](https://www.mitra10.com/) and [The Home Depot](https://www.homedepot.com/) use department browsing as a primary route; this small-store version routes each category to a prefilled WhatsApp question. The floating WhatsApp icon uses the Simple Icons WhatsApp mark, with brand guidance from [WhatsApp](https://whatsappbrand.com/).

## Run locally

1. Install Node.js (version 20 or newer).
2. In this folder, run `npm install`.
3. Run `npm run dev` and open the local address printed in the terminal.
4. To create a production build, run `npm run build`. To view that build locally, run `npm run preview`.

## Edit the store details

Open [`src/config.js`](src/config.js). This is the central place for the WhatsApp number, store name, `sinceYear`, address, Maps link, public rating and review cards, and storefront photo path. The WhatsApp number can stay in local Indonesian format with its leading `0`; the site converts it to the `62` country-code format required by `wa.me`.

The storefront image is stored at `public/tb-aneka-sakti.jpg` and is used in the hero, story section, and location card. The rating and short customer review excerpts are transcribed from the public TB.Aneka Sakti listing on Google Maps, via [CariBisnis](https://caribisnis.id/toko-bangunan/jakarta-utara/kelapa-gading/tb-aneka-sakti-kela-imp1) (listing refreshed November 2026). Use the Maps link on the page for the latest rating and reviews.

## Website sections

- Animated landing section with a real storefront photo and a photo lightbox
- “Sejak 2006” history callouts
- Interactive customer review carousel with reviewer names and a Google Maps profile link
- Building-material category cards that open WhatsApp with a prefilled question
- Full store address labeled as **Alamat Toko**, with copy and Google Maps actions
- Floating WhatsApp contact button

The site does not claim product stock, business hours, or extra contact numbers.
