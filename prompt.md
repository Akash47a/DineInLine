# DineInLine — Campus SnackPass Web App Build Prompt

## 1. Project Overview
Build a desktop-first, fully responsive React web application called **DineInLine** — a campus food ordering platform ("Campus SnackPass") that lets students browse menus from multiple on-campus food courts, filter items by category, build a cart, view a live order summary, and confirm an order to receive a unique collection token.

## 2. Tech Stack (strict)
- React 18 with **JavaScript only** — no TypeScript.
- Functional components + Hooks only (useState, useEffect, useContext, useReducer where needed).
- React Router v6 for navigation.
- Plain CSS (CSS Modules per component) — no Tailwind, no CSS-in-JS libraries.
- Context API for global cart state (do not use Redux).
- No backend — mock the data as local JS files (`src/data/foodCourts.js`) and generate the order token client-side.

## 3. Design Theme (extracted from Figma — confirm exact hex in Figma Dev Mode if precision matters)
- Primary brand color (headers, prices, section labels): deep orange `#E8541E` (approx — sample from Figma Inspect for exact value)
- Background: warm off-white `#FFF8F3`
- Card background: `#FFFFFF`, rounded corners `12px`, subtle drop shadow
- Rating pill: green background `#4CAF50`, white text, small rounded pill
- Primary CTA buttons (Logout, Pay Now / Confirm Order): near-black `#1F1B16`, white text, pill-shaped
- Secondary "ADD" buttons: white background, thin orange/black border, orange text, rounded
- Typography: bold sans-serif for headings (e.g. Poppins or Inter), regular weight for body/description text
- Overall visual language: warm, food-delivery-app style, card-heavy layout with soft shadows

## 4. Layout Requirements — Desktop-first, Responsive
The Figma design is mobile (390px). You must **redesign the layout for desktop as the primary target**, then scale down.

- **Desktop (≥1024px):** Two-column layout. Left sidebar (fixed, ~260px) lists the 4 food courts as cards. Right side is a menu grid (3–4 columns) for the selected food court, with category filter tabs/chips at the top and a persistent cart panel docked on the far right (~320px).
- **Tablet (768–1023px):** Sidebar collapses to a horizontal scrollable food court strip at the top. Menu grid becomes 2 columns. Cart becomes a slide-in drawer triggered by a floating cart button.
- **Mobile (<768px):** Single column, stacked layout close to the original Figma (food court list → menu list → cart drawer).
- Use CSS Grid for the menu layout and Flexbox for nav/cart/filter rows.
- Sticky header with logo, search bar, and cart icon with item count badge.

## 5. Food Courts & Menu Data (use exactly as extracted — extend each category consistently if more items are needed to fill counts)

### Food Court 1: Southern Foods
- Tagline: "Fuel Your Day the Southern Way"
- Location note: "opposite to football court"
- Rating: 4.3 (20k+ ratings)
- Badge/logo: circular "SF" mark, red-orange
- Category — Dosa (5): Plain Dosa ₹40, Onion Dosa ₹55, Podi Dosa ₹55, (add 2 more consistent dosa items, e.g. Ghee Dosa ₹60, Masala Dosa ₹65)

### Food Court 2: Krishna Canteen
- Tagline: "KC – The Heart of Campus"
- Location note: "near VV block"
- Rating: 4.5 (23k+ ratings)
- Badge/logo: circular "KC" mark, black/white
- Category — Dosa (5): Plain Dosa ₹40, Onion Dosa ₹55, Podi Dosa ₹55, (add 2 more to complete the 5)
- Category — Noodles (4): Noodles ₹50, Gobi Noodles ₹65, Paneer Noodles ₹70, Schezwan Noodles ₹60
- Category — Biryani (4): Biryani ₹50, Gobi Biryani ₹65, Paneer Biryani ₹70, Hyderabad Biryani ₹70
- Category — Starters (8): Mushroom 65 ₹90, Gobi 65 ₹85, Paneer 65 ₹90, Baby Corn 65 ₹85, Chilli Mushroom ₹90, Chilli Gobi ₹85, Chilli Paneer ₹90, (add 1 more to complete the 8)
- Category — Fresh Juice (5): Lime Juice ₹30, Watermelon ₹40, Pineapple ₹40, Orange ₹30, Mint Lemon ₹35
- All items show: rating (e.g. 4.7 with review count), a one-line description ("Serves 1 | A thin, flavorful stir-[dish] dish"), price, and an ADD button

### Food Court 3: Velan's Cafe
- Tagline: "Eat, Chill, Repeat – Velan's Cafe"
- Location note: "near gurunath store"
- Rating: 3.5 (23k+ ratings)
- Badge/logo: circular "VC" mark, yellow/black
- Category — Snacks (5): Samosa ₹12, Masala Vada ₹10, Cutlet ₹15, (add 2 more consistent snack items)

### Food Court 4: Chaat Khazana
- Tagline: "Delicious. Affordable — Chaat Khazana"
- Location note: "near southern canteen"
- Rating: 4.5 (23k+ ratings)
- Badge/logo: circular "CK" mark, yellow
- Category — Chaat (8): Samosa Chaat ₹50, Sev Chaat ₹50, Aloo Chaat ₹50, (add 5 more chaat items to complete the 8, e.g. Bhel Puri, Pani Puri, Dahi Puri, Ragda Pattice, Papdi Chaat)

## 6. Pages / Routes
- `/` — Entry/landing page (logo, "Order your favourite food!" tagline, CTA into app)
- `/home` — Home page: food court cards grid + search bar
- `/foodcourt/:id` — Selected food court's menu page with category filter chips and item grid
- `/cart` — Full cart / order summary view (also available as a persistent side panel on desktop)
- `/confirm` — Order confirmation screen showing generated token
- `/account` — Account page (name, email, edit profile, order history) — optional/bonus, not required by the assessment brief

## 7. Component Breakdown
- `Layout` — header, nav, footer wrapper
- `FoodCourtCard` — court logo, name, tagline, location, rating
- `CategoryFilter` — horizontal chip/tab list, active state highlight
- `MenuItemCard` — image, name, price, rating, description, ADD/quantity stepper
- `CartPanel` / `CartDrawer` — line items with qty controls, remove button, running subtotal
- `OrderSummary` — subtotal, taxes, total, "Confirm Order" button
- `TokenDisplay` — large, readable order token shown after confirmation
- `SearchBar` — filters menu items live by name

## 8. State Management
- `CartContext` (Context API + useReducer): holds cart items array `{id, name, price, qty, foodCourtId}`, actions `ADD_ITEM`, `REMOVE_ITEM`, `UPDATE_QTY`, `CLEAR_CART`
- Derived values (total price, item count) computed via `useMemo` from cart state — do not store totals redundantly in state
- Selected food court and active category filter can be local component state (via route params + local state), no need to lift to global context

## 9. Core Functionality (from the assessment brief — these are the required behaviors)
1. Browse a menu of food items, grouped by food court and category
2. Filter items by category (chip/tab UI, instant client-side filter — no reload)
3. Add or remove items from the order (quantity stepper on each item, and a remove button in the cart)
4. Live order summary showing running total price as items are added/removed, visible without navigating away (desktop: persistent panel; mobile: floating cart button with badge)
5. "Confirm Order" action generates a **unique order token** (e.g. 6-character alphanumeric, format `DL-XXXXXX`) and displays it clearly as the collection reference — this replaces the card-payment flow shown in the Figma mockup (see note below)

## 10. Important Note on Scope Mismatch (read before building)
The Figma design includes a full payment screen with saved card details (MasterCard/Visa) and an account/login system. The actual assessment brief only asks for: browse → filter → cart → order summary → confirm → **generate a token**. There is no requirement for real/mock payment processing or authentication.
Recommendation: keep the visual style of the payment screen (same theme, card layout) but repurpose it as an **order summary + "Confirm Order" button** that generates the token — drop the saved-card UI, or keep it as a purely cosmetic/non-functional element if you want to preserve the visual richness for portfolio purposes. Build the token generation as the real, functional endpoint of the flow since that's what's actually being assessed.

## 11. Assets
Use placeholder food images matching each dish name (e.g. from a free stock source) since actual image files were not exported from Figma — swap in the real exported images from Figma afterward for production quality. Food court logos can be simple circular initials badges (SF, KC, VC, CK) matching the colors noted in section 5, styled as CSS rather than image files.

## 12. Folder Structure
```
src/
  components/
  pages/
  context/
    CartContext.js
  data/
    foodCourts.js
  styles/
    variables.css
  utils/
    generateToken.js
  App.js
  main.jsx
```

## 13. Deliverable Checklist
- [ ] Desktop-first responsive layout (3 breakpoints: desktop / tablet / mobile)
- [ ] All 4 food courts with full menu data as listed above
- [ ] Category filtering per food court
- [ ] Working cart with add/remove/quantity
- [ ] Live order summary with total
- [ ] Order confirmation generating a unique token
- [ ] Clean component structure, no inline styles, CSS Modules per component
- [ ] Consistent theme (colors/typography) matching section 3 across every screen