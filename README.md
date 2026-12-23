# Ecommerce Website — React (Beginner Project) 
A small e-commerce storefront built with React and Vite, created as a learning project to practice core React concepts: component structure, routing, and global state management via the Context API.

## You can click this link to see what my project look like
https://ecommerce-website-five-henna.vercel.app/
 
## Features
 
- **Product catalog** — browse products on the home page with name, price, and image
- **Product details page** — view a single product at `/products/:id`
- **Shopping cart** — add items, update quantities, remove items, and see a running total, persisted in `localStorage` so the cart survives a page refresh
- **Checkout page** — review cart items, adjust quantities, and place an order (clears the cart)
- **Authentication (local)** — sign up and log in, with user accounts stored in `localStorage` (no backend)
 
## Tech Stack
 
- [React 19](https://react.dev/)
- [Vite](https://vitejs.dev/) — dev server and build tool
- [React Router](https://reactrouter.com/) — client-side routing
- [React Hook Form](https://react-hook-form.com/) — form handling (auth forms)
- ESLint for linting
 
## Project Structure
 
```
src/
├── components/
│   ├── Narbar.jsx          # Top navigation bar
│   └── ProductCard.jsx     # Product card used in product listings
├── context/
│   ├── AuthContext.jsx     # Sign up / login / logout, backed by localStorage
│   └── CartContext.jsx     # Cart state: add/remove/update items, totals
├── data/
│   └── products.js         # Static product catalog data
├── pages/
│   ├── Home.jsx            # Product listing page
│   ├── ProductDetails.jsx  # Single product view
│   ├── Checkout.jsx        # Cart review and order placement
│   └── Auth.jsx            # Sign up / login page
├── App.jsx                 # Route definitions and provider setup
└── main.jsx                 # App entry point
```
 
## Getting Started
 
### Prerequisites
- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (comes with Node.js)
 
### Installation
 
```bash
git clone https://github.com/Ginger2-code/Ecommerce-Website-React-Js-Beginner-.git
cd Ecommerce-Website-React-Js-Beginner-
npm install
```
 
### Running locally
 
```bash
npm run dev
```
 
This starts the Vite dev server (with hot module reload) — open the printed local URL in your browser.
 
### Other scripts
 
```bash
npm run build     # Build for production
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```
 
## Notes & Limitations
 
This project is for learning purposes, so a few things are simplified on purpose:
 
- There is no backend — the product catalog is static data, and user accounts/cart live in the browser's `localStorage`.
- Passwords are stored as plain text in `localStorage`. This is fine for local practice, but would need proper hashing and a real backend/auth service for any real-world use.
- "Placing an order" just clears the cart — there's no order history or payment integration.
 
## Possible Next Steps
 
- Add a real backend (e.g. Node/Express + a database) for products, users, and orders
- Hash/secure passwords instead of storing them in plain text
- Add order history after checkout
- Add product search/filtering on the home page
 
## License
 
No license specified — add one if you plan to share or open-source this project.
 

