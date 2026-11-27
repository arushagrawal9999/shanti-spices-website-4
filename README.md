# Shanti Spices — Achaar Masala Website (Repository 4)

A responsive, single-page product website for Shanti Spices, established in Jabalpur in 1972.

## Files

- `index.html` — website content and structure
- `styles.css` — layout, colour system, responsive styling and animation effects
- `script.js` — product selector, ingredient explorer, WhatsApp enquiries, pointer interactions, navigation and scroll-led recipe chapters
- `assets/shanti-logo.png` — original Shanti logo supplied for the project
- `assets/achaar-masala-front.webp` — original front product photograph
- `assets/achaar-masala-back.webp` — original back-of-pack photograph
- `assets/achaar-packet-isolated.png` — transparent cutout made from the supplied front product photograph
- `IMAGE-CREDITS.html` — notes about the original supplied product and brand imagery

## Repository 4 refinements

1. Rebalanced the hero section to reduce the large empty space. The supplied packet cutout is larger and sits against a warm, layered background inspired by the product's saffron, terracotta, cream and botanical-green colours.
2. Kept the existing logo, product selector, ingredient section, brand story, wholesale form, WhatsApp interactions and core scroll animations.
3. Rebuilt pickle preparation around exactly three scroll-led chapters: mango, lemon and mixed vegetable.
4. Removed fruit and vegetable photographs from the preparation section. A CSS-drawn glass achaar barni with restrained animated spice particles provides the visual instead.
5. Recipe chapter colours transition as visitors scroll, and individual steps activate automatically as they enter the reading area.
6. Increased contact detail typography and linked the address to Google Maps using the supplied short Plus Code and Jabalpur locality.
7. The preparation section does not include separate measurements that are not printed on the product packaging.

## Product variants

All pack sizes use the same supplied product photograph. Selecting a size updates the weight, MRP and WhatsApp enquiry:

- 100g — MRP ₹32
- 200g — MRP ₹60
- 500g — MRP ₹130

## Preparation information

The mango quantities and lemon-specific notes follow the supplied back-of-pack photograph. For mango pickle, the label says to heat 200g mustard oil, remove it from the heat, add 100g Shanti Achaar Masala and 50g salt, stir, allow the mixture to cool and add 1kg cut mango pieces. For lemon pickle, the label says not to add oil and specifies 10g ajwain per kg. For mixed vegetable pickle, the packaging does not provide a separate quantity-based recipe; the site advises using a customary household method.

## Publishing on GitHub Pages

1. Create a new public repository, for example `shanti-spices-website-4`.
2. Extract this ZIP and upload its contents directly to the repository root. Do not upload the parent folder as a nested directory.
3. Confirm `index.html`, `styles.css`, `script.js`, `.nojekyll`, `README.md`, `IMAGE-CREDITS.html` and the `assets` directory are at the root.
4. Open repository **Settings → Pages**.
5. Set Source to **Deploy from a branch**, branch `main`, folder `/(root)`, then save.
6. Wait for the GitHub Pages deployment to complete and open the published URL.

## Business contact details

- WhatsApp: +91 9630258055
- Email: shantispicesjabalpur@gmail.com
- Phone: 0761 401 2713
- Address: Shahi Naka, Gada, Jabalpur, Madhya Pradesh, India
- Google Maps destination: 5WGJ+RW, Jabalpur, Madhya Pradesh, India

## Motion and accessibility

GSAP and ScrollTrigger are loaded from a CDN. A native fallback keeps content visible and core interactions usable if the animation library is unavailable. Reduced-motion preferences are respected. The recipe barni and falling spice particles are drawn with CSS and do not rely on remote food photographs.
