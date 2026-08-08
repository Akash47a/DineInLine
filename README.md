# DineInLine — Campus SnackPass Web App

A desktop-first, responsive food ordering web app for campus food courts. Built as a web adaptation of the original DineInLine mobile UI (designed in Figma), reworked to satisfy the **Campus SnackPass** assessment brief: browse menus, filter by category, manage a cart, view a live order summary, and confirm an order to receive a unique collection token.

## Features
- Browse menus across 4 campus food courts: Southern Foods, Krishna Canteen, Velan's Cafe, and Chaat Khazana
- Filter menu items by category within each food court
- Add/remove items and adjust quantities in the cart
- Live order summary with running total price
- Confirm order to generate a unique, shareable collection token
- Fully responsive: desktop-first layout that adapts down to tablet and mobile

## Tech Stack
- React (JavaScript)
- React Router v6
- Context API + useReducer for cart state
- CSS Modules (no CSS frameworks)

### Installation
```bash
git clone https://github.com/<your-username>/dineinline-webapp.git
cd dineinline-webapp
npm install
```

### Run locally
```bash
npm run dev
```
The app will be available at `http://localhost:5173` (or the port shown in your terminal).

### Build for production
```bash
npm run build
```

## Project Structure
```
src/
  components/     # Reusable UI components (cards, filters, cart panel, etc.)
  pages/          # Route-level pages (Home, FoodCourt, Cart, Confirm)
  context/        # CartContext for global cart state
  data/           # Static food court and menu data
  styles/         # Shared CSS variables and theme tokens
  utils/          # Helper functions (e.g. order token generator)
```

## How Ordering Works
1. Pick a food court from the home page.
2. Filter the menu by category and add items to your cart.
3. Review your order and running total in the cart panel.
4. Confirm the order to receive a unique token (e.g. `DL-XXXXXX`) — show this at the counter to collect your food.

## Design Notes
This app is adapted from a mobile-first Figma design into a desktop-first responsive layout. The original design included a full payment/login flow; this build replaces that with the token-based confirmation flow required by the assessment brief, while keeping the original color theme and visual style.

## Known Limitations
- No backend — menu data is static and orders are not persisted between sessions
- No real authentication or payment processing
- Food images are placeholders pending export of final assets from Figma

## License
This project was built for educational/assessment purposes.
