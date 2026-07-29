# Paradise Nursery — Plant Shopping Cart

A React + Redux single-page application for an online houseplant shop. Built
as the final project for the "Developing Front-End Apps with React" course.

## Features

- **Landing page** with a hero section and a "Get Started" button that takes
  the user to the product listing.
- **Navigation bar** present on every screen, with links back to the landing
  page, the plant listing, and the cart — plus a live item-count badge on the
  cart icon.
- **Product listing** organized into three plant categories — *Aromatic
  Plants*, *Air Purifying Plants*, and *Medicinal Plants* — each rendered as a
  grid of cards showing an image, name, description, cost, and an **Add to
  Cart** button. Once a plant is added, its button switches to "Added to
  Cart".
- **Cart page** showing one card per distinct plant in the cart, with its
  thumbnail, unit cost, computed subtotal (unit cost × quantity), **+ / -**
  quantity controls, and a **Delete** button. A running **Total Amount** is
  shown for the whole cart.
- **Continue Shopping** button (returns to the product listing) and a
  **Checkout** button.
- **About Us** page/modal, reachable from the navbar, describing Paradise
  Nursery.

## Tech stack

- React 18 (functional components + hooks: `useState`)
- Redux Toolkit + React-Redux for cart state management
- Vite as the build tool

## Project structure

```
e-plantShopping/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx          # App entry point, wraps <App/> in Redux <Provider>
    ├── store.js          # Redux store configuration
    ├── App.jsx           # Root component
    ├── App.css           # Global styles for the whole app
    ├── index.css         # Base/reset styles
    ├── ProductList.jsx   # Landing page, navbar, and plant category grid
    ├── CartItem.jsx      # Cart page: quantities, totals, checkout
    ├── CartSlice.jsx     # Redux Toolkit slice (addItem, removeItem, updateQuantity)
    └── AboutUs.jsx       # About Us modal
```

## Getting started locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (typically `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## How the cart works

Cart state lives entirely in Redux (`CartSlice.jsx`):

- `addItem` — adds a new plant to the cart, or increments its quantity if it's
  already there.
- `removeItem` — removes a plant entirely (used by the Delete button, and
  automatically when quantity is decremented to 0).
- `updateQuantity` — sets a plant's quantity directly (used by the + / -
  buttons).

`ProductList.jsx` reads the total quantity across all cart items with
`useSelector` to keep the navbar badge in sync, and dispatches `addItem` when
a plant's "Add to Cart" button is clicked. `CartItem.jsx` reads the full cart
array, computes each item's subtotal and the cart's total amount, and
dispatches `updateQuantity` / `removeItem` for the quantity controls and
delete button.
