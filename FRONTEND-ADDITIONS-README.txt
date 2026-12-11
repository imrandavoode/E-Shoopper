E-SHOPPER FRONT-END ADDITIONS

Files added:
- account.html: registration and login interface (browser-only demo)
- wishlist.html: saved products interface
- checkout.html: delivery details, payment choice and order confirmation flow
- orders.html: order history, status display and pending-order cancellation demo
- profile.html: customer profile and delivery information form
- admin.html: dashboard summary, sample product management and stock editing demo
- frontend.css: extra styles built around the existing style.css variables
- frontend.js: shared localStorage-based demo interactions

Integration:
1. Extract these files into the same folder as index.html, shop.html, style.css and main.js.
2. The updated project archive also includes existing files with navigation links to Wishlist, Orders and Profile, and references to frontend.css/frontend.js.
3. Open index.html in a browser. No backend or database is required for these UI demonstrations.

Important scope note:
The new pages demonstrate front-end behaviour only. Data is stored in the current browser's localStorage. Login is not secure authentication; orders are not transmitted; payment is not processed; admin permissions are not enforced. These must be connected to the Node/Express/MySQL backend during the later implementation stage.

Existing project pages and original style.css are retained. The additions use the existing CSS variables and Poppins-based theme.
